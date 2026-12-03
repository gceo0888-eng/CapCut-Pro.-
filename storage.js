const Store={get(k,d){try{const v=localStorage.getItem('cc_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('cc_'+k,JSON.stringify(v))}catch(e){}},
 addProject(p){const a=Store.get('projects',[]);a.unshift(p);Store.set('projects',a)}};
