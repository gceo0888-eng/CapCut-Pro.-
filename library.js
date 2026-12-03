const Lib={tabs:['Proyek','Dihasilkan','Ruang','Galeri','Sampah'],fl:['Semua','Video','Foto','Template','Kamera'],tab:'Proyek',f:'Semua',
 init(){Lib.mk('libTabs',Lib.tabs,'tab','tab');Lib.mk('libFilters',Lib.fl,'chip','f');document.getElementById('libFab').onclick=Ix.pick},
 mk(id,a,cls,key){const c=document.getElementById(id);a.forEach(n=>{const b=document.createElement('button');b.className=cls;b.textContent=n;b.onclick=()=>{Lib[key]=n;Lib.render()};c.appendChild(b)})},
 render(){document.querySelectorAll('#libTabs .tab').forEach(b=>b.classList.toggle('on',b.textContent===Lib.tab));document.querySelectorAll('#libFilters .chip').forEach(b=>b.classList.toggle('on',b.textContent===Lib.f));
 const all=Lib.tab==='Proyek'?Store.get('projects',[]):[];const l=all.filter(p=>Lib.f==='Semua'||p.type===Lib.f.toLowerCase().replace('foto','foto'));const el=document.getElementById('libBody');
 el.innerHTML=l.length?'<div class="plist">'+l.map(p=>`<div class="pj"><b>${p.name}</b><span>${p.type} · ${p.date}</span></div>`).join('')+'</div>':`<div class="emp">${App.icon('inbox')}<b>Belum ada proyek</b>Proyek Anda akan muncul di sini.<br>Mulai buat sekarang.<button id="emB">${App.icon('plus')}Buat</button></div>`;
 const e=document.getElementById('emB');if(e)e.onclick=Ix.pick}};
