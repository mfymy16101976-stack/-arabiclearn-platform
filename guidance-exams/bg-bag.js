(function(){try{
var p=location.pathname,q=new URLSearchParams(location.search),id=null;
var M={abniya:19,nawasikh:20,ism:21,fil:22,adawat:23,mamnu:24};
if(/lesson-exam\.html$/.test(p)){var m=(q.get('l')||'').match(/^(s3t1-\d\d)/);if(m)id=m[1]}
else if(/sec3-nahw\.html$/.test(p)){var n=M[q.get('d')];if(n)id='s3t1-'+n}
else{var f=(p.match(/maps-sec3\/([a-z]+)/)||[])[1];if(f&&M[f])id='s3t1-'+M[f]}
if(!id)return;
var css='html,body{background:linear-gradient(180deg,rgba(6,20,38,.5),rgba(6,20,38,.78)),url(/books/img/bg/'+id+'.jpg) center/cover fixed no-repeat!important}';
if(/lesson-exam\.html$/.test(p))css+='.wrap{min-height:calc(100vh - 118px);display:flex;flex-direction:column;padding:14px 22px!important}.wrap>div:first-child{flex:1;display:flex;flex-direction:column}.card{flex:1;display:flex;flex-direction:column;justify-content:center;padding:22px 26px 26px!important;background:rgba(255,253,246,.97)!important}.og{gap:16px!important}.og .o{min-height:84px!important;padding:8px 16px!important}@media(max-width:640px){.wrap{padding:10px!important}.og .o{min-height:64px!important}}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
}catch(e){}})();
