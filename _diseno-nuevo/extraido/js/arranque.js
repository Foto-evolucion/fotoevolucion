
(function(){
var raf=window.requestAnimationFrame.bind(window),st=window.setTimeout.bind(window),si=window.setInterval.bind(window),pend=false,last=null;
function lum(c){var m=c.match(/[\d.]+/g);if(!m)return null;var a=m.length>3?+m[3]:1;if(a<.5)return null;return(.2126*m[0]+.7152*m[1]+.0722*m[2])/255}
function probe(x,y){var els=document.elementsFromPoint(x,y);for(var i=0;i<els.length;i++){var e=els[i];if(e.closest('header'))continue;var t=e.tagName;if(t==='IMG'||t==='VIDEO'||t==='CANVAS'||t==='svg')return 0;var cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=='none'&&cs.backgroundImage.indexOf('gradient')<0)return 0;var l=lum(cs.backgroundColor);if(l!==null)return l}return 0}
function run(){pend=false;var n=document.querySelector('header nav');if(!n)return;var r=n.getBoundingClientRect();if(!r.width)return;var y=r.top+r.height/2,v=0,c=0;[.12,.3,.5,.7,.9].forEach(function(f){var l=probe(r.left+r.width*f,y);c++;if(l>.62)v++});var lt=v>=3;if(lt!==last){last=lt;document.body.classList.toggle('nav-lt',lt)}}
function sched(){if(!pend){pend=true;raf(run)}}
addEventListener('scroll',sched,{passive:true});addEventListener('resize',sched);addEventListener('hashchange',function(){st(sched,80);st(sched,400)});
new MutationObserver(sched).observe(document.getElementById('app'),{childList:true,attributes:true,attributeFilter:['class']});new MutationObserver(function(){st(sched,120)}).observe(document.getElementById('app'),{childList:true});
st(sched,100);si(sched,1000);
})();
