/* World 1, chapter 5 (1.5): The L That Goes to Sleep. Canvas toy: say six words with al- and watch the lamp over the L. */
(function(){
PL.word({id:'al',w:'ال al-',say:'AL (the L may go to sleep)',room:'1.5',mean:'The. It is written on to the front of the word.',ex:'Al- and bayt make al-bayt: the house.'});
PL.word({id:'shams',w:'شَمْس shams',say:'SHAMS (ends in a hissing s, not a z)',room:'1.5',mean:'Sun. “The sun” is ash-shams.',ex:'The shams wakes Rameen before the toast does.'});
PL.word({id:'qamar',w:'قَمَر qamar',say:'QA-mar (q far back in the throat)',room:'1.5',mean:'Moon. “The moon” is al-qamar.',ex:'There is a round qamar over the palm trees.'});

NEXT.concept({id:'the-front',name:'One small word for “the”',world:'w1',room:'1.5',sum:'Arabic says “the” with ال, al-. It is joined to the front of the word, on the right-hand side.',dinner:'If bayt is a house, how do you say “the house”?',home:'Write al- on a paper strip and three words on cards: bayt, qamar, maTbakh. Push al- against the front of each one and read it out.'});
NEXT.concept({id:'the-sun',name:'Sun letters send the L to sleep',world:'w1',room:'1.5',sum:'Before 14 letters, the sun letters, the L of al- is written but not said, and the next sound is doubled: ash-shams. Before the other 14, the moon letters, it is said: al-qamar.',dinner:'Is the L awake or asleep in “ash-shams”?',home:'Say al-qamar, ash-shams, al-bayt, an-najma. Close your eyes like a sleeper each time the L is silent.'});

NEXT.misc({id:'the-apart',c:'the-front',kid:'In English “the” stands alone. In Arabic it holds on tight to the front of its word.',parent:'Children may write or expect al- as a separate word.',talk:'Ask: is there a space after al-?'});
NEXT.misc({id:'the-end',c:'the-front',kid:'It goes at the front. And in Arabic the front is on the right!',parent:'Children may look for al- at the left, which is the end of an Arabic word.',talk:'Ask: which side does an Arabic word start on?'});
NEXT.misc({id:'the-say',c:'the-sun',kid:'You can see the L, but before a sun letter it is asleep. Sh, do not wake it!',parent:'Children may pronounce the L in every word, as in “al-shams”.',talk:'Ask: which letter comes straight after the L?'});
NEXT.misc({id:'the-gone',c:'the-sun',kid:'Silent is not gone. The ل stays in the writing. Only your mouth jumps over it.',parent:'Children may think that a silent L is also left out in writing.',talk:'Ask: can you still see the L in the word?'});

/* sun: the L sleeps */
var W6=[
  {k:'theShams',sun:1,b:'shams',r:'ash-shams',en:'the sun',pic:'shamsPic',d:'sh'},{k:'theQamar',sun:0,b:'qamar',r:'al-qamar',en:'the moon',pic:'qamarPic'},
  {k:'theShaay',sun:1,b:'shaay',r:'ash-shaay',en:'the tea',pic:'shaayPic',d:'sh'},{k:'theBayt',sun:0,b:'bayt',r:'al-bayt',en:'the house',pic:'baytPic'},
  {k:'theNajma',sun:1,b:'najma',r:'an-najma',en:'the star',pic:'najmPic',d:'n'},{k:'theMatbakh',sun:0,b:'maTbakh',r:'al-maTbakh',en:'the kitchen',pic:'kitchenPic'}
];

NEXT.episode({
  id:'w1-the',title:'The L That Goes to Sleep',world:'w1',room:'1.5',age:'10+',scene:'doors',
  concepts:['the-front','the-sun'],words:['al','shams','qamar'],
  hook:[
    {who:'narrator',fx:'countdown',say:'Day five. The telephone rings. Amm Nabil nods, and Rameen answers it, with her notebook in her other hand.'},
    {who:'widad',radio:true,face:'happy',say:'SabaaH al-khayr! I would like my old... krrk... the room called ash-shams, please. Ash-shams! Shukran!'},
    {who:'rameen',face:'cheer',say:'Ash-shams. I wrote it down just as it sounded. Now we only have to find the door that begins with “ash”.'},
    {who:'narrator',say:'There are four doors in the corridor. Each one has a picture, and a tile with its name.'},
    {who:'rameen',face:'worry',say:'This one begins with ا and ل. So does this one. And this one. ALL FOUR begin with ا ل, “al”! There is no “ash” anywhere.'},
    {who:'mishmish',face:'smug',say:'I heard it! She wants ash. We have plenty of that. Look in the toaster.'},
    {who:'layth',face:'smug',say:'The door is right in front of you, Rameen.'},
    {who:'rameen',face:'think',say:'But WHY would anybody write an L, and then not say it?'}
  ],
  predict:{q:'One of the four tiles says الشَّمْس. People say “ash-shams”. What has happened to the L of ال?',c:'the-sun',truth:'sleep',opts:[
    {k:'sleep',label:'It is written, but not said',icon:ART.prop('sleepyL')},
    {k:'gone',label:'It is not in the writing',icon:'<svg viewBox="0 0 100 100"><path d="M66 14 V62 Q66 80 48 80 Q32 80 32 62" fill="none" stroke="#b9c4cf" stroke-width="10" stroke-linecap="round" stroke-dasharray="3 14"/><path d="M20 20 L80 84" stroke="#e4572e" stroke-width="8" stroke-linecap="round"/></svg>',m:'the-gone'},
    {k:'say',label:'You must say it: “al-shams”',icon:'<svg viewBox="0 0 100 100"><path d="M66 14 V62 Q66 80 48 80 Q32 80 32 62" fill="none" stroke="#2f7f8a" stroke-width="11" stroke-linecap="round"/><path d="M82 30 Q92 44 82 58 M14 30 Q4 44 14 58" fill="none" stroke="#e8a02a" stroke-width="6" stroke-linecap="round"/></svg>',m:'the-say'}]},
  toyTip:'Put al- in front of a word and say it. The lamp over the L shows if it is awake. Try six words, and find the sleepy ones.',
  toy:function(api){
    var S=api.state;
    S.i=0;S.t=9;S.on=false;S.told=false;S.found={};S.sun=0;S.moon=0;S.done=false;
    api.stepper('Word',1,6,1,function(v){S.i=v-1;S.on=false;S.told=false;});
    api.button('Say it with al- ▶',function(){S.on=true;S.t=0;S.told=false;if(window.SFX&&SFX.pop)SFX.pop();},'go big');
    api.button('Start again',function(){S.on=false;S.told=false;});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.on&&S.t>1.3&&!S.told){
        S.told=true;var q=W6[S.i];
        if(!S.found[S.i]){S.found[S.i]=true;if(q.sun)S.sun++;else S.moon++;}
        if(window.SFX&&SFX.ding)SFX.ding();
        api.say(q.sun?'“'+q.r+'”, '+q.en+'. The L is asleep, and the “'+q.d+'” is said double.':'“'+q.r+'”, '+q.en+'. The L is wide awake. You can hear it.');
        if(!S.done&&S.sun&&S.moon){S.done=true;api.ran({sun:S.sun,moon:S.moon});}
      }
    });
    api.onDraw(function(){
      AR.bg();
      var q=W6[S.i],k=S.on?clamp(S.t/.55,0,1):0,sleep=S.on&&S.t>.7&&q.sun,wake=S.on&&S.t>.7&&!q.sun,i,cols=[],al=[];
      panel(12,8,496,176,sleep?'#e7eaf8':'#fffdf6','#2b3a6b');
      for(i=0;i<9;i++){cols[i]=i===1?(sleep?'#8a97bd':'#e4572e'):i===0?'#e4572e':q.sun&&i===2&&S.told?'#b36b00':'#1f3a5f';al[i]=i<2?k:1;}
      var W=AR.w(q.k,300,116,88,{cols:cols,alpha:al,maxW:330,marks:'#6b7f96'});
      /* the lamp over the L */
      if(S.on&&W.x[1]!=null){
        var lx=W.x[1],ly=34;
        if(wake){ctx.save();ctx.globalAlpha=.6;var g=ctx.createRadialGradient(lx,ly,3,lx,ly,34);g.addColorStop(0,'#ffe27a');g.addColorStop(1,'rgba(255,226,122,0)');ctx.fillStyle=g;ctx.fillRect(lx-36,ly-26,72,62);ctx.restore();}
        circ(lx,ly,11,wake?'#ffd23f':sleep?'#5b6690':'#eadcc8',wake?'#b9791a':'#3b4470',2.6);
        if(sleep)txt('z z z',lx+18,ly+6,20,'#4a5a8f','left','800');
        line2(lx,ly+12,lx,Math.min(W.top-4,ly+24),'#8a95a0',2);
      }
      AR.pic(q.pic,66,86,92);
      txt(S.on?'':q.b,66,158,20,'#5f4183','center','800');
      /* how it is said */
      panel(12,194,496,50,S.told?'#dff2e1':'#f6efe0',S.told?'#2f8f46':'#d9cfb8');
      if(S.told){txt(q.r,30,228,27,'#1f6b32','left','800');txt(q.en,490,227,20,'#46647f','right','700');}
      else txt(S.on?'...':'How do you say it with “the”?',260,226,20,'#8a7a5a','center','800');
      /* two lists */
      [['shamsPic','L asleep',1,'#fff4d6','#d9a441'],['qamarPic','L awake',0,'#e7ecfa','#6f82b8']].forEach(function(c,b){
        var x=12+b*252,n=0;panel(x,254,244,78,c[3],c[4]);AR.pic(c[0],x+30,283,42);txt(c[1],x+58,280,18,'#17395c','left','800');
        W6.forEach(function(w,j){if(!!w.sun!==!!c[2])return;var f=S.found[j];txt(f?w.b:'?',x+44+n*78,318,17,f?'#5f4183':'#a3906e','center','700');n++;});
      });
    });
  },
  reveal:[
    {who:'nabil',face:'happy',say:function(E){return (E.pred==='sleep'?'You said it is written but not said. Just so! ':E.pred==='gone'?'You said it is not in the writing. Look again: there it stands, fast asleep. ':'You said it must be said. With some words it is, but not with this one. ')+'That little L goes to sleep in front of certain letters.';}},
    {who:'nabil',face:'think',say:'{{al}} means “the”, and it holds on to the front of the word. The moon is al-qamar: you hear the L. The sun is ash-shams: the L sleeps, and the sh is said double.'},
    {who:'layth',face:'happy',say:'Fourteen letters send the L to sleep. They are called sun letters, after {{shams}}. The other fourteen are moon letters, after {{qamar}}.'},
    {who:'rameen',face:'cheer',say:'Then this is it! الشَّمْس. The door with the sun on it. Ash-shams, the sun room!'},
    {who:'narrator',scene:'sunRoom',fx:'swish',say:'The door has been shut for a long time. Behind it there is a wide window, and a room full of morning light.'},
    {who:'rameen',face:'wow',scene:'sunRoom',say:'Look at the old door frame! Somebody has drawn lines on it, one above the other. Next to one row there is a ن, and next to the other a و.'},
    {who:'layth',face:'think',scene:'sunRoom',say:'Those are height marks. Two children grew up in this room.'},
    {who:'nabil',face:'happy',scene:'sunRoom',say:'So they did. And one of them always stood on tiptoe. Shall we let some air in?'}
  ],
  why:[
    {q:'But WHY do some letters send the L to sleep?',a:'Your tongue makes an L right behind your teeth. The sun letters are made close to that place, so the tongue slides straight to them.'},
    {q:'How can I tell from the writing?',a:'If the marks are there, look for a shadda, ـّ, on the letter after the L. It means: say me double, and let the L sleep.'},
    {q:'Has it anything to do with the real sun?',a:'No. The words for sun and moon are just good examples, so people named the two groups after them.'},
    {q:'What if I say “al-shams”?',a:'People will understand you. But “ash-shams” is the usual way, and it is easier to say fast. Try it three times!'}
  ],
  turn:[
    {type:'teach',c:'the-sun',q:'Mishmish says: “I heard no L in ash-shams. So whoever painted an L on the tile made a mistake!” What do you tell her?',opts:[{t:'Yes, a silent letter should be left out',m:'the-gone'},{t:'No, you really ought to say “al-shams” here',m:'the-say'},'No, the L is written there, but it sleeps'],a:2,why:'Before a sun letter the ل of ال stays in the writing, but it is not said.',hint:'What did the lamp do?'},
    {c:'the-front',q:'Bayt is a house. How do you build “the house” in Arabic?',opts:['al-bayt, joined at the front',{t:'bayt-al, joined at the end',m:'the-end'},{t:'al and bayt, with a gap between',m:'the-apart'}],a:0,why:'Al- is joined to the front of the word, with no gap.',hint:'Where does al- hold on?'},
    {type:'fill',c:'the-sun',q:'In Arabic, tea is shaay. When you say “the tea” aloud, it sounds like ___-shaay.',bank:[{t:'al',m:'the-say'},'ash','an'],a:'ash',why:'Sh is a sun letter. The L sleeps, and the sh is said double: ash-shaay.',hint:'It works just like “the sun”.'},
    {type:'num',c:'the-sun',q:'Arabic has 28 letters. 14 of them are sun letters. How many are moon letters?',a:14,unit:'letters',min:0,max:28,step:1,wrong:{'28':'the-say'},why:'28 take away 14 leaves 14. Half of the letters let the L sleep, and half keep it awake.',hint:'28 take away 14.'},
    {c:'the-sun',hard:true,q:'You see النَّجْمَة, the star, on a sign. There is a shadda, ـّ, on the letter after the L. What does it tell you?',opts:[{t:'Say the L very clearly here',m:'the-say'},'The L sleeps: say an-najma',{t:'The L was painted by mistake',m:'the-gone'}],a:1,why:'The shadda says: double this n, and let the L sleep. An-najma, the star.',hint:'What happened to the sh in ash-shams?'},
    {c:'the-front',transfer:true,q:'You make a label for a jar of dates. The Arabic word is tamr, تَمْر. You want it to say “the dates”. Where do you write ال?',opts:[{t:'At the left end, after the word',m:'the-end'},{t:'On its own line above the word',m:'the-apart'},'At the right end, joined to the word'],a:2,why:'The front of an Arabic word is on the right, so ال goes there and holds on.',hint:'Which side does an Arabic word start on?'}
  ],
  more:[
    {c:'the-front',q:'Al-bayt means “the house”. What is al-?',opts:[{t:'A word for “the” that stands apart',m:'the-apart'},'A word for “the”, joined to the front',{t:'A word for “the”, joined to the end',m:'the-end'}],a:1,why:'Al- is the Arabic “the”, and it holds on to the front of its word.'},
    {type:'fill',c:'the-front',q:'BaHr is sea. “The sea” is ___, and you can hear the L.',bank:['al-baHr',{t:'baHr-al',m:'the-end'},{t:'al, baHr',m:'the-apart'}],a:'al-baHr',why:'Al- goes at the front. B is a moon letter, so you hear the L.'},
    {c:'the-sun',q:'Noor is light, and n is a sun letter. How do you say “the light” in Arabic?',opts:[{t:'al-noor, with an L you can hear',m:'the-say'},{t:'noor, as the L is not written',m:'the-gone'},'an-noor, with the n said double'],a:2,why:'Before a sun letter the L is written but not said, and the next sound is doubled: an-noor.'},
    {c:'the-sun',q:'You write “the sun” in Arabic. You do not hear an L when people say it. Do you write one?',opts:['Yes, it is written although it is silent',{t:'No, you only write what you can hear',m:'the-gone'},{t:'Yes, and you must say it loudly as well',m:'the-say'}],a:0,why:'The ل of ال stays in the writing. Before a sun letter it is not said.'}
  ],
  recall:[
    {c:'twin-tongue',q:'You want the dark T of طِين, mud, and not the light t of figs. What do you do?',opts:[{t:'Shout the first letter',m:'twin-loud'},'Lift the back of the tongue',{t:'Hold the word for longer',m:'twin-long'}],a:1,why:'The back of the tongue goes up, and the sound gets dark.',hint:'Think of the drawing of the mouth.'},
    {c:'long-hold',q:'Jamaal is beauty, and jamal is a camel. A boy wants to say “beauty”, but people hear “camel”. What went wrong?',opts:['He made a long aa too short',{t:'He did not speak loudly enough',m:'long-loud'},{t:'Nothing, as it is one word',m:'long-nothing'}],a:0,why:'Jamaal needs two beats on its long aa. With one short beat it is jamal, a camel.',hint:'In which word do you hold a sound for longer?'},
    {c:'twin-word',q:'A postcard says: “See you in the سَيْف!” The writer meant summer. What has she written?',opts:[{t:'Summer, in another spelling',m:'twin-same'},{t:'Summer, or close enough',m:'twin-near'},'A sword, with the light s'],a:2,why:'Summer begins with the heavy ص. With the light س the word is a sword.',hint:'Which of the twins is on the postcard?'}
  ],
  gadget:{id:'sleepyL',name:'Sleepy L',line:'It snores in front of a sun letter and wakes up in front of a moon letter. Please whisper near it.'},
  next:{beats:[
    {who:'layth',face:'think',scene:'sunRoom',say:'She called it “my old room”. I heard that, in between the crackles.'},
    {who:'mishmish',face:'smug',scene:'sunRoom',say:'I heard “my old broom”. But I am learning.'},
    {who:'rameen',face:'think',scene:'sunRoom',say:'Tomorrow is day six. She will be here in the evening, and we still do not know who she is!'},
    {who:'narrator',scene:'kitchen',fx:'whoosh',say:'And on day six there is a new problem. Amm Nabil has made a dinner of welcome. The soup is black. Nobody knew that soup could burn.'}
  ],teaser:'Coming next: Three Letters, One Family'}
});
})();
