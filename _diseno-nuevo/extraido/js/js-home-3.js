(function(){
(function(){var m=document.querySelector(".mp .gmap");if(!m)return;var rm=function(){m.remove()};document.addEventListener("securitypolicyviolation",function(e){if(/frame/.test(e.violatedDirective))rm()});m.addEventListener("error",rm)})();
})();