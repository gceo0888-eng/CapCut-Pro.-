const Nav={items:[['edit','Edit','edit'],['template','Template','tpl'],['lab','Lab AI','lab'],['library','Pustaka','lib'],['me','Saya','me']],cur:'edit',
 init(){const n=document.getElementById('nav');Nav.items.forEach(([id,l,ic])=>{const b=document.createElement('button');b.dataset.p=id;b.innerHTML=App.icon(ic)+l;b.onclick=()=>Nav.go(id);n.appendChild(b)});Nav.go('edit')},
 go(id){Nav.cur=id;const m={edit:'edit',template:'template',lab:'lab',library:'library',me:'me'};document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+id));
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.p===id));document.getElementById('nav').classList.toggle('lab',id==='lab');if(id==='library')Lib.render()}};
