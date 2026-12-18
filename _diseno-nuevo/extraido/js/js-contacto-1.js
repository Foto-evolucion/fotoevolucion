(function(){
(function(){var f=document.getElementById('cf');if(!f)return;
var rules={nm:function(v){return v.trim()?'':'Escribí tu nombre'},ml:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())?'':'Escribí un mail válido'},ms:function(v){return v.trim().length>=5?'':'Contanos brevemente en qué te ayudamos'}};
function chk(id){var el=document.getElementById(id),e=document.getElementById(id+'-e'),m=rules[id](el.value);el.setAttribute('aria-invalid',m?'true':'false');el.closest('.f').classList.toggle('bad',!!m);e.textContent=m;return !m}
Object.keys(rules).forEach(function(id){var el=document.getElementById(id);el.addEventListener('blur',function(){chk(id)});el.addEventListener('input',function(){if(el.closest('.f').classList.contains('bad'))chk(id)})});
f.addEventListener('submit',function(ev){ev.preventDefault();var ok=true,first=null;Object.keys(rules).forEach(function(id){if(!chk(id)){ok=false;first=first||document.getElementById(id)}});if(!ok){first.focus();return}
var g=function(i){return document.getElementById(i).value.trim()};
var t='Hola! Soy '+g('nm')+(g('ap')?' '+g('ap'):'')+'.\n\n'+g('ms')+'\n\nMail: '+g('ml')+(g('tl')?'\nTeléfono: '+g('tl'):'');
var url='https://wa.me/5491168330670?text='+encodeURIComponent(t);
var a=document.getElementById('cf-a');a.href=url;document.getElementById('cf-ok').hidden=false;window.open(url,'_blank','noopener')});
var m=document.querySelector('.cmap .gmap');if(m)document.addEventListener('securitypolicyviolation',function(e){if(/frame/.test(e.violatedDirective))m.remove()})})();
})();