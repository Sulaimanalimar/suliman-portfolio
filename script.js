document.getElementById('yr').textContent=new Date().getFullYear();
const btn=document.getElementById('menuBtn'),links=document.getElementById('links');
btn.addEventListener('click',()=>{const o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
