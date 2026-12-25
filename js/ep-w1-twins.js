/* World 1, chapter 4 (1.4): A Plate of Mud, Please. Canvas toy: a drawing of a mouth. Lift the back of the tongue and hear the word change. */
(function(){
PL.word({id:'teen',w:'تِين teen',say:'TEEN (light t)',room:'1.4',mean:'Figs.',ex:'The best teen grow on the tree behind the kitchen.'});
PL.word({id:'mud',w:'طِين Teen',say:'TEEN (dark, heavy T)',room:'1.4',mean:'Mud, clay.',ex:'After the rain there was Teen on my shoes.'});
PL.word({id:'sayf',w:'صَيْف Sayf',say:'SAYF (dark, heavy S)',room:'1.4',mean:'Summer.',ex:'In Sayf we sleep on the roof.'});

NEXT.concept({id:'twin-tongue',name:'Light and heavy twins',world:'w1',room:'1.4',sum:'Some Arabic sounds come in pairs: a light one, such as t or s, and a heavy one, T or S. For the heavy one the back of the tongue goes up, and the sound gets darker.',dinner:'Say “see” and then “saw”. In which one does your mouth feel deeper?',home:'Look in a mirror and say a light “tee”. Then make your mouth hollow, as if you had a plum in it, and say it again. Ask somebody who speaks Arabic to show you a real ط.'});
NEXT.concept({id:'twin-word',name:'The wrong twin makes another word',world:'w1',room:'1.4',sum:'Light teen is figs, and heavy Teen is mud. Light sayf is a sword, and heavy Sayf is summer.',dinner:'What would you get if you ordered Teen in a restaurant?',home:'Draw a plate of figs and a plate of mud. One person says teen or Teen, and the other points. A grown-up who knows Arabic can be the judge.'});

NEXT.misc({id:'twin-loud',c:'twin-tongue',kid:'You can whisper a heavy sound. It is dark, not loud: the back of the tongue does the work.',parent:'Children may shout a heavy consonant and not change the shape of the mouth.',talk:'Ask: can you say it very quietly, and still make it dark?'});
NEXT.misc({id:'twin-long',c:'twin-tongue',kid:'Holding a sound is another trick. Heavy is not about time. It is about where your tongue is.',parent:'After the chapter on long vowels, children may think that heavy means longer.',talk:'Ask: what does your tongue do at the back?'});
NEXT.misc({id:'twin-same',c:'twin-word',kid:'They sound alike to a new ear, but Arabic writes them with two different letters.',parent:'English has one t and one s, so children hear the two Arabic sounds as one.',talk:'Ask: do the two words begin with the same letter?'});
NEXT.misc({id:'twin-near',c:'twin-word',kid:'Close is not close enough here: teen is figs, but Teen is mud.',parent:'Children may think that a small slip in a sound does not matter.',talk:'Ask: what would the waiter bring you?'});

/* [light, heavy] */
var TW=[
  {l:'t and T',a:[{k:'teen',c:'ta',r:'teen',en:'figs',pic:'figsPic'},{k:'mud',c:'taa',r:'Teen',en:'mud',pic:'mudPic'}]},
  {l:'s and S',a:[{k:'sword',c:'sin',r:'sayf',en:'sword',pic:'swordPic'},{k:'summer',c:'sad',r:'Sayf',en:'summer',pic:'summerPic'}]}
];

NEXT.episode({
  id:'w1-twins',title:'A Plate of Mud, Please',world:'w1',room:'1.4',age:'8+',scene:'kitchen',
  concepts:['twin-tongue','twin-word'],words:['teen','mud','sayf'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Day four. In the middle of the kitchen table there is a plate. On the plate there is a large, wet, shining heap of mud.'},
    {who:'mishmish',face:'smug',say:'For Widad! She telephoned. She said: “Please have some Teen on the table for me.” Mud! I dug it myself. I heard it!'},
    {who:'rameen',face:'wow',say:'She asked for MUD?'},
    {who:'mishmish',face:'cheer',say:'And she said she will stay until the sayf. The sword! So now I only have to find a sword.'},
    {who:'layth',face:'think',say:'A lady who eats mud and waits for a sword. Clue number three is very strange.'},
    {who:'nabil',face:'cheer',say:'Ha! Oh, Mishmish. The mud can go back into the garden. And there will be no swords.'},
    {who:'rameen',face:'think',say:'But WHY? Did she say it wrong?'},
    {who:'nabil',face:'smug',say:'She said it beautifully. Mishmish heard the wrong twin.'}
  ],
  predict:{q:'Some Arabic sounds have a twin. What do you have to change in your mouth to get from the light one to the heavy one?',c:'twin-tongue',truth:'tongue',opts:[
    {k:'tongue',label:'Lift the back of the tongue',icon:ART.prop('mouthMap')},
    {k:'loud',label:'Say it louder',icon:'<svg viewBox="0 0 100 100"><path d="M10 40 H28 L50 20 V80 L28 60 H10Z" fill="#7d5aa6" stroke="#5f4183" stroke-width="4" stroke-linejoin="round"/><path d="M62 36 Q72 50 62 64 M74 26 Q92 50 74 74" fill="none" stroke="#e4572e" stroke-width="7" stroke-linecap="round"/></svg>',m:'twin-loud'},
    {k:'long',label:'Hold it for longer',icon:ART.prop('beatDrum'),m:'twin-long'}]},
  toyTip:'This is a mouth from the side. Lift the back of the tongue, or leave it flat, and say the word. What lands on the plate?',
  toy:function(api){
    var S=api.state;
    S.w=0;S.h=0;S.y=0;S.t=9;S.said=false;S.found={};S.n=0;S.lo=false;S.hi=false;S.done=false;
    api.stepper('Twins',1,2,1,function(v){S.w=v-1;S.said=false;});
    api.stepper('Back of the tongue',1,2,1,function(v){S.h=v-1;S.said=false;});
    api.button('Say the word ▶',function(){
      var q=TW[S.w].a[S.h],k=S.w+'-'+S.h;S.said=true;S.t=0;
      if(!S.found[k]){S.found[k]=true;S.n++;}
      if(S.h)S.hi=true;else S.lo=true;
      if(window.SFX&&SFX.pop)SFX.pop();
      api.say(S.h?'Tongue up at the back: a dark, heavy “'+q.r+'”. That is '+q.en+(q.en==='mud'?'. Please do not eat it.':'!'):'Tongue flat: a light “'+q.r+'”. That is '+(q.en==='sword'?'a sword. It stays on the wall.':q.en+'!'));
      if(!S.done&&S.lo&&S.hi){S.done=true;api.ran({words:S.n});}
    },'go big');
    api.button('Start again',function(){S.said=false;});
    api.onTick(function(dt){S.t+=dt;S.y+=(S.h-S.y)*Math.min(1,dt*7);});
    api.onDraw(function(){
      AR.bg();
      var q=TW[S.w].a[S.h],h=S.y,c=ctx;
      /* a mouth from the side: lips and teeth on the left, throat on the right */
      panel(12,8,266,240,'#fdf6ea','#c4573f');
      c.save();c.lineJoin='round';c.lineCap='round';
      c.beginPath();c.moveTo(40,108);c.quadraticCurveTo(42,52,120,46);c.quadraticCurveTo(232,40,246,120);c.lineTo(250,226);c.lineTo(120,226);c.quadraticCurveTo(60,222,46,176);c.closePath();c.fillStyle='#e0ab80';c.fill();c.strokeStyle='#a56b42';c.lineWidth=3;c.stroke();
      c.beginPath();c.moveTo(58,122);c.quadraticCurveTo(96,84,150,88);c.quadraticCurveTo(206,92,216,132);c.lineTo(226,224);c.lineTo(180,224);c.quadraticCurveTo(110,206,62,166);c.closePath();c.fillStyle='#7a2f33';c.fill();
      /* the tongue: h lifts its back towards the roof of the mouth */
      c.beginPath();c.moveTo(68,142);c.quadraticCurveTo(84,128,104,140);c.bezierCurveTo(130,150-h*4,146,152-h*52,176,150-h*46);c.quadraticCurveTo(204,152-h*24,206,224);c.lineTo(182,222);c.quadraticCurveTo(110,204,68,158);c.closePath();c.fillStyle='#f08f96';c.fill();c.strokeStyle='#b8505a';c.lineWidth=3;c.stroke();
      c.fillStyle='#fffdf6';c.strokeStyle='#b9a98a';c.lineWidth=2;rr2(58,112,11,20,3);c.fill();c.stroke();rr2(60,158,11,18,3);c.fill();c.stroke();
      c.fillStyle='#d1495b';c.beginPath();c.ellipse(46,118,10,13,-.2,0,7);c.fill();c.beginPath();c.ellipse(50,176,10,13,.2,0,7);c.fill();
      c.restore();
      if(h>.5)arrow(176,142,176,112,'#1f3a5f',5);
      if(S.said&&S.t<1.2){c.save();c.globalAlpha=1-S.t/1.2;c.strokeStyle='#2f7f8a';c.lineWidth=4;for(var i=0;i<3;i++){c.beginPath();c.arc(46,146,8+i*5+S.t*6,2.6,3.7);c.stroke();}c.restore();}
      txt(S.h?'back of the tongue: up':'back of the tongue: flat',145,36,18,'#7a2f20','center','800');
      /* the word */
      panel(290,8,218,116,'#fffdf6',S.h?'#5f4183':'#2f7f8a');
      AR.w(q.k,399,52,62,{cols:[S.h?'#7d3fa6':'#1f8a83','#1f3a5f','#1f3a5f','#1f3a5f'],marks:'#6b7f96',maxW:196});
      txt(q.r,399,113,22,S.h?'#5f4183':'#1f6f68','center','800');
      /* the plate */
      panel(290,132,218,116,S.said?'#dff2e1':'#f1ede2',S.said?'#2f8f46':'#d9cfb8');
      if(S.said){AR.pic(q.pic,350,188,96);txt(q.en,452,196,q.en.length>5?19:24,'#1f6b32','center','800');}
      else txt('What do you get?',399,196,19,'#8a7a5a','center','800');
      /* all four */
      panel(12,258,496,74,'#fff6dc','#e0b86a');
      var k=0;TW.forEach(function(T,a){T.a.forEach(function(p,b){
        var x=64+k*122,f=S.found[a+'-'+b];k++;
        if(f){AR.pic(p.pic,x-32,294,46);txt(p.r,x+26,289,19,'#17395c','center','800');txt(p.en,x+26,312,17,'#7a5320','center','700');}
        else txt('?',x,304,26,'#b9ad90','center','800');
      });});
    });
  },
  reveal:[
    {who:'nabil',face:'happy',say:function(E){return (E.pred==='tongue'?'You said the back of the tongue, and that is the secret! ':E.pred==='loud'?'You said louder. But I can whisper both of them, and the mud is still mud. ':'You said longer. That was yesterday’s trick. ')+'For the heavy twin, the back of the tongue goes up, and the sound gets dark.';}},
    {who:'nabil',face:'think',say:'Light: تِين, {{teen|teen}}, figs. Heavy: طِين, {{mud|Teen}}, mud. In writing you can see which is which, because ت and ط are two different letters.'},
    {who:'layth',face:'cheer',say:'And سَيْف, sayf with a light s, is a sword. But صَيْف, {{sayf|Sayf}} with a heavy S, is SUMMER. She is going to stay until summer!'},
    {who:'rameen',face:'wow',say:'So THAT is what the capital letters are for. A capital T or S is the heavy twin. MaTbakh and maTaar have one as well!'},
    {who:'mishmish',face:'worry',say:'So she wants figs. And I have washed my hands for nothing.'},
    {who:'narrator',scene:'hall',fx:'countdown',say:'The telephone rings. Rameen says SabaaH an-noor without even thinking.'},
    {who:'widad',radio:true,scene:'hall',face:'happy',say:'Figs from the tree behind the kitchen, please! I have missed them for twenty years. And I will st... krrrk... summer!'},
    {who:'rameen',face:'think',scene:'hall',say:'Twenty years? How does she know that there is a fig tree behind the kitchen?'}
  ],
  why:[
    {q:'But WHY did the two words sound the same to me?',a:'If your ear is used to English, it knows only one t. (In Urdu, too, ت and ط sound alike.) Give it time. Little by little you will hear the difference.'},
    {q:'How many heavy twins are there?',a:'Four pairs: ت and ط, س and ص, د and ض, ذ and ظ. Today we met the first two.'},
    {q:'How can I learn a sound from a drawing?',a:'A drawing shows you what the tongue does. For the sound itself you need a person. Ask somebody who speaks Arabic, and copy them like a parrot.'},
    {q:'What if I say the wrong one?',a:'People will usually understand, and they may laugh in a friendly way. Then you say it again. Many beginners have ordered mud.'}
  ],
  turn:[
    {type:'teach',c:'twin-word',q:'Mishmish says: “Teen or teen, it is close enough. Widad will not notice!” What do you tell her?',opts:[{t:'Yes, as Arabic has only one t anyway',m:'twin-same'},'No, one is figs and the other is mud',{t:'Yes, nearly right is right enough',m:'twin-near'}],a:1,why:'Light teen is figs. Heavy Teen is mud. That is quite a difference on a plate.',hint:'What was on the plate?'},
    {c:'twin-tongue',q:'What makes the heavy S of Sayf, summer, different from a light s?',opts:['The back of the tongue goes up',{t:'You have to say it louder',m:'twin-loud'},{t:'You hold it for two beats',m:'twin-long'}],a:0,why:'Lifting the back of the tongue makes the sound dark. It is not louder, and not longer.',hint:'What moved in the mouth in the toy?'},
    {type:'fill',c:'twin-word',q:'“The nights are warm, and we sleep on the roof all ___.”',bank:[{t:'sayf',m:'twin-same'},'Sayf','teen'],a:'Sayf',why:'Heavy Sayf is summer. Light sayf is a sword.',hint:'You need the one with the capital letter.'},
    {c:'twin-word',q:'Which one says teen, figs?',opts:[{t:'طِين',m:'twin-near'},'تِين','صَيْف'],a:1,why:'Figs begin with the light ت, which has two dots above. ط is the heavy twin, and that word is mud.',hint:'Look for the letter with two dots on top.'},
    {c:'twin-tongue',hard:true,q:'You whisper a word, and it still sounds dark and heavy. How is that possible?',opts:[{t:'It is not: heavy sounds have to be loud',m:'twin-loud'},{t:'You must have held it for twice as long',m:'twin-long'},'Heavy comes from the tongue, not from noise'],a:2,why:'The back of the tongue is up, even in a whisper. That is what makes the sound heavy.',hint:'What did you change in the toy, and what stayed the same?'},
    {c:'twin-word',transfer:true,q:'A menu says تِين. You want figs, but you say it with a heavy T. What have you really asked for?',opts:['Mud, and no figs at all',{t:'Figs, as it is near enough',m:'twin-near'},{t:'Figs, as Arabic has one t',m:'twin-same'}],a:0,why:'The heavy twin turns figs into mud. A kind waiter may still guess what you mean.',hint:'What did Mishmish dig up?'}
  ],
  more:[
    {c:'twin-tongue',q:'You say a light t. How do you turn it into its heavy twin?',opts:[{t:'Say it twice as loud',m:'twin-loud'},{t:'Say it twice as long',m:'twin-long'},'Lift the back of the tongue'],a:2,why:'The tip stays where it was. The back of the tongue goes up.'},
    {type:'num',c:'twin-tongue',q:'In Arabic, ت ط are a light and a heavy twin. So are س ص, د ض and ذ ظ. How many pairs of twins is that?',a:4,unit:'pairs',min:0,max:10,step:1,why:'ت ط, س ص, د ض and ذ ظ: four pairs.'},
    {c:'twin-word',q:'In Arabic, light “sayf” is a sword. What is heavy “Sayf”?',opts:['summer, the season',{t:'a bigger, heavier sword',m:'twin-near'},{t:'a sword as well',m:'twin-same'}],a:0,why:'The heavy twin makes another word: summer.'},
    {c:'twin-word',q:'Why does Arabic have two letters, ت and ط, when English has one t?',opts:[{t:'They are one sound with two spellings',m:'twin-same'},'They are two sounds that can change a word',{t:'One of them is used when you shout',m:'twin-loud'}],a:1,why:'Light and heavy are two sounds, so each one has its own letter.'}
  ],
  recall:[
    {c:'long-hold',q:'Someone says she is at the maTaar. Will you bring her an umbrella?',opts:[{t:'Yes: maTaar means rain, said slowly',m:'long-nothing'},'No: the long aa makes it an airport',{t:'Yes: she said it loudly, so it is raining hard',m:'long-loud'}],a:1,why:'MaTar is rain. MaTaar, with a long aa, is an airport.',hint:'How long is the second a?'},
    {c:'form-four',q:'You see two dots above a small tooth in the middle of a word. Which letter could it be?',opts:['ت, folded up small',{t:'A new letter with two dots',m:'form-new'},{t:'Not ت: its tail is missing',m:'form-same'}],a:0,why:'Two dots above belong to ت, even when it is folded up.',hint:'Dots stay. Tails fold.'},
    {c:'long-letter',q:'In تِين there is a ي after the first letter’s mark. What does it do?',opts:[{t:'Nothing: it is only decoration',m:'long-extra'},{t:'Nothing: the mark makes the sound long',m:'long-mark'},'It turns the short i into a long ee'],a:2,why:'ي after a kasra makes the sound long: ee.',hint:'Which three letters make a sound long?'}
  ],
  gadget:{id:'mouthMap',name:'Mouth Map',line:'It shows the way from light to heavy: past the teeth, over the tongue, and up at the back.'},
  next:{beats:[
    {who:'layth',face:'think',scene:'hall',say:'She knows our fig tree. She has been away for twenty years. Clue number four, and it is a big one.'},
    {who:'nabil',face:'happy',scene:'hall',say:'I am going to pick some figs. Nobody has to toast a fig.'},
    {who:'narrator',scene:'hall',say:'He is away for a long time. When he comes back, he has a full basket and rather red eyes. “There is a lot of dust in the garden,” he says.'},
    {who:'narrator',scene:'doors',fx:'countdown',say:'Day five. Widad would like a room. She tells Rameen its name, very clearly. But Rameen cannot find that name on any door in the corridor.'}
  ],teaser:'Coming next: The L That Goes to Sleep'}
});
})();
