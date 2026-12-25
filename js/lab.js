/* Arabic only: how Arabic script is shown and read out. Loaded after the engine, before the chapters. The engine itself knows nothing about it. */
(function(){
'use strict';
/* one run of Arabic: letters, marks and joiners, with single spaces between the words of a phrase */
var L='\u0600-\u06FF\u200C\u200D\uFB50-\uFDFF\uFE70-\uFEFE',RUN=new RegExp('['+L+']+(?: +['+L+']+)*','g'),HAS=new RegExp('['+L+']'),ONLY=new RegExp('^\\s*['+L+'\\s]+$');
function wrap(t){return t.replace(RUN,function(m){return '<bdi class="ar" lang="ar" dir="rtl">'+m+'</bdi>';});}
/* 1. text the engine formats: wrap the runs outside the tags */
var fmt=PL.fmt;
PL.fmt=function(s){var h=String(fmt(s));return HAS.test(h)?h.split(/(<[^>]*>)/).map(function(p){return p.charAt(0)==='<'?p:wrap(p);}).join(''):h;};
/* 2. text the engine puts in as it is (answers, words, buttons, the grown-ups page): wrap it as soon as it lands on the page */
function visit(n){
  if(n.nodeType===3){
    var p=n.parentNode;
    if(!p||!HAS.test(n.nodeValue)||/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE|text)$/i.test(p.nodeName)||(p.closest&&p.closest('bdi.ar,svg')))return;
    var only=ONLY.test(p.textContent),box=document.createElement('span');
    box.innerHTML=wrap(n.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'));
    while(box.firstChild)p.insertBefore(box.firstChild,n);
    p.removeChild(n);
    if(only&&p.classList)p.classList.add('ao');
    return;
  }
  if(n.nodeType!==1||n.nodeName==='CANVAS'||n.nodeName==='svg'||n.id==='srSay'||(n.classList&&n.classList.contains('ar')))return;
  Array.prototype.slice.call(n.childNodes).forEach(visit);
}
if(window.MutationObserver)new MutationObserver(function(list){
  list.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,function(n){if(n.isConnected!==false&&n.id!=='srSay'&&!(n.parentNode&&n.parentNode.id==='srSay'))visit(n);});});
}).observe(document.getElementById('stage')||document.body,{childList:true,subtree:true});
/* 3. voices. An English voice cannot read Arabic script, and it says the Arabic words in English letters wrongly. For a beginner a wrong sound is worse
   than none, so the voice reads the English and says “this word” where an Arabic word stands. A screen reader still gets the words in English letters */
var spoken=PL.spoken;
PL.spoken=function(h){return String(spoken(h)).replace(RUN,' ').replace(/\(\s*\)/g,' ').replace(/\s+([.,!?;:])(?!\d)/g,'$1').replace(/\s+/g,' ').trim();};
var SAY=['SabaaH al-khayr','SabaaH an-noor','masaa al-khayr','masaa an-noor','Bayt al-Qamar','haadhihi ukhtee','ash-shams','al-shams','ash-shaay','al-shaay','aT-Tabbaakh','al-Tabbaakh','al-qamar','al-bayt','al-maTbakh','an-najma','al-baHr','shukran',
  'dars','madrasa','al-noor','SabaaH','masaa','an-noor','al-khayr','khayr','noor','baab','bayt','maTbakh','khubz','maktab','miftaaH','shams','najma','najm','yawm','tamr','kitaaba','kitaab','Hoot','maTar','maTaar','jamal','jamaal','Hamaam','Hammaam','teen','Teen','sayf','Sayf','qamar','shaay','baHr','Tabbaakha','Tabbaakh','Tabkh','kaatib','la’ib','mal’ab','laa’ib','ash-','an-','aT-','al-'];
SAY=SAY.concat(SAY.map(function(w){return w.charAt(0).toUpperCase()+w.slice(1);}));   /* the same words at the start of a sentence */
var WORDS=new RegExp('(^|[^A-Za-z’])(?:'+SAY.sort(function(a,b){return b.length-a.length;}).join('|')+')(?![A-Za-z])','g');
function quiet(t){
  return PL.plain(t).replace(RUN,function(m){return m.replace(/[\u064B-\u0670\u0640]/g,'').length<2?' this letter ':' this word ';})
    .replace(WORDS,'$1this word').replace(/this word(?:[\s,:“”"]*this word)+/g,'this word').replace(/\s+([.,!?;:])/g,'$1').replace(/\s+/g,' ').trim();
}
['readAloud','speakLong'].forEach(function(k){var f=PL[k];PL[k]=function(t,o){return f(quiet(t),o);};});
PL.voice=function(){return null;};
document.documentElement.classList.remove('canSay');
/* 4. have the letters ready before the first screen needs them */
if(document.fonts&&document.fonts.load)try{document.fonts.load('600 40px "Noto Naskh Arabic"','\u0628').catch(function(){});}catch(e){}
window.__quiet=quiet;
})();
