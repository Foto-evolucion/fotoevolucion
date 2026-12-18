(function(){
(function(){
var D=[["Omar Perera", "Director y fotógrafo profesional", "Fotógrafo profesional desde 1989, formado en el Centro Argentino Fotográfico. Fundó Foto Evolución en 1991 y la dirige desde entonces. Fotografió campañas para marcas como Natura Cosméticos y cubrió eventos internacionales como el lanzamiento mundial de Windows XP. Su obra fue reconocida en salones fotográficos nacionales e internacionales."], ["Pablo Brusco", "Profesor", "Bio de prueba. Texto temporal para ver el diseño. Acá va la descripción real del docente cuando la escuela nos la pase."], ["Manuel Perera", "Fotógrafo profesional y administrador general", "Bio de prueba. Este texto es un relleno temporal para ver cómo queda el diseño. Acá va la descripción real de cada docente: qué tipo de fotografía hace y qué da en la escuela."], ["Soledad Pucciarelli", "Fotógrafa de eventos sociales", "Bio de prueba. Texto temporal para ver el diseño, a reemplazar por la descripción real del docente."], ["César Llull", "Especialista en iluminación", "Bio de prueba. Este texto es un relleno temporal para ver cómo queda el diseño. Acá va la descripción real de cada docente cuando la escuela nos la pase."], ["Paula Olivieri", "Experta en edición", "Bio de prueba. Texto temporal para ver el diseño. Acá va la descripción real de la docente cuando la escuela nos la pase."], ["Zaira Romero", "Diseñadora Gráfica", "Diseñadora gráfica (UBA), fotógrafa y community manager. Estudió marketing digital en Coderhouse, diseño UX/UI en Digit@lers y marketing de productos."]];
var st=document.getElementById('stage'),info=document.getElementById('info');if(!st||!info)return;
var sp=[].slice.call(st.querySelectorAll('.sp')),N=sp.length,cur=0,tm=0;
function rel(i){return (i-cur+N)%N}
function render(first){
 sp.forEach(function(b,i){var r=rel(i),old=+b.getAttribute('data-r'),jump=!first&&((old===5&&r===6)||(old===6&&r===5));
  if(jump){b.style.transition='opacity .4s';}
  b.setAttribute('data-r',r);b.style.order=r;
  if(jump){void b.offsetWidth;b.style.transition=''}
  b.setAttribute('aria-current',r===0?'true':'false');b.tabIndex=r===5?-1:0})}
var IG=['https://www.instagram.com/omarpereraph/','https://www.instagram.com/fotoevolucion/','https://www.instagram.com/fotoevolucion/','https://www.instagram.com/fotoevolucion/','https://www.instagram.com/fotoevolucion/','https://www.instagram.com/fotoevolucion/','https://www.instagram.com/zairaromero.ph/'];
function text(){var d=D[cur];var g=document.getElementById('sig');g.href=IG[cur];g.setAttribute('aria-label','Instagram de '+d[0]);document.getElementById('sn').textContent='#'+(cur+1);document.getElementById('sh').textContent=d[0];document.getElementById('sr').textContent=d[1];document.getElementById('sb').textContent=d[2];document.getElementById('sbt').hidden=cur!==0;document.getElementById('scnt').textContent=('0'+(cur+1)).slice(-2)+' / '+('0'+N).slice(-2)}
function go(i){i=(i+N)%N;if(i===cur)return;cur=i;render();info.classList.add('sw');clearTimeout(tm);tm=setTimeout(function(){text();info.classList.remove('sw')},180)}
sp.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});
document.getElementById('sn2').addEventListener('click',function(){go(cur+1)});
document.getElementById('sp').addEventListener('click',function(){go(cur-1)});
document.addEventListener('keydown',function(e){if(e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')go(cur+1);else if(e.key==='ArrowLeft')go(cur-1)});
render(true);text();
})();
})();