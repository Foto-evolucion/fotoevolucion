(function(){

const F=[["Estudio equipado","Estudio equipado","Practicás con luces, fondos y equipos profesionales desde la primera clase.","🏛️"],
["Apuntes propios","Apuntes propios","Material de estudio elaborado por nuestros docentes para cada curso.","📄"],
["Certificación","Certificación","Al terminar tu curso podés solicitar tu certificación.","🎓"],
["Préstamo de equipos","Préstamo de equipos","Cámaras y accesorios disponibles para que practiques sin comprar nada.","📷"],
["Acompañante docente","Acompañante docente","Un docente que te guía y te da devoluciones en cada trabajo.","👥"]];
const tabs=document.getElementById('tabs');
F.forEach((f,i)=>{const li=document.createElement('li'),b=document.createElement('button');
 b.textContent=f[0];b.setAttribute('role','tab');b.onclick=()=>sel(i);li.append(b);tabs.append(li)});
function sel(i){[...tabs.querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-selected',j===i));
 ft.textContent=F[i][1];fp.textContent=F[i][2];fi.textContent=F[i][3]}
const IC=['estudio','archivo','certificado','camara','reunion'],SM=['En cada clase','Para estudiar','Al finalizar','Para practicar','En todo el curso'];
/* Orden del bisel: 1 certificación, 2 estudio equipado, 3 préstamo de equipos, 4 apuntes propios, 5 acompañante docente */
const ORD=[2,0,3,1,4],STEP=15.5,dl=document.getElementById('dial'),rd=Math.PI/180,CX=1229,CY=344,RI=504,RA=436;
dl.innerHTML=ORD.map((n,k)=>`<button class="lb" data-k="${k}">${F[n][0]}</button>`).join('')+
 `<svg viewBox="0 0 1920 683" aria-hidden="true"><path class="arc" d="M961 0A436 436 0 0 0 961 688"/>`+
 ORD.map((n,k)=>`<g class="dot" data-k="${k}"><circle r="5"/><rect x="-18" y="-6" width="36" height="12" rx="6"/></g>`).join('')+`</svg>`+
 ORD.map((n,k)=>`<button class="tl" data-k="${k}" aria-label="${F[n][0]}"><i class="ic i-${IC[n]}"></i></button>`).join('')+
 `<div class="pn" role="status" aria-live="polite"><span class="ring" aria-hidden="true"></span><i class="ic big" id="dpb"></i><div class="pt"><small id="dps"></small><h2 id="dpt"></h2><p id="dpp"></p></div></div>`;
const q=x=>[...dl.querySelectorAll(x)],LB=q('.lb'),TL=q('.tl'),DT=q('.dot'),sec=document.querySelector('.features'),rv=document.getElementById('revs'),BG=ORD.map(n=>document.querySelectorAll('#bgs img')[[2,3,4,0,1].indexOf(n)]);
let cur=-1,tt=0,tc=0,raf=0,swT=0;
const vis=a=>{const d=Math.abs(a);return d<=22?1:Math.max(0,1-(d-22)/24)};
const pinned=()=>matchMedia('(min-width:961px) and (prefers-reduced-motion:no-preference)').matches;
let M={};
function meas(){M={Hs:dl.offsetHeight,Hr:rv.offsetHeight,vh:innerHeight}}
function draw(t){
 BG.forEach((im,k)=>im.style.opacity=(.15*Math.max(0,1-Math.abs(k-Math.min(t,4)))*(1-Math.min(1,Math.max(0,t-4)))).toFixed(3));
 ORD.forEach((n,k)=>{const a=(k-Math.min(t,4))*STEP,c=Math.cos(a*rd),s=Math.sin(a*rd),o=vis(a),y=((CY+RI*s)/6.83).toFixed(2)+'%',pe=o>.3?'auto':'none';
  TL[k].style.cssText=`left:${((CX-RI*c)/19.2).toFixed(2)}%;top:${y};--r:${(a*.65).toFixed(1)}deg;--s:${(.7+.3*o).toFixed(2)};opacity:${o};pointer-events:${pe}`;
  LB[k].style.cssText=`top:${y};opacity:${o};pointer-events:${pe}`;
  DT[k].setAttribute('transform',`translate(${(CX-RA*c).toFixed(1)} ${(CY+RA*s).toFixed(1)})`);DT[k].style.opacity=o});
 const a=Math.round(Math.min(t,4));
 if(a!==cur){cur=a;const n=ORD[a];[LB,TL,DT].forEach(L=>L.forEach((e,k)=>e.classList.toggle('on',k===a)));
  clearTimeout(swT);const pn=dl.querySelector('.pn');pn.classList.add('sw');
  swT=setTimeout(()=>{dpb.className='ic big i-'+IC[n];dps.textContent=SM[n];dpt.textContent=F[n][1];dpp.textContent=F[n][2];pn.classList.remove('sw')},160)}
 lay(t)}
function lay(t){
 if(!pinned()||!M.Hs){dl.style.transform='';dl.style.opacity='';dl.style.pointerEvents='';dl.classList.remove('rv');rv.style.cssText='';return}
 /* primero se retira la zona de certificación (sube y se desvanece) y recién después entran las opiniones: nunca se superponen */
 const r=Math.min(1,Math.max(0,t-4)),sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},eD=sm(r/.5),eR=sm((r-.5)/.5),yr=M.vh-M.Hr-24,D=M.vh-yr+10;
 dl.style.transform=`translateY(${(-.12*M.Hs*eD).toFixed(1)}px)`;dl.style.opacity=(1-eD).toFixed(3);dl.style.pointerEvents=eD>.5?'none':'';dl.classList.toggle('rv',r>0);
 rv.style.cssText=`transform:translateY(${((1-eR)*D).toFixed(1)}px);opacity:${eR.toFixed(3)};pointer-events:${eR>.5?'auto':'none'}`}
function tick(){tc+=(tt-tc)*.12;if(Math.abs(tt-tc)<.002)tc=tt;draw(tc);raf=tc===tt?0:requestAnimationFrame(tick)}
function onScroll(){if(!pinned())return;const d=sec.offsetHeight-innerHeight,p=d>0?Math.min(1,Math.max(0,-sec.getBoundingClientRect().top/d)):0;
 tt=Math.min(1,p/.95)*5;if(!raf)raf=requestAnimationFrame(tick)}
function go(k){if(pinned()){const d=sec.offsetHeight-innerHeight,top=sec.getBoundingClientRect().top+scrollY;scrollTo({top:top+(k/5)*.95*d,behavior:'smooth'})}else{tt=k;if(!raf)raf=requestAnimationFrame(tick)}}
dl.querySelectorAll('button').forEach(b=>b.onclick=()=>go(+b.dataset.k));
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{meas();onScroll();draw(tc)});
meas();onScroll();tc=tt;draw(tc);
requestAnimationFrame(()=>{meas();draw(tc)});addEventListener('load',()=>{meas();onScroll();draw(tc)});
sel(2);

const R=[
 {
  "n": "Naty Alarcón",
  "c": "#e8710a",
  "lg": 1,
  "m": "Local Guide · 11 opiniones · 30 fotos",
  "d": "Hace un año",
  "p": [
   [
    "img/0c21909a6ac4.jpg",
    "50% 35%"
   ],
   [
    "img/32360df9d8b1.jpg",
    "50% 40%"
   ],
   [
    "img/ecd1c99b507f.jpg",
    "50% 50%"
   ]
  ],
  "t": "Mi experiencia en foto evolución fue hermosa, desde que decidí aprender fotografía sabia que era el lugar correcto.\nPablo y omar (los profes) siempre muy respetuosos, dispuestos a explicarnos y la mejor onda.\nLas prácticas siempre interesantes que no me daban ganas de faltar nunca.\nPor lejos la mejor escuela de zona oeste 😊 foto evolución gracias por este hermoso camino recorrido junto a ustedes🤗"
 },
 {
  "n": "Sonia Veronica Kucharczuk",
  "c": "#a142f4",
  "lg": 0,
  "m": "2 opiniones · 3 fotos",
  "d": "Hace 9 meses",
  "p": [
   [
    "img/34edbce87d78.jpg",
    "50% 55%"
   ]
  ],
  "t": "Foto Evolución fue mucho más que una escuela para mí. Durante dos años encontré un espacio de aprendizaje y crecimiento.\nLos profesores, unos genios, transmiten su pasión por la fotografía acompañando constantemente y brindando motivación en cada clase y en cada práctica.\nDestaco la calidad humana, la dedicación y el profesionalismo.\nMe llevo conocimientos, mucho más de lo que pensaba, y también personas excelentes.\nAgradecida por todo lo aprendido y por haber sido parte de esta escuela. Sin dudas, un lugar que me marcó y que recomiendo.\nGracias miles foto evolución! 🫶"
 },
 {
  "n": "Klaas Jan Sant",
  "c": "#6b7683",
  "lg": 0,
  "m": "",
  "d": "Enero de 2026",
  "p": [],
  "t": "Dos años, aprendiendo a full el mundo maravilloso de fotografía. El curso forma un muy buen balance entre la teoría y la práctica, con ejercicios y tareas. Los profesores son unos genios, con su amplia experiencia, dan ejemplos claros."
 }
];
(()=>{ /* Opiniones: 3 visibles (la del medio destacada) con pase fluido; "Leer más" abre la reseña completa */
 const box=document.getElementById('stack'),stk=box.querySelector('.stk');
 const data=[...R].sort((a,b)=>(b.p.length>0)-(a.p.length>0)),N=data.length;
 const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>');
 const avt=r=>`<span class="av" style="background:${r.c}">${r.n[0].toUpperCase()}${r.lg?'<i class="lg" title="Local Guide"></i>':''}</span>`;
 const photos=(r,n)=>r.p.length?`<div class="ph">${r.p.slice(0,n).map(([u,pos],i)=>`<span data-zoom role="button" tabindex="0" aria-label="Ampliar foto"><img src="${u}" style="object-position:${pos}" alt="Foto de la reseña de ${r.n}" loading="lazy">${i===n-1&&r.p.length>n?`<em>+${r.p.length-n}</em>`:''}</span>`).join('')}</div>`:'';
 const head=r=>`<header>${avt(r)}<div><b>${r.n}</b>${r.m?`<small>${r.m}</small>`:''}</div></header><div class="rt"><span class="s" aria-label="5 estrellas">★★★★★</span><time>${r.d}</time></div>`;
 stk.innerHTML=data.map(r=>`<article class="sc"><div class="in">${head(r)}<p>${esc(r.t)}</p>${photos(r,3)}<button class="mas" type="button">Leer más</button></div></article>`).join('');
 const cards=[...stk.children],half=Math.floor(N/2);let cur=0,busy=false;
 const rel=(k,c)=>((k-c+N+half)%N)-half;
 const apply=(c,r)=>{c.dataset.p=Math.max(-2,Math.min(2,r));c.setAttribute('aria-hidden',r?'true':'false');c.querySelector('.in').inert=r!==0};
 const paint=()=>cards.forEach((c,k)=>apply(c,rel(k,cur)));
 function go(dir){if(busy||N<2)return;busy=true;
  const old=cards.map((_,k)=>rel(k,cur));cur=(cur+dir+N)%N;
  const nw=cards.map((_,k)=>rel(k,cur)),wrap=[];
  cards.forEach((c,k)=>{if(Math.abs(nw[k]-old[k])>1){wrap.push(k);c.classList.add('fade')}else apply(c,nw[k])});
  if(wrap.length)setTimeout(()=>wrap.forEach(k=>{const c=cards[k];c.classList.add('nt');apply(c,nw[k]);void c.offsetWidth;c.classList.remove('nt');c.classList.remove('fade')}),260);
  setTimeout(()=>{busy=false},780)}
 box.querySelector('.next').addEventListener('click',()=>go(1));
 box.querySelector('.prev').addEventListener('click',()=>go(-1));
 paint();

 /* ventanas emergentes: foto ampliada y reseña completa (se crean acá para no depender del orden del HTML) */
 const X='<button class="pop-x" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
 const mk=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.hidden=true;d.innerHTML=html;document.getElementById('app').append(d);return d};
 const pop=mk('pop img',X+'<img alt="">'),rp=mk('pop rpop',X+'<div class="rcard" tabindex="-1"></div>');
 let back=null;
 const show=(el,from)=>{back=from||back;el.hidden=false;requestAnimationFrame(()=>el.classList.add('on'));el.querySelector('.pop-x').focus()};
 const hide=el=>{el.classList.remove('on');setTimeout(()=>{el.hidden=true;if(el===pop)pop.querySelector('img').removeAttribute('src');if(back&&rp.hidden&&pop.hidden)back.focus()},230)};
 [pop,rp].forEach(el=>{el.querySelector('.pop-x').addEventListener('click',()=>hide(el));el.addEventListener('click',e=>{if(e.target===el)hide(el)});
  el.addEventListener('wheel',e=>{if(!e.target.closest('.rcard'))e.preventDefault()},{passive:false});
  el.addEventListener('touchmove',e=>{if(!e.target.closest('.rcard'))e.preventDefault()},{passive:false})});
 const zoom=t=>{const i=t.querySelector('img');if(!i)return;const p=pop.querySelector('img');p.src=i.src;p.alt=i.alt;show(pop,t)};
 const review=(r,from)=>{rp.querySelector('.rcard').innerHTML=head(r)+`<p>${esc(r.t)}</p>`+photos(r,r.p.length);show(rp,from)};
 document.addEventListener('click',e=>{const z=e.target.closest('[data-zoom]');if(z){zoom(z);return}});
 document.addEventListener('keydown',e=>{
  const z=e.target.closest&&e.target.closest('[data-zoom]');
  if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();zoom(z);return}
  if(e.key==='Escape'){if(!pop.hidden)hide(pop);else if(!rp.hidden)hide(rp)}});
 stk.addEventListener('click',e=>{const c=e.target.closest('.sc');if(!c||e.target.closest('[data-zoom]'))return;
  const k=cards.indexOf(c),r=rel(k,cur);
  if(e.target.closest('.mas')){review(data[k],e.target.closest('.mas'));return}
  if(r!==0)go(r>0?1:-1)});
 dispatchEvent(new Event('resize')); /* recalcula medidas de la zona fija */
})();

