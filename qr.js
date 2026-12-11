// QR Code Model 2, version 4-L, 33x33, byte mode, mask 0. 78 byte capacity.
// One RS block: 80 data codewords + 20 error correction codewords.
export function qrMatrix(input){
 const bytes=new TextEncoder().encode(input); if(bytes.length>78)throw Error('URL too long for local QR encoder');
 const bits=[]; const append=(n,len)=>{for(let i=len-1;i>=0;i--)bits.push((n>>>i)&1)};
 append(4,4);append(bytes.length,8);bytes.forEach(b=>append(b,8));append(0,Math.min(4,640-bits.length));while(bits.length%8)bits.push(0);
 let words=[];for(let i=0;i<bits.length;i+=8)words.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));let pad=0;while(words.length<80)words.push(pad++%2===0?236:17);
 const exp=new Uint8Array(512),log=new Uint8Array(256);let x=1;for(let i=0;i<255;i++){exp[i]=x;log[x]=i;x<<=1;if(x&256)x^=285}for(let i=255;i<512;i++)exp[i]=exp[i-255];const mul=(a,b)=>a&&b?exp[log[a]+log[b]]:0;
 let gen=[1];for(let i=0;i<20;i++){const g=Array(gen.length+1).fill(0);gen.forEach((v,j)=>{g[j]^=v;g[j+1]^=mul(v,exp[i])});gen=g}
 const rem=[...words,...Array(20).fill(0)];for(let i=0;i<80;i++){const v=rem[i];if(v)gen.forEach((g,j)=>rem[i+j]^=mul(v,g))}words.push(...rem.slice(80));const stream=words.flatMap(b=>Array.from({length:8},(_,i)=>(b>>>(7-i))&1));
 const n=33,m=Array.from({length:n},()=>Array(n).fill(null));const set=(r,c,b)=>{if(r>=0&&c>=0&&r<n&&c<n)m[r][c]=!!b};
 function finder(r,c){for(let y=-1;y<=7;y++)for(let x=-1;x<=7;x++)set(r+y,c+x,x>=0&&x<=6&&y>=0&&y<=6&&(x===0||x===6||y===0||y===6||(x>=2&&x<=4&&y>=2&&y<=4)))}
 finder(0,0);finder(0,n-7);finder(n-7,0);
 for(let i=8;i<n-8;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)set(26+y,26+x,Math.abs(x)===2||Math.abs(y)===2||(x===0&&y===0));
 // L/mask 0 format value 0x77c4, least significant bit first.
 const fmt=0x77c4;const f=i=>(fmt>>>i)&1;
 for(let i=0;i<=5;i++)set(i,8,f(i));set(7,8,f(6));set(8,8,f(7));set(8,7,f(8));for(let i=9;i<15;i++)set(8,14-i,f(i));
 for(let i=0;i<8;i++)set(8,n-1-i,f(i));for(let i=8;i<15;i++)set(n-15+i,8,f(i));set(n-8,8,1);
 let index=0,up=true;for(let right=n-1;right>=1;right-=2){if(right===6)right--;for(let k=0;k<n;k++){const r=up?n-1-k:k;for(const c of [right,right-1])if(m[r][c]===null){set(r,c,(stream[index++]||0)^((r+c)%2===0?1:0))}}up=!up}
 return m;
}
export function qrSvg(input){const m=qrMatrix(input),n=m.length+8;let d='';m.forEach((row,y)=>row.forEach((v,x)=>{if(v)d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}));return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges" role="img" aria-label="QR code for JournalConnect"><path fill="white" d="M0 0h'+n+'v'+n+'H0z"/><path fill="#000" d="'+d+'"/></svg>'}
