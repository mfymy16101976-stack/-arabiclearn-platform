(function(){
if(window.__fitOn)return;window.__fitOn=1;
var D=document;
/* 1) لا تتحرك الصفحة المضيفة أبدًا: التمرير يبقى داخل النشاط */
function scroller(el){var p=el.parentElement;while(p&&p!==D.documentElement){var o=getComputedStyle(p).overflowY;if((o==="auto"||o==="scroll")&&p.scrollHeight>p.clientHeight+2)return p;p=p.parentElement}return null}
Element.prototype.scrollIntoView=function(){var s=scroller(this);if(!s)return;var a=s.getBoundingClientRect(),b=this.getBoundingClientRect();s.scrollTop+=b.top-a.top-12};
var f0=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(o){o=o||{};if(o.preventScroll===undefined)o.preventScroll=true;return f0.call(this,o)};
var st=window.scrollTo;window.scrollTo=function(a,b){var w=D.getElementById("__fit");if(w){var t=typeof a==="object"&&a?(a.top||0):(b||0);w.scrollTop=t;return}return st.apply(window,arguments)};
/* 2) النشاط داخل حاوية ثابتة بحجم الإطار قابلة للتمرير */
function wrap(){var b=D.body;if(!b||D.getElementById("__fit"))return;if(b.classList.contains("fx"))return;
 var w=D.createElement("div");w.id="__fit";var k=[].slice.call(b.childNodes);
 D.documentElement.classList.add("fit");b.insertBefore(w,b.firstChild);
 k.forEach(function(n){if(n.nodeType===1&&/^(SCRIPT|STYLE|LINK)$/.test(n.tagName))return;w.appendChild(n)})}
/* 3) شريط أرقام الأسئلة: يتمرر ويُبقي السؤال الحالي في الوسط */
var q=0;function center(){q=0;[].forEach.call(D.querySelectorAll(".nav"),function(n){var c=n.querySelector(".cur");if(!c)return;var a=n.getBoundingClientRect(),b=c.getBoundingClientRect();n.scrollLeft+=(b.left+b.width/2)-(a.left+a.width/2)})}
function init(){wrap();center();new MutationObserver(function(){if(!q)q=requestAnimationFrame(center)}).observe(D.body,{childList:true,subtree:true})}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",init);else init();
})();