const GAL=[["img/8784b26cc8f4.jpg", "Books", "Modelo sentada en un sillón verde, en estudio", "50% 40%"], ["img/2ee966645c76.jpg", "Fotografía macro", "Araña en primer plano con fondo desenfocado", "50% 50%"], ["img/85bb71634a15.jpg", "Producciones en estudio", "Grupo de alumnos con un personaje en el estudio", "50% 45%"], ["img/73d0d918eb8d.jpg", "Fotografía infantil", "Bebé dormido sobre fondo rosa", "55% 40%"], ["img/70d96afe9175.jpg", "Iluminación", "Retrato en blanco y negro con luz de contraste", "50% 45%"], ["img/84b5cd14d7f0.jpg", "Fotografía publicitaria", "Botella iluminada en azul sobre fondo de madera", "55% 50%"], ["img/6b346c68c092.jpg", "Salida y fotografía nocturna", "Vía Láctea sobre un horizonte con árboles", "55% 50%"], ["img/c31138af537b.jpg", "Prácticas con modelos", "Retrato con capucha y humo sobre fondo negro", "50% 50%"], ["img/4b5076073b26.jpg", "Retrato beauty", "Retrato beauty con maquillaje rosa y manos en primer plano", "50% 40%"], ["img/adf933e3de99.jpg", "Manejo de cámara", "Zapatilla en primer plano con retrato desenfocado atrás", "50% 50%"], ["img/c11e28678aad.jpg", "Edición", "Comparación antes y después de la edición de un retrato", "50% 50%"], ["img/656dff55a1d3.jpg", "Profundidad de campo", "Mano sobre una reja con luz lateral", "50% 50%"]];
const gal=document.querySelector('.gal-grid');
gal.innerHTML='';
const CONC=["img/1092c38841c0.jpg","Fotografía conceptual","Figura encapuchada que sostiene un planeta Tierra rodeado de gotas de agua","50% 50%"],PRAC=["img/2374694132e8.jpg","Prácticas","Alumnos practicando con sus cámaras frente a una mesa con luces","50% 40%"];
[[...GAL.slice(0,6),CONC],[...GAL.slice(6),PRAC]].forEach((row,r)=>{
 const rowEl=document.createElement('div'),tr=document.createElement('div');
 rowEl.className='mq';tr.className='mq-track '+(r?'right':'left');
 for(let k=0;k<2;k++)row.forEach(g=>{const t=document.createElement('figure'),im=document.createElement('img');t.className='mq-t';
  im.src=g[0];im.alt=k?'':g[2];im.style.objectPosition=g[3];im.decoding='async';t.append(im);
  if(k)t.setAttribute('aria-hidden','true');
  {const c=document.createElement('figcaption');c.textContent=g[1];t.append(c)}
  tr.append(t)});
 rowEl.append(tr);gal.append(rowEl)});
