(function(){
(function(){const m=document.querySelector('.mascot');if(!m)return;const c=m.parentElement;let done=false;const show=()=>{if(done)return;done=true;m.classList.add('in')};
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){show();o.disconnect()}},{threshold:.55}).observe(c)}else show();
addEventListener('scroll',()=>{if(innerHeight+scrollY>=document.documentElement.scrollHeight-40)show()},{passive:true})})();
})();