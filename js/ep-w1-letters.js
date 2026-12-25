/* World 1, chapter 2 (1.2): The Letter That Hides. Canvas toy: find one letter at the start, in the middle, at the end and alone. */
(function(){
PL.word({id:'baab',w:'بَاب baab',say:'BAAB',room:'1.2',mean:'Door.',ex:'Somebody is at the baab, and it is raining dates.'});
PL.word({id:'bayt',w:'بَيْت bayt',say:'BAYT (between “bait” and “bite”)',room:'1.2',mean:'House.',ex:'This bayt has four painted doors.'});
PL.word({id:'matbakh',w:'مَطْبَخ maTbakh',say:'MAT-bakh (a dark T)',room:'1.2',mean:'Kitchen.',ex:'There is smoke in the maTbakh again.'});

NEXT.concept({id:'form-four',name:'One letter, up to four shapes',world:'w1',room:'1.2',sum:'An Arabic letter can look different at the start, in the middle and at the end of a word, and when it stands alone. It is still the same letter, and its dots stay the same.',dinner:'Do you look the same when you stretch out and when you squeeze on to a full bench?',home:'Draw ب with its long tail. Then draw the short form, a small tooth with one dot below. Ask somebody who reads Arabic to find both in a book or on a packet.'});
NEXT.concept({id:'form-right',name:'Arabic starts on the right',world:'w1',room:'1.2',sum:'Arabic is read from right to left. The first letter of a word is at its right-hand end.',dinner:'Which other languages start on the right?',home:'Put a coin or a bean on the first letter of an Arabic word on a food packet or a shop leaflet. Not on a holy book.'});

NEXT.misc({id:'form-new',c:'form-four',kid:'It is the same letter in a smaller coat. Look for its dots: they stay with it.',parent:'Children often think that a joined shape is a different letter.',talk:'Ask: how many dots does it have, and where? So which letter is it?'});
NEXT.misc({id:'form-same',c:'form-four',kid:'Alone, ب has a long tail. In the middle of a word there is no room, so it folds up.',parent:'Children may look for the full alphabet shape inside a word and not find it.',talk:'Ask: what does this letter look like when it stands alone?'});
NEXT.misc({id:'form-left',c:'form-right',kid:'That is the English way. Arabic begins at the other end, on the right.',parent:'Children who read English first may start an Arabic word at its left end.',talk:'Ask: can you point to the end where this word begins?'});
NEXT.misc({id:'form-look',c:'form-right',kid:'Guessing from the look is a trap. Start on the right and take one letter at a time.',parent:'Children may guess the whole word from its outline.',talk:'Ask: which letter comes first? And next?'});

var C='#e4572e';
/* k = the word, i = where the letter is (0 = first), f = its shape */
var LET=[
  {n:'ب',r:'b',tell:'one dot below',p:[{k:'bayt',i:0,r:'bayt',en:'house',pic:'baytPic'},{k:'khubz',i:1,r:'khubz',en:'bread',pic:'khubzPic'},{k:'maktab',i:3,r:'maktab',en:'desk',pic:'maktabPic'},{k:'baab',i:2,r:'baab',en:'door',pic:'baabPic'}],f:['be2','be3','be4','be1']},
  {n:'م',r:'m',tell:'a small loop',p:[{k:'miftaah',i:0,r:'miftaaH',en:'key',pic:'keyPic'},{k:'shams',i:1,r:'shams',en:'sun',pic:'shamsPic'},{k:'najm',i:2,r:'najm',en:'star',pic:'najmPic'},{k:'yawm',i:2,r:'yawm',en:'day',pic:'yawmPic'}],f:['me2','me3','me4','me1']},
  {n:'ت',r:'t',tell:'two dots above',p:[{k:'tamr',i:0,r:'tamr',en:'dates',pic:'tamrPic'},{k:'kitaab',i:1,r:'kitaab',en:'book',pic:'kitaabPic'},{k:'bayt',i:2,r:'bayt',en:'house',pic:'baytPic'},{k:'hoot',i:2,r:'Hoot',en:'whale',pic:'hootPic'}],f:['te2','te3','te4','te1']}
],PLACE=['start','middle','end','alone'];

NEXT.episode({
  id:'w1-letters',title:'The Letter That Hides',world:'w1',room:'1.2',age:'8+',scene:'hall',
  concepts:['form-four','form-right'],words:['baab','bayt','matbakh'],
  hook:[
    {who:'narrator',fx:'thud',say:'Day two. The heavy box stands in the hall. It has no name, no address and no picture. There is only one word on the label: مَطْبَخ.'},
    {who:'mishmish',face:'smug',say:'I can hear what is inside. It is forty small elephants. I heard it!'},
    {who:'rameen',face:'think',say:'If we could read the word, we would know where it goes. Layth, what does it say?'},
    {who:'layth',face:'smug',say:'I could tell you. Then you would know one word. If you find the letters, you will be able to read many.'},
    {who:'rameen',face:'cheer',say:'I do know one letter! ب, b. It is in my notebook. A long boat with one dot below.'},
    {who:'layth',face:'happy',say:'Very good. There is a ب on this label. Show me.'},
    {who:'rameen',face:'worry',say:'There is no boat on it anywhere. But WHY do you say there is one?'},
    {who:'nabil',face:'smug',say:'Because it is there. It is hiding, and it is not even hiding very well.'}
  ],
  predict:{q:'Layth says there is a ب on the label مَطْبَخ. Rameen cannot see the long boat. What has happened to it?',c:'form-four',truth:'fold',opts:[
    {k:'fold',label:'It is there, folded up small',icon:'<svg viewBox="0 0 100 100"><path d="M10 22 Q12 40 40 40 Q68 40 70 22" fill="none" stroke="#b9c4cf" stroke-width="8" stroke-linecap="round"/><path d="M62 58 V74 H34" fill="none" stroke="#e4572e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 84 l7 7 l-7 7 l-7 -7z" fill="#e4572e"/></svg>'},
    {k:'new',label:'It has turned into a new letter',icon:'<svg viewBox="0 0 100 100"><path d="M8 34 Q10 52 30 52 Q48 52 50 34" fill="none" stroke="#1f3a5f" stroke-width="8" stroke-linecap="round"/><path d="M56 50 H70 M64 43 L71 50 L64 57" fill="none" stroke="#8a95a0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 28 Q96 44 84 60 Q74 70 78 80" fill="none" stroke="#7d5aa6" stroke-width="8" stroke-linecap="round"/></svg>',m:'form-new'},
    {k:'gone',label:'Layth is wrong: it is not there',icon:'<svg viewBox="0 0 100 100"><path d="M12 36 Q14 62 50 62 Q86 62 88 36" fill="none" stroke="#1f3a5f" stroke-width="9" stroke-linecap="round" stroke-dasharray="3 14"/><path d="M26 16 L74 84" stroke="#e4572e" stroke-width="8" stroke-linecap="round"/></svg>',m:'form-same'}]},
  toyTip:'Pick a letter and a place. A light reads the word from the right and finds the letter. Look what it does to fit in!',
  toy:function(api){
    var S=api.state;
    S.l=0;S.p=0;S.t=9;S.on=false;S.all=false;S.told=true;S.seen={};S.done=false;
    function find(p){S.p=p;S.t=0;S.on=true;S.told=false;}
    api.stepper('Letter',1,3,1,function(v){S.l=v-1;S.on=false;S.all=false;});
    api.stepper('Place',1,4,1,function(v){S.p=v-1;S.on=false;S.all=false;});
    api.button('Find it ▶',function(){S.all=false;find(S.p);},'go big');
    api.button('All four places',function(){S.all=true;find(0);});
    api.button('Start again',function(){S.on=false;S.all=false;});
    api.onTick(function(dt){
      if(!S.on)return;S.t+=dt;
      var q=LET[S.l].p[S.p];
      if(S.t>.3*(q.i+1)&&!S.told){
        S.told=true;S.seen[S.l+'-'+S.p]=true;if(window.SFX&&SFX.ding)SFX.ding();
        api.say(S.p===3?'Here it stands alone, with its whole shape, because the letter before it does not join on.':'There it is, at the '+PLACE[S.p]+' of “'+q.r+'”. It still has '+LET[S.l].tell+'.');
        var n=0;for(var i=0;i<4;i++)if(S.seen[S.l+'-'+i])n++;
        if(!S.done&&n>=3){S.done=true;api.ran({places:n});}
      }
      if(S.all&&S.t>2.1){if(S.p<3)find(S.p+1);else S.all=false;}
    });
    api.onDraw(function(){
      AR.bg();
      var E=LET[S.l],q=E.p[S.p],i,hit=S.on&&S.told;
      /* the four shapes of the letter: start on the right */
      for(i=0;i<4;i++){
        var x=384-i*124,cur=i===S.p,got=S.seen[S.l+'-'+i];
        panel(x,8,116,92,cur?'#fff1cc':got?'#dff2e1':'#fffdf6',cur?'#c98a22':got?'#2f8f46':'#d9cfb8');
        if(got||cur)AR.w(E.f[i],x+58,42,46,{col:got?C:'#b9ad90'});else txt('?',x+58,54,28,'#b9ad90','center','800');
        txt(PLACE[i],x+58,92,17,'#7a5320','center','700');
      }
      /* the word */
      panel(12,110,496,140,'#fffdf6','#7d5aa6');
      var n=AR.has(q.k)?q.k:'bayt',cols=[],al=[],at=S.on?Math.floor(S.t/.3):-1;
      for(i=0;i<8;i++){cols[i]=hit&&i===q.i?C:'#1f3a5f';al[i]=S.on&&!hit&&i>at?.25:1;}
      var W=AR.w(n,330,180,92,{cols:cols,alpha:al,maxW:300,marks:'#8a95a0'});
      if(S.on&&!hit&&W.x[at]!=null)circ(W.x[at],238,7,'#e4572e','#fff',2);
      if(hit){ctx.save();ctx.strokeStyle=C;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(W.x[q.i]-14,240);ctx.lineTo(W.x[q.i]+14,240);ctx.stroke();ctx.restore();}
      AR.pic(q.pic,86,168,92);
      txt(q.r,86,238,20,'#5f4183','center','800');
      /* what to notice */
      panel(12,260,496,72,hit?'#dff2e1':'#f6efe0',hit?'#2f8f46':'#d9cfb8');
      AR.w(E.f[3],70,294,40,{col:hit?C:'#8a7a5a'});
      txt(hit?'“'+q.r+'” means '+q.en+'.':'Where is it hiding?',290,292,21,hit?'#1f6b32':'#8a7a5a','center','800');
      txt(E.r+': '+E.tell,290,318,18,'#46647f','center','700');
    });
  },
  reveal:[
    {who:'layth',face:'happy',say:function(E){return (E.pred==='fold'?'You said it had folded up. You found the trick! ':E.pred==='new'?'You said it had turned into a new letter. It only looks new. ':'You said I was wrong. I like that, but it really is there! ')+'One letter can have up to four shapes, and it is still the same letter.';}},
    {who:'nabil',face:'think',say:'Alone, ب has a long tail. At the start of {{bayt}}, a house, it is a short tooth. At the end it may stretch out again, as in {{baab}}, a door. Its one dot stays with it.'},
    {who:'rameen',face:'think',holds:{rameen:'labelPic'},say:'Then I look for the DOT. One dot below... there! A small tooth. Hello, ب! So: from the right. م, m. ط, a strong T. ب, b. خ, kh.'},
    {who:'layth',face:'cheer',say:'With its small marks it says {{matbakh}}. Kitchen!'},
    {who:'mishmish',face:'smug',say:'I heard it at once. I said “chicken”. That is very nearly “kitchen”.'},
    {who:'narrator',scene:'kitchen',fx:'swish',say:'They push the box into the kitchen. There is a tile on the wall, high above the smoke, and Rameen reads it by herself: مَطْبَخ.'},
    {who:'rameen',face:'wow',scene:'kitchen',say:'It is the same word! It has been on the wall all the time! May we open the box?'},
    {who:'nabil',face:'smug',scene:'kitchen',say:'It is not mine to open. It belongs to Widad. Toast?'}
  ],
  why:[
    {q:'But WHY do the letters change shape?',a:'Most Arabic letters join to the next one, as in fast handwriting. A long tail would be in the way, so it is kept for the end.'},
    {q:'How many letters are there?',a:'Twenty-eight. That sounds like a lot, but many of them share a shape, and only the dots are different.'},
    {q:'Why is ب not folded at the end of baab?',a:'Because ا comes before it. Six letters, ا د ذ ر ز و, do not join to the next one. So ب stands alone there.'},
    {q:'Is it the same alphabet as Urdu?',a:'Nearly. Urdu took most of its letters from the Arabic alphabet and added some of its own. If you read Urdu, you will meet old friends here.'}
  ],
  turn:[
    {type:'teach',c:'form-four',q:'Mishmish says: “I found a short ب with no tail. It is a baby letter with a different name!” What do you tell her?',opts:['It is the same letter, folded up to join',{t:'Yes, each shape is a letter of its own',m:'form-new'},{t:'It is a mistake, as ب needs its long tail',m:'form-same'}],a:0,why:'The shape is short because another letter joins on. The one dot below shows that it is ب.',hint:'What do the short one and the long one have in common?'},
    {c:'form-right',q:'The word بَيْت, a house, says b, ay, t. Where is the b?',opts:[{t:'At the left end of the word',m:'form-left'},{t:'You cannot know, so just guess the word',m:'form-look'},'At the right end of the word'],a:2,why:'Arabic starts on the right, so the first letter is at the right-hand end.',hint:'Which way did the light move in the toy?'},
    {type:'order',c:'form-right',q:'Read مَطْبَخ from the right. Put its letters in the order you meet them.',items:['م (m)','ط (T)','ب (b)','خ (kh)'],why:'m, T, b, kh: the four letters of maTbakh, kitchen.',hint:'Start at the right-hand end.'},
    {type:'fill',c:'form-four',q:'A letter may change its shape, but its ___ stay the same. They help you to find it.',bank:['dots',{t:'tails',m:'form-same'},'colours'],a:'dots',why:'The tail folds up. The dots stay, so look for them first.',hint:'How did Rameen find ب on the label?'},
    {c:'form-four',hard:true,q:'Which of these words has a ت in the MIDDLE, joined on both sides?',opts:[{t:'بَيْت',m:'form-look'},'كِتَاب',{t:'تَمْر',m:'form-look'}],a:1,why:'In kitaab, a book, two dots above sit second from the right. In bayt the ت is last, and in tamr, dates, it is first.',hint:'Look for two dots above. Then see if there is a letter on each side.'},
    {c:'form-four',transfer:true,q:'You learned م from a card, where it has a tail. Then a friend writes شَمْس, shams. You see a small loop in the middle, with no tail. What is it?',opts:[{t:'A letter that was not on the card',m:'form-new'},{t:'A م that was badly written',m:'form-same'},'The same م, squeezed in to join'],a:2,why:'In the middle of a word م keeps its small loop and drops its tail.',hint:'Letters fold up when there are neighbours on both sides.'}
  ],
  more:[
    {c:'form-four',q:'When does ب usually show its long tail?',opts:['When no letter joins on after it',{t:'In every place, as letters stay the same',m:'form-same'},{t:'When it turns into another letter',m:'form-new'}],a:0,why:'Alone or at the end there is room for the tail.'},
    {type:'num',c:'form-four',q:'An Arabic letter can have different shapes: alone, at the start, in the middle and at the end. Up to how many is that?',a:4,unit:'shapes',min:0,max:9,step:1,wrong:{'1':'form-same'},why:'Alone, start, middle and end: up to four shapes of one letter.'},
    {c:'form-right',q:'You open an Arabic book. On which side does a line of writing begin?',opts:[{t:'On the left, as in English',m:'form-left'},'On the right-hand side',{t:'Wherever the picture is',m:'form-look'}],a:1,why:'Arabic runs from right to left.'},
    {c:'form-right',q:'What is a good way to read a short Arabic word that is new to you?',opts:[{t:'Look at its outline and guess',m:'form-look'},{t:'Begin with the letter on the left',m:'form-left'},'Go letter by letter from the right'],a:2,why:'One letter at a time, from the right, and the word appears.'}
  ],
  recall:[
    {c:'hello-back',q:'A man brings a box and says “SabaaH al-khayr”. What is the usual answer?',opts:[{t:'shukran',m:'hello-thanks'},'SabaaH an-noor',{t:'only a nod',m:'hello-silent'}],a:1,why:'Morning of the good, morning of the light.',hint:'Good is answered with light.'},
    {c:'hello-time',q:'You say “SabaaH al-khayr” in the morning. Which word do you change in the evening?',opts:['SabaaH, to masaa',{t:'al-khayr, to an-noor',m:'hello-word'},{t:'None: it fits all day',m:'hello-any'}],a:0,why:'SabaaH is morning and masaa is evening.',hint:'Which word tells the time?'},
    {c:'hello-back',q:'Somebody helps you carry a heavy box. Which word do you need now?',opts:[{t:'an-noor',m:'hello-word'},'masaa','shukran'],a:2,why:'Shukran means thank you.',hint:'You want to thank them.'}
  ],
  gadget:{id:'shapeFinder',name:'Shape Finder',line:'Look through it, and folded letters stretch out their tails. It does not work on foxes.'},
  next:{beats:[
    {who:'rameen',face:'happy',scene:'kitchen',say:'That makes seven Arabic words. A box for the kitchen that goes CLANK. What is in it?'},
    {who:'layth',face:'think',scene:'kitchen',say:'Something she cannot do without. I have written it down as clue number one.'},
    {who:'narrator',scene:'hall',fx:'countdown',say:'On day three the telephone rings while everybody is in the garden. Mishmish gets there first. She puts one enormous ear to it, and listens very hard.'}
  ],teaser:'Coming next: Lost in the Rain?'}
});
})();
