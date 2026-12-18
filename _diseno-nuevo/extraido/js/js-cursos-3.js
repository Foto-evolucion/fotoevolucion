(function(){
(function(){let y=scrollY,t=false;const r=document.getElementById("app");function f(){t=false;const n=scrollY;if(n<=10)r.classList.remove('nopromo');else if(n>y+4)r.classList.add('nopromo');else if(n<y-4)r.classList.remove('nopromo');y=n}addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(f)}},{passive:true})})();
})();