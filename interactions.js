const Ix={t:0,init(){document.addEventListener('click',e=>{const b=e.target.closest('[data-toast]');if(b)Ix.toast(b.dataset.toast)});
 document.getElementById('modal').addEventListener('click',e=>{if(e.target.id==='modal')Ix.close()});
 document.getElementById('file').addEventListener('change',e=>{const fs=[...e.target.files];fs.forEach(f=>Store.addProject({name:f.name,type:f.type.startsWith('video')?'video':'foto',size:f.size,date:new Date().toLocaleDateString('id-ID')}));
  if(fs.length){Ix.toast(fs.length+' proyek dicatat di Pustaka');Lib.render()}e.target.value=''})},
 toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(Ix.t);Ix.t=setTimeout(()=>t.classList.remove('show'),1800)},
 modal(title,text,btns){const s=document.getElementById('sheet');s.innerHTML=`<h3>${title}</h3><p>${text}</p><div class="btns"></div>`;
  btns.forEach(([l,fn,pri])=>{const b=document.createElement('button');b.textContent=l;if(pri)b.className='pri';b.onclick=()=>{Ix.close();fn&&fn()};s.lastChild.appendChild(b)});document.getElementById('modal').classList.add('show')},
 close(){document.getElementById('modal').classList.remove('show')},pick(){document.getElementById('file').click()}};
