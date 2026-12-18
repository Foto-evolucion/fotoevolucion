(function(){
(function(){const car=document.getElementById('car');if(!car)return;const its=[...car.querySelectorAll('.it')],lbs=[...car.querySelectorAll('.lb')],N=its.length;let c=3;
const SZ=[[1,.54,.69],[0,.7,.7],[0,1,1]];
function lay(){const W=car.clientWidth,H=car.clientHeight,k=Math.min(1,W/1250);const cw=298*k*Math.max(1,H/374>1?1:1),ch=374*k;car.style.setProperty('--cy',(ch/2)+'px');car.style.height=(ch+64)+'px';car.style.setProperty('--ly',(ch+30)+'px');
const prev=lay.p||(lay.p=[]);its.forEach((el,i)=>{let o=((i-c)%N+N)%N;if(o>N/2)o-=N;const a=Math.abs(o);let w,h,x,op=1;const jump=prev[i]!==undefined&&Math.abs(o-prev[i])>3;prev[i]=o;
 if(a===0){w=298;h=374;x=0}else if(a===1){w=210;h=263;x=o*271}else if(a===2){w=162;h=203;x=o*236.5}else{w=162;h=203;x=Math.sign(o||1)*520;op=0}
 if(jump){el.style.transition='none';lbs[i].style.transition='none'}el.style.width=w*k+'px';el.style.height=h*k+'px';el.style.left=(W/2+x*k)+'px';el.style.opacity=op;el.style.pointerEvents=op?'auto':'none';
 const l=lbs[i];l.style.left=(W/2+(a>2?Math.sign(o||1)*520:x)*k)+'px';l.style.opacity=op;l.classList.toggle('on',a===0);if(jump){void el.offsetWidth;el.style.transition='';l.style.transition=''}})}
function go(d){c=((c+d)%N+N)%N;lay()}
car.querySelector('.l').onclick=()=>go(-1);car.querySelector('.r').onclick=()=>go(1);
its.forEach((el,i)=>el.onclick=()=>{let o=((i-c)%N+N)%N;if(o>N/2)o-=N;if(o)go(o)});
addEventListener('resize',lay);lay();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let t=setInterval(()=>go(1),4500);car.addEventListener('mouseenter',()=>clearInterval(t));car.addEventListener('mouseleave',()=>t=setInterval(()=>go(1),4500))}})();
})();