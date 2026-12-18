(function(){
const b=document.querySelector('.burger'),mn=document.querySelector('.menu');b&&b.addEventListener('click',()=>{const o=mn.classList.toggle('open');b.setAttribute('aria-expanded',o)});
(function(){const t=[...document.querySelectorAll('.ci [role=tab]')],p=[...document.querySelectorAll('.ci [role=tabpanel]')];t.forEach((b,i)=>b.addEventListener('click',()=>{t.forEach((x,j)=>x.setAttribute('aria-selected',j===i));p.forEach((x,j)=>x.hidden=j!==i)}))})();
(function(){var h=document.getElementById("app"),y=scrollY;addEventListener('scroll',function(){var n=scrollY;if(n>y&&n>60)h.classList.add('nopromo');else if(n<y)h.classList.remove('nopromo');y=n},{passive:true})})();
})();