/* تسجيل إجابات الطالب في الصفحات المستقلة (أنشطة، دروس) ليراها المعلم — يكتب في تقدّم الطالب نفسه */
(function(){
var K='atqan-progress-v1';
function ld(){try{var s=localStorage.getItem(K);return s?JSON.parse(s):null}catch(e){return null}}
function base(){return{points:0,streak:{last:'',count:0,best:0},badges:{},done:{},counters:{},mistakes:{},mastered:0,log:[]}}
function sv(d){
 try{localStorage.setItem(K,JSON.stringify(d))}catch(e){return}
 try{window.dispatchEvent(new CustomEvent('atqan-progress'))}catch(e){}
 try{if(window.parent&&window.parent!==window)window.parent.dispatchEvent(new CustomEvent('atqan-progress'))}catch(e){}
}
/* o: {kind:'activity'|'lesson', src:'معرّف ثابت للصفحة', title:'عنوان ظاهر للمعلم', qid:'معرّف السؤال', q:'نص السؤال', options:[…], correct:رقم, picked:رقم, why:'تعليل'} */
window.atqTrack={answer:function(o){
 try{
  if(!o||o.picked==null||o.correct==null)return;
  var d=Object.assign(base(),ld()||{});
  d.mistakes=d.mistakes||{};d.counters=d.counters||{};d.done=d.done||{};
  var ok=o.picked===o.correct,now=Date.now(),id=o.kind+':'+o.src+'::'+o.qid;
  var first=!d.done['xq:'+id];
  if(first){
   d.done['xq:'+id]=now;
   d.counters['xt:'+o.title]=(d.counters['xt:'+o.title]||0)+1;
   if(ok)d.counters['xr:'+o.title]=(d.counters['xr:'+o.title]||0)+1;
  }
  var m=d.mistakes[id];
  if(!ok){
   if(m){m.n=(m.n||1)+1;m.picked=o.picked;m.last=now;delete m.fixed}
   else d.mistakes[id]={id:id,q:o.q,options:o.options,correct:o.correct,picked:o.picked,why:o.why,source:o.title,kind:o.kind,box:0,due:now+864e5,added:now,n:1,last:now};
  }else if(m&&!m.fixed){m.fixed=now}
  sv(d);
 }catch(e){}
}};
})();
