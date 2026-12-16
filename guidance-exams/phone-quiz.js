/* سلوك الهاتف للأنشطة والاختبارات؛ لا يعمل على الحاسوب أو اللوحي */
(function(){
 var root=document.documentElement;if(!root.classList.contains('pq'))return;
 var $=function(i){return document.getElementById(i)},card=$('card'),hero=document.querySelector('.hero');if(!card)return;
 window.scrollTo=function(o,y){document.scrollingElement.scrollTo(typeof o==='object'?o:{left:o||0,top:y||0})};
 if(hero&&hero.querySelector('.student')){var b=document.createElement('button');b.type='button';b.className='pq-info noprint';
  var lab=function(){var o=hero.classList.contains('pq-open');b.textContent=o?'إخفاء البيانات ▲':'اكتب اسمك وشعبتك ▼';b.setAttribute('aria-expanded',o)};
  b.onclick=function(){hero.classList.toggle('pq-open');lab()};lab();hero.insertBefore(b,hero.querySelector('.stats,.struct,.student'));
  var ls=hero.querySelector('.lestop');if(ls)hero.appendChild(ls);}
 var fab=$('keyfab'),foot=document.querySelector('.foot');if(fab&&foot)foot.parentNode.insertBefore(fab,foot);
 /* خياران في الصف حين تكون الخيارات قصيرة، وخيار واحد حين تطول */
 function fit(){var o=card.querySelector('.opts');if(!o)return;var m=0,w=0;[].forEach.call(o.querySelectorAll('.opt>span:last-child'),function(s){var t=s.textContent.replace(/[ً-ْٰ]/g,'').trim();m=Math.max(m,t.length);t.split(/\s+/).forEach(function(x){w=Math.max(w,x.length)})});o.classList.toggle('pq2',m<=26&&w<=11&&innerWidth>=340)}
 new MutationObserver(fit).observe(card,{childList:true});fit();
 document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button');if(!t)return;
  if(t.id==='finish'&&!t.dataset.go){var miss=Q.map(function(q,i){return i}).filter(function(i){var q=Q[i];return q.o&&q.o.length&&q.pick==null&&!q.show});
   if(miss.length){e.stopPropagation();e.preventDefault();var old=card.querySelector('.pq-miss');if(old)old.remove();
    var d=document.createElement('div');d.className='pq-miss';d.setAttribute('role','alert');
    d.textContent='أسئلة لم تُجب عنها: '+miss.map(function(i){return Q[i].n||i+1}).join('، ');
    var w=document.createElement('div'),g=document.createElement('button'),f=document.createElement('button');g.type=f.type='button';g.textContent='أكمل الإجابة';f.textContent='أنهِ واعرض الدرجة';
    g.onclick=function(){cur=miss[0];if(typeof LES!=='undefined')lesson=LES.findIndex(function(x){return x.items.includes(cur)});draw();top()};
    f.onclick=function(){d.remove();finish()};w.append(g,f);d.append(w);card.append(d);d.scrollIntoView({block:'center'});}
   return;}
  if(t.id==='next'||t.id==='prev'||t.closest('#nav'))setTimeout(top,0);
 },true);
 function top(){card.scrollIntoView({block:'start'})}
})();
