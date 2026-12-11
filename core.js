import {journals,categories} from './registry.js';
const key='journalconnect-v1';
export const base=journals;
export const defaults=()=>({fav:[],custom:[],order:[],weeks:{},last:{},collections:[],goal:24,interests:[],view:'grid',theme:'system',collapsed:false});
export function load(){try{const raw=JSON.parse(localStorage.getItem(key)||'{}');return {...defaults(),...raw}}catch{return defaults()}}
export function save(s){try{localStorage.setItem(key,JSON.stringify(s));return true}catch{return false}}
export function weekKey(d=new Date()){d=new Date(d.getFullYear(),d.getMonth(),d.getDate());d.setDate(d.getDate()-(d.getDay()+6)%7);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function weekLabel(k){const [y,m,d]=k.split('-').map(Number);const a=new Date(y,m-1,d),b=new Date(y,m-1,d+6);const f=new Intl.DateTimeFormat(undefined,{day:'numeric',month:'short'});return f.format(a)+' – '+f.format(b)+' '+b.getFullYear()}
export function shiftWeek(k,n){const [y,m,d]=k.split('-').map(Number);return weekKey(new Date(y,m-1,d+n*7))}
export const getWeek=(s,k)=>s.weeks[k]||{visited:[],reviewed:[]};
export function markVisit(s,id,d=new Date()){const k=weekKey(d),w=getWeek(s,k);s.weeks[k]={...w,visited:[...new Set([...w.visited,id])]};s.last[id]=d.toISOString();return s}
export function markReview(s,id,k=weekKey()){const w=getWeek(s,k);s.weeks[k]={...w,reviewed:w.reviewed.includes(id)?w.reviewed.filter(x=>x!==id):[...w.reviewed,id]};return s}
export function allJournals(s){const all=[...base,...s.custom],byId=new Map(all.map(j=>[j.id,j]));return [...new Set([...s.order,...all.map(j=>j.id)])].map(id=>byId.get(id)).filter(Boolean)}
export function stats(s,k=weekKey()){const w=getWeek(s,k),list=allJournals(s),ids=new Set(list.map(x=>x.id)),visited=w.visited.filter(x=>ids.has(x)).length,reviewed=w.reviewed.filter(x=>ids.has(x)).length,total=list.length,goal=Math.max(1,Math.min(s.goal,total));return {w,visited,reviewed,total,goal,pct:Math.round(visited/total*100),reviewPct:Math.round(reviewed/total*100),goalPct:Math.min(100,Math.round(visited/goal*100))}}
export function validUrl(v){try{const u=new URL(v);return u.protocol==='https:'&&u.hostname.includes('.')&&!u.username&&!u.password}catch{return false}}
export function recommend(s){const k=weekKey(),visited=getWeek(s,k).visited;return allJournals(s).filter(j=>!visited.includes(j.id)).map(j=>{const matches=j.specialties.filter(x=>s.interests.includes(x));return {j,score:matches.length*20+(s.fav.includes(j.id)?10:0)+(s.last[j.id]?0:8),reason:matches.length?'Matches '+matches.slice(0,2).join(' and '):s.fav.includes(j.id)?'One of your favourites':s.last[j.id]?'Not yet visited this week':'New to your reading history'}}).sort((a,b)=>b.score-a.score||a.j.name.localeCompare(b.j.name)).slice(0,3)}
export function move(s,from,to){const order=allJournals(s).map(j=>j.id),f=order.indexOf(from),t=order.indexOf(to);if(f<0||t<0||f===t)return s;order.splice(f,1);order.splice(t,0,from);s.order=order;return s}
export const categoryName=id=>categories.find(c=>c.id===id)?.label||'Personal';
export const specialtyList=s=>[...new Set(allJournals(s).flatMap(j=>j.specialties))].sort();
export const formatVisit=iso=>iso?new Date(iso).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'Never visited';
export const filter=(s,{query='',category='all',specialty='',unvisited=false,favourites=false,collection=null}={})=>allJournals(s).filter(j=>(!query||[j.name,j.shortName,j.publisher,...j.specialties].join(' ').toLowerCase().includes(query.toLowerCase().trim()))&&(category==='all'||j.category===category)&&(specialty===''||j.specialties.includes(specialty))&&(!unvisited||!getWeek(s,weekKey()).visited.includes(j.id))&&(!favourites||s.fav.includes(j.id))&&(!collection||collection.ids.includes(j.id)));
