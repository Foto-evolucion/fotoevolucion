(function(){
(function(){
var gal=document.getElementById('gal'),lb=document.getElementById('lb2'),img=document.getElementById('lbimg'),ct=document.getElementById('lbc'),vm=document.getElementById('vm'),more=document.getElementById('more');
if(!gal||!lb)return;
var tiles=[].slice.call(document.querySelectorAll('main.gl .gt')),cur=0,last=null;
function vis(){return tiles}
function show(i){var v=vis();if(!v.length)return;cur=(i+v.length)%v.length;var t=v[cur],im=t.querySelector('img');
 if(im){img.src=im.src;img.alt=im.alt||'';img.hidden=false}else{img.removeAttribute('src');img.hidden=true}
 ct.textContent=(cur+1)+' / '+v.length;last=t}
function open(t){var v=vis();last=t;show(v.indexOf(t));lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.classList.add('lbopen');document.getElementById('lbx').focus()}
function close(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.classList.remove('lbopen');last&&last.focus()}
gal.addEventListener('click',function(e){var t=e.target.closest('.gt');if(t)open(t)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.getElementById('lbx').addEventListener('click',close);
document.getElementById('lbp').addEventListener('click',function(){show(cur-1)});
document.getElementById('lbn').addEventListener('click',function(){show(cur+1)});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;
 if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
 else if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button')),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
vm.addEventListener('click',function(){more.hidden=false;vm.hidden=true;vm.setAttribute('aria-expanded','true')});
})();
})();