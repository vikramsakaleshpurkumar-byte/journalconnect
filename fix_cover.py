from pathlib import Path
p=Path('app.js');s=p.read_text(encoding='utf-8')
import re
s=re.sub(r' onload="this.parentElement.classList.add\(.*?onerror=".*?">', '>',s,count=1)
marker="document.addEventListener('click',e=>"
handler="""document.addEventListener('error',e=>{const img=e.target;if(img instanceof HTMLImageElement&&img.classList.contains('official-cover')){if(img.dataset.fallback){const next=img.dataset.fallback;img.dataset.fallback='';img.src=next}else img.remove()}},true);
"""
s=s.replace(marker,handler+marker,1)
p.write_text(s,encoding='utf-8')
