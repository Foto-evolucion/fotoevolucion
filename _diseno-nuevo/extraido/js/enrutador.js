var PAGES={"home": {"title": "Foto Evolución | Escuela de fotografía en Morón", "cls": "", "js": ["js-home-0", "js-home-1", "js-home-2", "js-home-3"]}, "cursos": {"title": "Nuestros cursos | Foto Evolución", "cls": "dk", "js": ["js-cursos-0", "js-cursos-1", "js-cursos-2", "js-cursos-3", "js-cursos-4", "js-cursos-5", "js-cursos-6"]}, "curso-inicial": {"title": "Curso Inicial | Foto Evolución", "cls": "dk", "js": ["js-curso-inicial-0", "js-curso-inicial-1"]}, "curso-profesional": {"title": "Curso Profesional | Foto Evolución", "cls": "dk", "js": ["js-curso-profesional-0", "js-curso-profesional-1"]}, "carrera": {"title": "Carrera de Fotografía | Foto Evolución", "cls": "dk", "js": ["js-carrera-0", "js-carrera-1", "js-carrera-2"]}, "contacto": {"title": "Contacto | Foto Evolución", "cls": "", "js": ["js-contacto-0", "js-contacto-1"]}, "galeria": {"title": "Galería | Foto Evolución", "cls": "dk", "js": ["js-galeria-0", "js-galeria-1"]}, "staff": {"title": "Staff | Foto Evolución", "cls": "dk", "js": ["js-staff-0", "js-staff-1"]}, "omar": {"title": "Omar Perera | Foto Evolución", "cls": "dk", "js": ["js-omar-0", "js-omar-1"]}, "workshops": {"title": "Workshops | Foto Evolución", "cls": "dk", "js": ["js-workshops-0"]}, "instituto": {"title": "Instituto | Foto Evolución", "cls": "dk", "js": ["js-instituto-0"]}};
(function(){
var app=document.getElementById('app'),cur=null,reg=[],ints=new Set,tos=new Set,rafs=new Set;
var AE=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(t,f,o){if(this===window||this===document||this===document.documentElement||this===document.body)reg.push([this,t,f,o]);return AE.call(this,t,f,o)};
var SI=window.setInterval,ST=window.setTimeout,RA=window.requestAnimationFrame;
window.setInterval=function(f,ms){var a=[].slice.call(arguments,2);var id=SI.apply(window,[f,ms].concat(a));ints.add(id);return id};
window.setTimeout=function(f,ms){var a=[].slice.call(arguments,2);var id=ST.apply(window,[function(){tos.delete(id);if(typeof f==='function')f.apply(null,a)},ms]);tos.add(id);return id};
window.requestAnimationFrame=function(f){var id=RA(function(t){rafs.delete(id);f(t)});rafs.add(id);return id};
function cleanup(){reg.forEach(function(r){r[0].removeEventListener(r[1],r[2],r[3])});reg=[];ints.forEach(clearInterval);ints.clear();tos.forEach(clearTimeout);tos.clear();rafs.forEach(cancelAnimationFrame);rafs.clear()}
function parse(){var h=location.hash.replace(/^#\/?/,'');var p=h.split('/');var pg=p[0]||'home',sec=p[1]||'';
 if(!PAGES[pg]){pg='home';sec=''}return{pg:pg,sec:sec}}
function mount(pg){
 cleanup();var P=PAGES[pg];cur=pg;
 app.className='pg-'+pg+(P.cls?' '+P.cls:'');
 app.innerHTML=document.getElementById('tpl-'+pg).textContent;
 document.title=P.title;
 P.js.forEach(function(id){var code=document.getElementById(id).textContent;var s=document.createElement('script');s.textContent=code;app.appendChild(s)});
 document.body.style.background=getComputedStyle(app).backgroundColor;
}
function go(){var r=parse();
 if(r.pg!==cur){mount(r.pg);window.scrollTo(0,0)}
 if(r.sec){var el=document.getElementById(r.sec);if(el)ST(function(){el.scrollIntoView({behavior:cur===r.pg?'smooth':'auto',block:'start'})},60)}
 else if(r.pg===cur){window.scrollTo({top:0})}
}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!app.contains(a))return;var h=a.getAttribute('href');
 if(h==='#'){e.preventDefault();return}
 if(h.charAt(0)==='#'&&h.charAt(1)!=='/'){var el=document.getElementById(h.slice(1));e.preventDefault();if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(h===location.hash||(h==='#/'&&!location.hash)){e.preventDefault();go()}
},true);
addEventListener('hashchange',go);
reg=[];go();
})();
