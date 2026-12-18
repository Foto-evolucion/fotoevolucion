(function(){
const b=document.querySelector('.burger'),mn=document.querySelector('.menu');b&&b.addEventListener('click',()=>{const o=mn.classList.toggle('open');b.setAttribute('aria-expanded',o)});
})();