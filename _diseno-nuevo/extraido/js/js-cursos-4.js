(function(){
(function(){const m=document.querySelector('.mascot');if(!m)return;const ch=m.querySelector('.chr'),pu=m.querySelector('.pu');if(!pu||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let tx=0,ty=0,x=0,y=0,last=0,raf=0;const R=6,CX=105.5,CY=77,PX=101.10,PY=72.23;
function target(e){const r=ch.getBoundingClientRect(),s=r.width/220;const ex=r.left+CX*s,ey=r.top+CY*s;let dx=e.clientX-ex,dy=e.clientY-ey;const d=Math.hypot(dx,dy)||1,k=Math.min(d/260,1);
 const ox=dx/d*R*k,oy=dy/d*R*k;tx=(CX+ox-PX)*s;ty=(CY+oy-PY)*s;last=performance.now();if(!raf)raf=requestAnimationFrame(tick)}
function tick(){raf=0;if(performance.now()-last>3500){tx=0;ty=0}x+=(tx-x)*.18;y+=(ty-y)*.18;pu.style.transform='translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px)';
 if(Math.abs(tx-x)>.05||Math.abs(ty-y)>.05||(tx||ty))raf=requestAnimationFrame(tick)}
addEventListener('pointermove',target,{passive:true});addEventListener('pointerdown',target,{passive:true})})();
})();