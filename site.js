(function(){var d=document.documentElement;d.dataset.theme=d.dataset.theme||"dark";
try{var t=localStorage.getItem("theme");if(t)d.dataset.theme=t}catch(e){}
document.addEventListener("DOMContentLoaded",function(){var b=document.getElementById("theme");if(!b)return;
function s(){var l=d.dataset.theme==="light";b.textContent=l?"Dark":"Light";var m=document.querySelector("meta[name=theme-color]");if(m)m.content=l?"#faf8f6":"#161616"}
s();b.addEventListener("click",function(){d.dataset.theme=d.dataset.theme==="light"?"dark":"light";try{localStorage.setItem("theme",d.dataset.theme)}catch(e){}s()})})})();
