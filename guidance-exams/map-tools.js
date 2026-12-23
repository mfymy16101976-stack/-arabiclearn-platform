(function(){
var LOGO='/brand/atqan-logo.png';
function btn(fn){
 if(document.getElementById('mt-btn'))return;
 var b=document.createElement('button');b.id='mt-btn';b.type='button';b.textContent='🖨 طباعة الخريطة';
 b.style.cssText='position:fixed;left:12px;bottom:12px;z-index:99998;font:700 18px "Noto Naskh Arabic",serif;padding:9px 20px;border-radius:999px;border:2px solid #12294a;background:#12294a;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)';
 b.onclick=fn;document.body.appendChild(b)}
function esc(s){return String(s||'').replace(/[<>&]/g,'')}
function print(srcDoc,nodes,title){
 var head='';
 [].forEach.call(srcDoc.querySelectorAll('style'),function(s){head+='<style>'+s.textContent+'</style>'});
 [].forEach.call(srcDoc.querySelectorAll('link[rel=stylesheet]'),function(l){head+='<link rel="stylesheet" href="'+l.href+'">'});
 var body='';(nodes.length===undefined?[nodes]:[].slice.call(nodes)).forEach(function(n){body+=n.outerHTML});
 var h='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><base href="'+srcDoc.baseURI+'"><title>'+esc(title)+'</title>'+head+
 '<style>@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important;margin:0!important;height:auto!important;overflow:visible!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}'+
 '.slide,.sl{position:static!important;display:block!important;opacity:1!important;transform:none!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important}'+
 '.mt-h{display:flex;align-items:center;gap:12px;border-bottom:3px solid #c9a227;padding:2px 8px 8px;margin-bottom:8px;direction:rtl;font-family:"Noto Naskh Arabic",serif;color:#12294a}'+
 '.mt-h img{width:56px;height:56px;border-radius:12px}.mt-h b{font-size:24px}.mt-h small{display:block;font:700 13px Arial,sans-serif;color:#6b5314;direction:ltr;text-align:right}.mt-h h2{margin:0 auto 0 0;font-size:26px}'+
 'img{max-width:100%;max-height:150mm;object-fit:contain}</style></head><body>'+
 '<div class="mt-h"><img src="'+LOGO+'"><div><b>أَتْقِنِ اللُّغَةَ العَرَبِيَّةَ وَمَارِسْهَا</b><small>www.arabiclearn.us.com</small></div><h2>'+esc(title)+'</h2></div>'+body+'</body></html>';
 var w=window.open('','_blank');
 if(!w){alert('اسمح بالنوافذ المنبثقة ثم أعد المحاولة');return}
 w.document.open();w.document.write(h);w.document.close();
 var done=false;function go(){if(done)return;done=true;w.focus();w.print()}
 w.onload=function(){setTimeout(go,700)};setTimeout(go,2500)}
window.MapTools={btn:btn,print:print};
})();