document.querySelectorAll('.cnt').forEach(c=>{
 const to=+c.dataset.to,st=+c.dataset.step||1,from=+c.dataset.from||0,pre=c.dataset.pre||'',n=Math.round((to-from)/st)+1;
 c.textContent='';c.setAttribute('aria-label',pre.replace(/\u00a0/g,' ')+to);
 if(pre){const p=document.createElement('i');p.className='pre';p.textContent=pre;p.setAttribute('aria-hidden','true');c.append(p)}
 const col=document.createElement('span'),win=document.createElement('span');col.className='col';col.setAttribute('aria-hidden','true');
 for(let i=0;i<n;i++){const e=document.createElement('em');e.textContent=from+i*st;col.append(e)}
 win.className='win';win.style.width=String(to).length+'ch';win.append(col);c.append(win);
 const run=()=>{col.style.transform=`translateY(${-(n-1)*1.08}em)`};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){col.style.transition='none';run();return}
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){setTimeout(run,300);o.disconnect()}}),{threshold:.4}).observe(c)});

(()=>{ /* Globos de texto de los tres círculos del director */
 const ds=[...document.querySelectorAll('.dot-tip')];
 ds.forEach(d=>d.addEventListener('click',e=>{e.stopPropagation();const o=d.classList.contains('open');ds.forEach(x=>x.classList.remove('open'));if(!o)d.classList.add('open')}));
 document.addEventListener('click',()=>ds.forEach(x=>x.classList.remove('open')));
 addEventListener('keydown',e=>{if(e.key==='Escape')ds.forEach(x=>x.classList.remove('open'))});
})();
(()=>{ /* Fotos laterales de Omar: flotan apenas y reaccionan al mouse como resortes suaves */
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const pic=document.querySelector('.pic');if(!pic)return;
 const S=[...pic.querySelectorAll('.b1,.b2')].map(el=>({el,x:0,y:0,r:0,vx:0,vy:0,vr:0,tx:0,ty:0,tr:0}));
 let raf=0;
 const step=()=>{let live=false;
  S.forEach(s=>{s.vx+=(s.tx-s.x)*.07;s.vy+=(s.ty-s.y)*.07;s.vr+=(s.tr-s.r)*.07;s.vx*=.84;s.vy*=.84;s.vr*=.84;s.x+=s.vx;s.y+=s.vy;s.r+=s.vr;
   if(Math.abs(s.vx)+Math.abs(s.vy)+Math.abs(s.vr)+Math.abs(s.tx-s.x)+Math.abs(s.ty-s.y)>.02)live=true;
   s.el.style.translate=`${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;s.el.style.rotate=`${s.r.toFixed(3)}deg`});
  raf=live?requestAnimationFrame(step):0};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(step)};
 pic.addEventListener('pointermove',e=>{S.forEach(s=>{const b=s.el.getBoundingClientRect(),cx=b.left+b.width/2-s.x,cy=b.top+b.height/2-s.y,dx=(e.clientX-cx)/(b.width/2+4),dy=(e.clientY-cy)/(b.height/2+4);
   if(Math.abs(dx)<=1&&Math.abs(dy)<=1){s.tx=-dx*7;s.ty=-dy*7;s.tr=dx*3.5}else{s.tx=s.ty=s.tr=0}});kick()});
 pic.addEventListener('pointerleave',()=>{S.forEach(s=>{s.tx=s.ty=s.tr=0});kick()});
})();
const bg=document.querySelector('.burger'),mn=document.querySelector('.menu');
bg.onclick=()=>{const o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
mn.addEventListener('click',e=>{if(e.target.tagName==='A'){mn.classList.remove('open');bg.setAttribute('aria-expanded',false)}});

})();