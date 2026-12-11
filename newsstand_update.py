from pathlib import Path
import json,re
covers=json.loads(Path('cover-references.json').read_text(encoding='utf-8-sig'))
p=Path('registry.ts');s=p.read_text(encoding='utf-8-sig')
s=s.replace('/** Optional officially licensed cover image (https). Lazy loaded; falls back to illustrative art on error. */','/** Linked public journal imagery, displayed remotely for identification. Not a claim of a reuse licence. */')
s=s.replace('  coverImage?: string;','  coverImage?: string;\n  coverSource?: string;\n  coverFallbackImage?: string;\n  coverLabel?: string;')
obj={k:{'coverImage':a[0],'coverSource':a[1],'coverFallbackImage':a[2],'coverLabel':a[3]} for k,a in covers.items()}
s=s.replace('export const BASE_JOURNALS: Journal[] = seeds.map', 'const COVER_REFERENCES: Record<string, Partial<Journal>> = '+json.dumps(obj,ensure_ascii=False,indent=2)+';\n\nexport const BASE_JOURNALS: Journal[] = seeds.map')
s=s.replace('  ...s,\n  latestStatus:', '  ...s,\n  ...COVER_REFERENCES[s.id],\n  latestStatus:')
p.write_text(s,encoding='utf-8')
p=Path('app.js');s=p.read_text(encoding='utf-8-sig')
new_cover='''function cover(j){const image=j.coverImage&&validUrl(j.coverImage)?'<img class="official-cover" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+E(j.coverImage)+'" data-fallback="'+E(j.coverFallbackImage&&validUrl(j.coverFallbackImage)?j.coverFallbackImage:'')+'" alt="'+E(j.name)+' — '+E(j.coverLabel||'journal cover')+'" onload="this.parentElement.classList.add(\'image-ready\')" onerror="if(this.dataset.fallback){const next=this.dataset.fallback;this.dataset.fallback=\'\';this.src=next}else{this.parentElement.classList.remove(\'image-ready\');this.remove()}">':'';return '<a class="cover newsstand-cover" data-journal="'+E(j.id)+'" data-kind="latest" href="'+E(j.latestUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="Open latest articles: '+E(j.name)+'" style="--cover:'+E(j.cover.bg)+';--cover-ink:'+E(j.cover.ink)+';--cover-accent:'+E(j.cover.accent)+'"><div class="fallback-brand"><span>'+E(j.shortName||j.name)+'</span><small>'+E(j.publisher)+'</small><em>Journal cover unavailable offline or from source</em></div>'+image+'</a>'}'''
s=re.sub(r'^function cover\(j\).*$',lambda m:new_cover,s,flags=re.M)
# Preserve existing card actions and status. Add visible image provenance in details.
s=s.replace("E(categoryName(j.category))+'</p><p>'+j.specialties.map(E).join", "E(categoryName(j.category))+'</p>'+(j.coverSource&&validUrl(j.coverSource)?'<p class=\"cover-credit\">'+E(j.coverLabel||'Journal image')+' · <a href=\"'+E(j.coverSource)+'\" target=\"_blank\" rel=\"noopener noreferrer\">Image source</a></p>':'')+'<p>'+j.specialties.map(E).join")
# Avoid the generic fallback text when cover loads; display source only in details.
old='function library(fav=false)'
new_library='''function library(fav=false){const list=filter(state,{query,category,specialty,unvisited,favourites:fav});const grouped=!fav&&category==='all'&&!query&&!specialty&&!unvisited&&state.view!=='list';let shelves=grouped?categories.map(c=>{const items=list.filter(j=>j.category===c.id);return items.length?'<section class="shelf" aria-label="'+E(c.label)+'"><div class="shelf-heading"><h3>'+E(c.label)+'</h3><span>'+items.length+' journals</span>'+btn('View all','category',c.id,'small-link')+'</div>'+gallery(items)+'</section>':''}).join(''):gallery(list);return heading(fav?'My favourite journals':'Journal library',list.length+' of '+allJournals(state).length+' journals · Tap a cover to read the latest articles')+filters()+shelves}'''
s=re.sub(r'^function library\(fav=false\).*$',lambda m:new_library,s,flags=re.M)
new_home='''function home(){const simple=!query&&category==='all'&&!specialty&&!unvisited;let h='';if(simple){const s=stats(state);h='<section class="newsstand-intro"><div><div class="newsstand-kicker">YOUR ACADEMIC READING COMPANION</div><h1>Stay Curious. Stay Updated. Stay Ahead.</h1><p>Your personal digital journal library.</p></div><div class="newsstand-progress"><div class="newsstand-progress-heading"><strong>Your weekly reading</strong><b>'+s.visited+'/'+s.total+'</b></div><div class="bar" role="progressbar" aria-label="Visit progress" aria-valuenow="'+s.pct+'"><span style="width:'+s.pct+'%"></span></div><div class="newsstand-progress-caption">'+s.visited+' visited · '+s.reviewed+' reviewed · '+E(weekLabel(weekKey()))+' <button class="small-link" data-action="nav" data-id="tracker">View tracker</button></div></div></section>'}h+='<section id="library">'+library()+'</section>';if(simple){let fav=allJournals(state).filter(j=>state.fav.includes(j.id)).slice(0,5);let recent=allJournals(state).filter(j=>state.last[j.id]).sort((a,b)=>state.last[b.id].localeCompare(state.last[a.id])).slice(0,5);h+='<section class="home-extras">'+heading('My favourites','Your frequently read journals',btn('View all','nav','favourites','small-link'))+(fav.length?gallery(fav,true):'<div class="empty small-empty">Tap the star on a cover to save it.</div>')+heading('Recently visited','Pick up where you left off')+(recent.length?gallery(recent,true):'<div class="empty small-empty">Open a journal to start your reading history.</div>')+heading('Reading Assistant')+recommendations()+'</section>'}return h}'''
s=re.sub(r'^function home\(\).*$',lambda m:new_home,s,flags=re.M)
s=s.replace('All covers are original illustrative designs, not publisher-owned cover scans.', 'Journal covers and brand images are remotely linked from publisher or public institutional sources for identification. Images may represent previous issues, and may be unavailable offline. The text-only fallback is not an official cover. Rights remain with their respective owners.')
p.write_text(s,encoding='utf-8')
p=Path('styles.css');s=p.read_text(encoding='utf-8-sig')
s+='''

/* Newsstand update: authentic cover imagery takes priority over interface chrome. */
.newsstand-intro{display:grid;grid-template-columns:minmax(0,1fr) minmax(290px,440px);gap:22px;align-items:center;padding:8px 0 22px}
.newsstand-kicker{font-size:11px;letter-spacing:1.4px;font-weight:800;color:var(--teal)}
.newsstand-intro h1{font:600 clamp(24px,2.5vw,38px)/1.16 Georgia,serif;margin:8px 0 5px;letter-spacing:-1px}
.newsstand-intro p{margin:0;font-size:14px;color:var(--muted)}
.newsstand-progress{background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:16px 18px;box-shadow:var(--shadow)}
.newsstand-progress-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:15px}
.newsstand-progress-heading b{font-size:19px;color:var(--teal);font-variant-numeric:tabular-nums}
.newsstand-progress-caption{color:var(--muted);font-size:12px;line-height:1.4;display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}
.newsstand-progress-caption .small-link{margin-left:auto;padding:4px}
.shelf{margin:24px 0 32px}
.shelf-heading{display:flex;align-items:center;gap:10px;margin:0 0 11px}
.shelf-heading h3{margin:0;font:600 21px/1.3 Georgia,serif;letter-spacing:-.2px}
.shelf-heading span{color:var(--muted);font-size:12px}
.shelf-heading .small-link{margin-left:auto;white-space:nowrap}
.shelf .grid{gap:18px 20px;margin:0;grid-template-columns:repeat(5,minmax(0,1fr))}
.journal{background:none;border:0;box-shadow:none;padding:0;display:flex;flex-direction:column;position:relative;border-radius:10px}
.journal:hover{box-shadow:none;transform:none}
.cover.newsstand-cover{padding:0;display:grid;align-items:center;justify-items:center;background:#f9fafb;border:1px solid var(--line);border-radius:13px;box-shadow:0 4px 15px #17334612;aspect-ratio:3/4;overflow:hidden;transition:transform .18s,box-shadow .18s;color:#173346}
.cover.newsstand-cover:before{display:none}
.cover.newsstand-cover:hover{transform:translateY(-3px);box-shadow:0 7px 20px #1733462a}
.official-cover{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain;object-position:center;background:#fff;z-index:3}
.fallback-brand{color:#173346;display:flex;flex-direction:column;gap:10px;justify-content:center;text-align:center;align-items:center;padding:16px}
.fallback-brand span{font:700 clamp(18px,2.2vw,30px)/1.12 Georgia,serif}
.fallback-brand small{font-size:12px;line-height:1.4;color:#566c79}
.fallback-brand em{font-size:10px;line-height:1.4;color:#647785;font-style:normal}
.journal .fav{top:8px;right:8px;z-index:6;background:#ffffffed;color:#234a58;border:1px solid #d6e0e6;box-shadow:0 1px 8px #0001}
.journal .fav.on{background:#153448;color:#ffe9a4;border-color:#153448}
.journal-info{text-align:center;padding:0 4px}
.journal h3{font-size:14px;line-height:1.35;margin:9px 0 4px;min-height:0;overflow-wrap:anywhere}
.journal .publisher{display:none}
.journal .journal-status{justify-content:center;min-height:0;height:auto;margin-bottom:3px}
.journal .last{font-size:12px;line-height:1.5;min-height:18px}
.journal .actions{justify-content:center;display:flex;gap:5px;padding:7px 0 0;margin-top:auto}
.journal .tiny{min-height:34px;padding:6px 7px;font-size:11px;flex-shrink:0}
.journal .tiny:hover{background:var(--teal-light)}
.journal .tick,.journal .reviewed{margin:1px 0}
.home-extras{border-top:1px solid var(--line);margin-top:28px;padding-top:12px}
.list.grid .journal{display:grid;grid-template-columns:65px minmax(0,1fr) auto;padding:10px;background:var(--panel);border:1px solid var(--line);gap:14px}
.list.grid .journal-info{text-align:left}
.list.grid .journal .publisher{display:block}
.list.grid .journal .journal-status{justify-content:flex-start}
.list.grid .journal .cover{grid-row:span 2}
.list.grid .journal .fav{position:static;margin:0;align-self:start}
.list.grid .journal .actions{justify-content:flex-end;padding-right:37px}
.list.grid .fallback-brand{padding:4px}.list.grid .fallback-brand span{font-size:10px}.list.grid .fallback-brand small,.list.grid .fallback-brand em{display:none}
@media(min-width:1640px){.shelf .grid{grid-template-columns:repeat(6,minmax(0,1fr))}}
@media(max-width:1250px){.shelf .grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:1000px){.shelf .grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.newsstand-intro{grid-template-columns:1fr;gap:10px}.newsstand-intro h1{font-size:28px}}
@media(max-width:760px){.newsstand-intro{padding:4px 0 12px}.newsstand-intro h1{font-size:24px;line-height:1.18}.newsstand-kicker{font-size:10px}.newsstand-progress{padding:11px 14px}.newsstand-progress-caption{font-size:11px}.shelf .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px}.shelf-heading h3{font-size:19px}.shelf-heading span{display:none}.shelf-heading .small-link{font-size:12px}.shelf{margin:20px 0 30px}.cover.newsstand-cover{border-radius:10px}.journal h3{font-size:13px}.journal .actions{gap:4px}.journal .tiny{min-height:34px;padding:5px 6px;font-size:11px}.journal .fav{width:32px;height:32px}.list.grid .journal{grid-template-columns:45px minmax(0,1fr);gap:8px}.list.grid .journal .fav{position:absolute;top:9px;right:9px}.list.grid .journal .actions{justify-content:flex-start;padding-right:0}.list.grid .journal .cover{aspect-ratio:3/4;height:62px;width:45px}}
@media(prefers-reduced-motion:reduce){.cover.newsstand-cover{transition:none}}
'''
p.write_text(s,encoding='utf-8')
p=Path('sw.js');p.write_text(p.read_text(encoding='utf-8-sig').replace('journalconnect-pages-v1','journalconnect-pages-v2'),encoding='utf-8')
p=Path('README.md');s=p.read_text(encoding='utf-8-sig').replace('The artwork is original, not official cover scans.','Journal imagery is linked from public publisher, official social, and institutional sources for visual identification. It may show representative past issues; source links are provided in each journal’s More Options dialog. Third-party artwork and marks remain their owners’ property; no reuse license is claimed. Images are request-loaded without referrer and not mirrored or cached by the app. If a host blocks or withdraws an image, a text-only fallback appears. A network connection may be needed to show journal cover images.');p.write_text(s,encoding='utf-8')
