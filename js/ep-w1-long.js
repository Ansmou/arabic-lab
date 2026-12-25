/* World 1, chapter 3 (1.3): Lost in the Rain? Canvas toy: hold one sound for one beat or two, and hear the word change. */
(function(){
PL.word({id:'matar',w:'مَطَر maTar',say:'MA-tar (short, dark T)',room:'1.3',mean:'Rain.',ex:'There is maTar on the roof. Fetch the washing!'});
PL.word({id:'mataar',w:'مَطَار maTaar',say:'ma-TAAAR (hold the second a)',room:'1.3',mean:'Airport.',ex:'Her aeroplane is standing at the maTaar.'});
PL.word({id:'jamal',w:'جَمَل jamal',say:'JA-mal',room:'1.3',mean:'Camel.',ex:'The jamal looked at me as if I had asked a silly question.'});

NEXT.concept({id:'long-hold',name:'Holding a sound makes another word',world:'w1',room:'1.3',sum:'In Arabic it matters how long you hold a vowel. A short a and a long aa can make two different words, such as rain and airport.',dinner:'Can you say “maTar” and “maTaar” so that everyone hears the difference?',home:'Clap while you speak: one clap for a short sound, two for a long one. Ask somebody who speaks Arabic to listen to your maTar and your maTaar.'});
NEXT.concept({id:'long-letter',name:'Marks for short, letters for long',world:'w1',room:'1.3',sum:'A short vowel is only a small mark above or below a letter. For a long vowel a whole letter is added after it: ا for aa, و for oo, ي for ee.',dinner:'Which is easier to miss, a small mark or a whole letter?',home:'Write maTar and maTaar in English letters. Draw one drum beat under each short a, and two under the long one.'});

NEXT.misc({id:'long-nothing',c:'long-hold',kid:'It feels like a tiny change. But maTar is wet, and maTaar is full of aeroplanes.',parent:'English speakers often do not hear the length of a vowel as important.',talk:'Ask: which of the two words has a longer a in it?'});
NEXT.misc({id:'long-loud',c:'long-hold',kid:'Long is about time, not about noise. You can whisper a long sound.',parent:'Children may say a long vowel louder and not longer.',talk:'Ask: can you say it quietly, and still make it long?'});
NEXT.misc({id:'long-mark',c:'long-letter',kid:'The small mark alone is the short sound. It needs a letter after it to become long.',parent:'Children may think that the small vowel mark makes the sound long.',talk:'Ask: is there an extra letter after the mark?'});
NEXT.misc({id:'long-extra',c:'long-letter',kid:'That extra letter has a job. It says: hold the sound before me a little longer.',parent:'Children may skip the letter that makes a vowel long.',talk:'Ask: what would the word say without that letter?'});

/* h = the letter where the sound is held */
var PAIR=[
  [{k:'matar',r:'maTar',en:'rain',pic:'rainPic',h:1,n:3},{k:'mataar',r:'maTaar',en:'airport',pic:'airportPic',h:2,n:4}],
  [{k:'jamal',r:'jamal',en:'camel',pic:'camelPic',h:1,n:3},{k:'jamaal',r:'jamaal',en:'beauty',pic:'beautyPic',h:2,n:4}],
  [{k:'hamaam',r:'Hamaam',en:'pigeons',pic:'pigeonsPic',h:1,n:4},{k:'hammaam',r:'Hammaam',en:'bathroom',pic:'bathPic',h:1,n:4}]
],C='#e4572e';

NEXT.episode({
  id:'w1-long',title:'Lost in the Rain?',world:'w1',room:'1.3',age:'8+',scene:'hall',
  concepts:['long-hold','long-letter'],words:['matar','mataar','jamal'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Day three. When the others come in from the garden, Mishmish is wearing a hat and pulling an umbrella across the floor.'},
    {who:'mishmish',face:'cheer',say:'Widad telephoned! She is in trouble! She is in the maTar. The RAIN! I heard it! We must save her!'},
    {who:'rameen',face:'think',say:'The rain? There is not one cloud in the sky.'},
    {who:'layth',face:'smug',say:'It rains here about as often as Amm Nabil makes good toast.'},
    {who:'narrator',fx:'countdown',say:'The telephone rings again. This time Rameen gets there first.'},
    {who:'widad',radio:true,face:'cheer',say:'SabaaH al-khayr! We were cut off. I am at the ma... krrk... Taaaar, to buy my ticket. It is very big, and there are people with suitcases everywhere!'},
    {who:'rameen',face:'wow',say:'SabaaH an-noor! Did you say... the rain? With suitcases?'},
    {who:'nabil',face:'smug',say:'Listen again, Rameen. Not to what she said. To how LONG she said it.'}
  ],
  predict:{q:'Mishmish heard “maTar”, rain. Widad said “maTaaar”. Does it matter that she held one sound longer?',c:'long-hold',truth:'word',opts:[
    {k:'word',label:'Yes, it can make another word',icon:'<svg viewBox="0 0 100 100"><circle cx="16" cy="30" r="9" fill="#2f7f8a"/><circle cx="84" cy="30" r="9" fill="#2f7f8a"/><rect x="34" y="21" width="32" height="18" rx="9" fill="#e4572e"/><path d="M50 50 V66 M43 60 L50 68 L57 60" fill="none" stroke="#8a95a0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 90 L50 74 L76 90Z" fill="#ffd166" stroke="#b9791a" stroke-width="3" stroke-linejoin="round"/></svg>'},
    {k:'loud',label:'It only makes the word louder',icon:'<svg viewBox="0 0 100 100"><path d="M10 40 H28 L50 20 V80 L28 60 H10Z" fill="#7d5aa6" stroke="#5f4183" stroke-width="4" stroke-linejoin="round"/><path d="M62 36 Q72 50 62 64 M74 26 Q92 50 74 74" fill="none" stroke="#e4572e" stroke-width="7" stroke-linecap="round"/></svg>',m:'long-loud'},
    {k:'same',label:'No, it is the same word',icon:'<svg viewBox="0 0 100 100"><path d="M18 38 H82 M18 62 H82" stroke="#1f3a5f" stroke-width="12" stroke-linecap="round"/></svg>',m:'long-nothing'}]},
  toyTip:'Say the word with one beat on the red sound, then with two. Listen in your head, and look what you get!',
  toy:function(api){
    var S=api.state;
    S.w=0;S.b=0;S.t=0;S.on=false;S.told=false;S.both=false;S.found={};S.done=false;S.at=-1;
    function plan(){var q=PAIR[S.w][S.b],t=0,p=[];for(var i=0;i<q.n;i++){var d=i===q.h?(S.b?1.1:.45):.32;p.push([t,t+d]);t+=d;}return {p:p,end:t};}
    function say(b){S.b=b;S.t=0;S.on=true;S.told=false;S.at=-1;}
    api.stepper('Word',1,3,1,function(v){S.w=v-1;S.on=false;S.told=false;S.both=false;});
    api.stepper('Beats',1,2,1,function(v){S.b=v-1;S.on=false;S.told=false;S.both=false;});
    api.button('Say it ▶',function(){S.both=false;say(S.b);},'go big');
    api.button('One beat, then two',function(){S.both=true;say(0);});
    api.onTick(function(dt){
      if(!S.on)return;S.t+=dt;var q=PAIR[S.w][S.b],P=plan(),i;
      for(i=0;i<q.n;i++)if(S.t>=P.p[i][0]&&S.t<P.p[i][1]&&S.at!==i){S.at=i;if(window.SFX&&SFX.pop)SFX.pop();}
      if(S.t>P.end+.15&&!S.told){
        S.told=true;S.found[S.w+'-'+S.b]=true;if(window.SFX&&SFX.ding)SFX.ding();
        api.say(S.b?(S.w===2?'“'+q.r+'”. The m was held for two beats, and now it is a bathroom!':'“'+q.r+'”. Two beats, and now it means '+q.en+'.'):'“'+q.r+'”. One short beat: it means '+q.en+'.');
        if(!S.done&&S.found[S.w+'-0']&&S.found[S.w+'-1']){S.done=true;api.ran({pair:S.w});}
      }
      if(S.both&&S.told&&S.t>P.end+1.5){if(S.b===0)say(1);else S.both=false;}
    });
    api.onDraw(function(){
      AR.bg();
      var q=PAIR[S.w][S.b],P=plan(),i,cols=[],act=S.on&&!S.told;
      for(i=0;i<6;i++)cols[i]=i===q.h?C:'#1f3a5f';
      panel(12,8,496,132,'#fffdf6','#c4573f');
      var W=AR.w(q.k,260,74,92,{cols:cols,maxW:420,marks:'#6b7f96'});
      if(act&&W.x[S.at]!=null){var held=S.at===q.h,k=held?(S.t-P.p[S.at][0])/(P.p[S.at][1]-P.p[S.at][0]):0;circ(W.x[S.at],128,held?7+5*Math.abs(Math.sin(k*Math.PI*(S.b+1))):6,held?C:'#2f7f8a','#fff',2);}
      /* the beats: one drum beat or two under the red sound */
      panel(12,150,496,58,'#fff1e4','#e0b48a');
      txt('Red sound:',28,186,19,'#7a5320','left','800');
      for(i=0;i<2;i++){var lit=i<=S.b,now=act&&S.at===q.h&&Math.min(S.b,Math.floor((S.t-P.p[q.h][0])/(P.p[q.h][1]-P.p[q.h][0])*(S.b+1)))===i;
        rr2(150+i*92,162,84,34,17);ctx.fillStyle=lit?(now?'#ffd166':C):'#eadcc8';ctx.fill();ctx.strokeStyle=lit?'#8a2f18':'#cbb996';ctx.lineWidth=2.4;ctx.stroke();txt(i?'beat 2':'beat 1',192+i*92,185,17,lit?(now?'#5a2f08':'#fff'):'#a3906e','center','800');}
      txt(S.told?'“'+q.r+'”':'',424,187,23,'#1f6b32','center','800');
      /* what each one means */
      PAIR[S.w].forEach(function(p,b){
        var x=12+b*252,f=S.found[S.w+'-'+b],cur=S.told&&S.b===b;
        panel(x,218,244,114,cur?'#dff2e1':f?'#fffdf6':'#f1ede2',cur?'#2f8f46':f?'#b9a98a':'#d9cfb8');
        if(f){AR.pic(p.pic,x+54,275,86);txt(p.r,x+168,268,22,'#17395c','center','800');txt(p.en,x+168,298,20,'#7a5320','center','700');}
        else{txt('?',x+54,290,42,'#b9ad90','center','800');txt(b?'two beats':'one beat',x+168,281,19,'#8a7a5a','center','700');}
      });
    });
  },
  reveal:[
    {who:'nabil',face:'happy',say:function(E){return (E.pred==='word'?'You said it can make another word. It certainly can! ':E.pred==='loud'?'You said it is only louder. Long is not loud: you can whisper it. ':'You said it is the same word. So did Mishmish, and she packed an umbrella! ')+'In Arabic you must listen to how long a sound is.';}},
    {who:'layth',face:'happy',say:'{{matar}} is rain. {{mataar}}, with a long aa, is AIRPORT. Suitcases! She is coming by aeroplane!'},
    {who:'nabil',face:'think',say:'Look at the writing. The short a is only a small line above the letter. For the long aa there is a whole letter after it: ا.'},
    {who:'rameen',face:'think',say:'مَطَر and مَطَار. Now I can SEE the long sound. It has its own ا.'},
    {who:'layth',face:'smug',say:'I wrote a card to my aunt once. I meant jamaal, “what beauty!” I forgot one ا. So I wrote {{jamal}}. “What a camel!”'},
    {who:'mishmish',face:'worry',say:'So nobody is wet? I had the hat on and everything.'},
    {who:'rameen',face:'happy',say:'Nobody is wet. But you heard every sound, Mishmish. You only forgot to count the beats.'}
  ],
  why:[
    {q:'But WHY do people hold some sounds longer?',a:'In English we may hold a sound to show a feeling, as in “sooo big”. In Arabic the length can make a different word, so listen for it.'},
    {q:'What are the small marks called?',a:'A line above is fatha, a short a. A line below is kasra, a short i. A small curl above is damma, a short u.'},
    {q:'Which letters make a sound long?',a:'ا gives a long aa, و gives a long oo, and ي gives a long ee.'},
    {q:'Can I hold other letters as well?',a:'Yes! A tiny sign called shadda, ـّ, tells you to hold a letter. With it, pigeons turn into a bathroom.'}
  ],
  turn:[
    {type:'teach',c:'long-hold',q:'Mishmish says: “MaTar, maTaar, it is all one word. Only a slow person says it longer!” What do you tell her?',opts:[{t:'Yes, the length of a sound is not important',m:'long-nothing'},{t:'No, the long one has to be shouted',m:'long-loud'},'No, the long one is a different word: airport'],a:2,why:'Short: rain. Long: airport. Holding the sound makes another word.',hint:'Where are the suitcases: in the rain, or at the airport?'},
    {c:'long-letter',q:'Which one says maTaar, airport?',opts:['مَطَار',{t:'مَطَر',m:'long-mark'},{t:'مَطْبَخ',m:'form-look'}],a:0,why:'The long aa has its own letter, ا, after the ط.',hint:'Look for the extra ا.'},
    {type:'fill',c:'long-letter',q:'A small line above a letter is a short a. To make it a long aa, you add the letter ___ after it.',bank:['ا',{t:'ب',m:'long-extra'},{t:'no letter',m:'long-mark'}],a:'ا',why:'ا after the mark tells you to hold the sound: aa.',hint:'Compare the words for rain and airport.'},
    {type:'num',c:'long-hold',q:'You give a short sound one beat and a long sound two. The word jamaal has a short a and then a long aa. How many beats is that for both together?',a:3,unit:'beats',min:0,max:8,step:1,wrong:{'2':'long-nothing'},why:'One beat for the short a and two for the long aa make three.',hint:'ja: one beat. maa: two beats.'},
    {c:'long-hold',hard:true,q:'You want to write “What beauty!” on a card, but you leave out the ا of jamaal. What does your card say?',opts:[{t:'The same: people understand',m:'long-nothing'},'It says: what a camel!',{t:'The same, but more quietly',m:'long-loud'}],a:1,why:'Jamaal with a long aa is beauty. Jamal with a short a is a camel.',hint:'Think of Layth’s aunt.'},
    {c:'long-hold',transfer:true,q:'A friend learns the word “noor”, light. She says it with a quick, short sound. What is the best tip for her?',opts:['Hold the oo for two beats',{t:'Say the oo much louder',m:'long-loud'},{t:'Leave it: length is a detail',m:'long-nothing'}],a:0,why:'Noor has a long oo, so it needs two beats. Loudness does not make it long.',hint:'Is long about time, or about noise?'}
  ],
  more:[
    {c:'long-hold',q:'Why should you not hold a short Arabic vowel for too long?',opts:[{t:'It would sound far too loud',m:'long-loud'},'It may turn into another word',{t:'You may: length changes nothing',m:'long-nothing'}],a:1,why:'A short a makes maTar, rain. A long aa makes maTaar, airport.'},
    {c:'long-hold',q:'A traveller asks a driver to take her to the maTar, but she means the airport. What did she get wrong?',opts:['She made a long sound short',{t:'She did not speak loudly enough',m:'long-loud'},{t:'Nothing: both words fit',m:'long-nothing'}],a:0,why:'Airport is maTaar, with a long aa. She asked for the rain.'},
    {type:'fill',c:'long-letter',q:'The letter ي after a kasra makes a long “ee”. The letter و after a damma makes a long “___”.',bank:[{t:'i',m:'long-mark'},'oo','aa'],a:'oo',why:'و makes a long oo, as in noor, light.'},
    {c:'long-letter',q:'You see a small line above a letter, and no ا, و or ي after it. How do you say that mark?',opts:[{t:'As a long aa, because of the line',m:'long-mark'},{t:'Not at all: marks are decoration',m:'long-extra'},'As a short a, one quick beat'],a:2,why:'The mark alone is short. It needs a letter after it to become long.'}
  ],
  recall:[
    {c:'form-four',q:'At the start of بَيْت there is only a small tooth with one dot below. Which letter is it?',opts:[{t:'A letter that has no name yet',m:'form-new'},'ب, the same as in بَاب',{t:'Not ب, as ب has a long tail',m:'form-same'}],a:1,why:'One dot below gives it away: it is ب, folded up.',hint:'Look at the dot, not at the tail.'},
    {c:'hello-time',q:'A friend telephones in the evening, and she speaks first. Which greeting will you hear?',opts:['masaa al-khayr',{t:'SabaaH al-khayr',m:'hello-any'},{t:'SabaaH an-noor',m:'hello-word'}],a:0,why:'Masaa is the evening greeting, and she speaks first.',hint:'Is it morning or evening?'},
    {c:'form-right',q:'Where does your finger start when you read مَطْبَخ?',opts:[{t:'On the left',m:'form-left'},{t:'In the middle',m:'form-look'},'On the right'],a:2,why:'Arabic words begin at the right-hand end.',hint:'Think of the light in the toy with the hiding letters.'}
  ],
  gadget:{id:'beatDrum',name:'Two-Beat Drum',line:'One tap for a short sound, two for a long one. Please do not play it before breakfast.'},
  next:{beats:[
    {who:'layth',face:'think',say:'An aeroplane. So she comes from far away. Clue number two.'},
    {who:'rameen',face:'think',say:'And she knows Amm Nabil, but he will not say how. Amm Nabil, is she a queen? A pilot? A spy?'},
    {who:'nabil',face:'smug',say:'She is somebody who is on time. Unlike my toast.'},
    {who:'narrator',scene:'kitchen',fx:'swish',say:'On day four Mishmish answers the telephone again. An hour later she calls everybody into the kitchen. “It is ready,” she says proudly. “Just as she asked!”'}
  ],teaser:'Coming next: A Plate of Mud, Please'}
});
})();
