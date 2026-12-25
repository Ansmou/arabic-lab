/* World 1, chapter 6 (1.6): Three Letters, One Family. Canvas toy: a machine that turns three letters into a family of words. The end of the case. */
(function(){
PL.word({id:'tabkh',w:'طَبْخ Tabkh',say:'TABKH (dark T)',room:'1.6',mean:'Cooking.',ex:'The smell of Tabkh came all the way to the gate.'});
PL.word({id:'tabbaakh',w:'طَبَّاخ Tabbaakh',say:'tab-BAAKH (dark T)',room:'1.6',mean:'A cook. For a woman: طَبَّاخَة Tabbaakha. In some places the same word is used for a cooker.',ex:'A good Tabbaakh tastes the soup first.'});
PL.word({id:'maktab',w:'مَكْتَب maktab',say:'MAK-tab',room:'1.6',mean:'A desk, or an office.',ex:'Rameen’s notebook lies on the maktab.'});

NEXT.concept({id:'root-family',name:'Three letters, a family of words',world:'w1',room:'1.6',sum:'Many Arabic words are built on three letters that share an idea. ط ب خ has to do with cooking: Tabkh, maTbakh, Tabbaakh.',dinner:'Which English words belong to one family, like “bake”, “baker” and “bakery”?',home:'Make a family tree of words in any language you speak at home: cook, cooker, cooking. What do they share?'});
NEXT.concept({id:'root-extra',name:'The extra letters tell you what kind',world:'w1',room:'1.6',sum:'Letters and marks are added to the three. With م at the front, ma-, the word is often a place: maTbakh, a place for cooking; mal’ab, a place for playing.',dinner:'If la’ib is playing, what sort of place could mal’ab be?',home:'Ask somebody who speaks Arabic for more words built on ك ت ب. How many can you collect?'});

NEXT.misc({id:'root-look',c:'root-family',kid:'Looking a bit alike is not enough. Do they share the same three letters, in the same order?',parent:'Children may put any two words that look similar into one family.',talk:'Ask: which three letters do these words share?'});
NEXT.misc({id:'root-equal',c:'root-family',kid:'Family members share an idea, but they are not the same person. A kitchen is not a cook!',parent:'Children may think that words of one family mean the same.',talk:'Ask: what does each of them have to do with cooking?'});
NEXT.misc({id:'root-mix',c:'root-family',kid:'The three keep their order, like people in a queue. Mix them up, and it is another family, or none.',parent:'Children may think that the order of the three letters does not matter.',talk:'Ask: can you read the three letters in order in both words?'});
NEXT.misc({id:'root-all',c:'root-extra',kid:'The م at the front is a helper. Take the helpers away, and the three are left.',parent:'Children may count every letter of a word as part of its three.',talk:'Ask: which letters are in all the words of this family?'});

/* r = where the three letters are in the word */
var FAM=[
  {l:['taa','ba','kha'],idea:'cooking',w:[{k:'tabkh',r:'Tabkh',en:'cooking',pic:'cookingPic',i:[0,1,2]},{k:'matbakh',r:'maTbakh',en:'kitchen',pic:'kitchenPic',i:[1,2,3]},{k:'tabbaakh',r:'Tabbaakh',en:'cook',pic:'cookPic',i:[0,1,3]}]},
  {l:['kaf','ta','ba'],idea:'writing',w:[{k:'kitaaba',r:'kitaaba',en:'writing',pic:'writingPic',i:[0,1,3]},{k:'maktab',r:'maktab',en:'desk, office',pic:'maktabPic',i:[1,2,3]},{k:'kaatib',r:'kaatib',en:'writer',pic:'writerPic',i:[0,2,3]}]},
  {l:['lam','ayn','ba'],idea:'playing',w:[{k:'laib',r:'la’ib',en:'playing',pic:'playingPic',i:[0,1,2]},{k:'malab',r:'mal’ab',en:'playground',pic:'playgroundPic',i:[1,2,3]},{k:'laaib',r:'laa’ib',en:'player',pic:'playerPic',i:[0,2,3]}]}
],KIND=['the doing','the place','the person'],C='#e4572e';

NEXT.episode({
  id:'w1-root',title:'Three Letters, One Family',world:'w1',room:'1.6',age:'10+',scene:'kitchen',
  concepts:['root-family','root-extra'],words:['tabkh','tabbaakh','maktab'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Day six. The spoon stands up in the black soup by itself. “I do not call it burnt,” says Amm Nabil sadly. “I call it very, very finished.”'},
    {who:'narrator',scene:'hall',fx:'countdown',say:'The sun is low, and the telephone in the hall rings for the last time.'},
    {who:'widad',radio:true,face:'cheer',say:'Masaa al-khayr! I have landed! Tell Nabil: no Tabkh today! He must not touch the Tabkh! I am on my... krrk...'},
    {who:'rameen',face:'think',say:'Masaa an-noor! No WHAT? Oh. She is gone. Tabkh. How do you write that, Layth?'},
    {who:'layth',face:'happy',say:'طَبْخ. Three letters: ط, ب, خ. And three small marks.'},
    {who:'rameen',face:'wow',scene:'kitchen',say:'But I know those three! Look, they are on the kitchen tile, and on the box. مَطْبَخ, maTbakh. The same three, in the same order!'},
    {who:'mishmish',face:'smug',say:'That is only luck. My cousin is a wolf, and nobody has ever mixed us up.'},
    {who:'nabil',face:'smug',say:'Words have cousins too, Mishmish. Some families are very large.'}
  ],
  predict:{q:'Tabkh طَبْخ and maTbakh مَطْبَخ, kitchen, both have the letters ط ب خ in that order. What does it tell you?',c:'root-family',truth:'idea',opts:[
    {k:'idea',label:'They may share an idea',icon:'<svg viewBox="0 0 100 100"><path d="M50 30 L22 66 M50 30 L50 66 M50 30 L78 66" stroke="#8a5a2a" stroke-width="5"/><circle cx="50" cy="24" r="15" fill="#e4572e" stroke="#8a2f18" stroke-width="3"/><circle cx="20" cy="74" r="13" fill="#ffd166" stroke="#b9791a" stroke-width="3"/><circle cx="50" cy="78" r="13" fill="#8fd0c4" stroke="#1f6f68" stroke-width="3"/><circle cx="80" cy="74" r="13" fill="#c9b3e6" stroke="#5f4183" stroke-width="3"/></svg>'},
    {k:'same',label:'They mean exactly the same',icon:'<svg viewBox="0 0 100 100"><path d="M18 38 H82 M18 62 H82" stroke="#1f3a5f" stroke-width="12" stroke-linecap="round"/></svg>',m:'root-equal'},
    {k:'luck',label:'Nothing: it is only luck',icon:'<svg viewBox="0 0 100 100"><circle cx="30" cy="52" r="20" fill="#8fd0f5" stroke="#3f7d9e" stroke-width="4"/><circle cx="74" cy="36" r="14" fill="#ffd166" stroke="#b9791a" stroke-width="4"/><path d="M56 64 L84 86 M84 64 L56 86" stroke="#8a95a0" stroke-width="6" stroke-linecap="round"/></svg>',m:'root-look'}]},
  toyTip:'Put three letters into the machine, choose a kind of word, and turn the handle. The three letters stay red, and extra letters are blue. Make one whole family.',
  toy:function(api){
    var S=api.state;
    S.f=0;S.k=0;S.t=0;S.on=false;S.told=false;S.all=false;S.found={};S.n=0;S.done=false;
    function turn(k){S.k=k;S.t=0;S.on=true;S.told=false;if(window.SFX&&SFX.wind)SFX.wind();}
    api.stepper('Three letters',1,3,1,function(v){S.f=v-1;S.on=false;S.told=false;S.all=false;});
    api.stepper('Kind of word',1,3,1,function(v){S.k=v-1;S.on=false;S.told=false;S.all=false;});
    api.button('Turn the handle ▶',function(){S.all=false;turn(S.k);},'go big');
    api.button('The whole family',function(){S.all=true;turn(0);});
    api.onTick(function(dt){
      if(!S.on)return;S.t+=dt;
      if(S.t>1&&!S.told){
        S.told=true;var F=FAM[S.f],q=F.w[S.k],id=S.f+'-'+S.k;if(!S.found[id]){S.found[id]=true;S.n++;}
        if(window.SFX&&SFX.ding)SFX.ding();
        api.say(S.k===1?'“'+q.r+'”, '+q.en+'. With ma- in front, it is the place for '+F.idea+'.':S.k===2?'“'+q.r+'”, '+q.en+'. That is the person who does it.':'“'+q.r+'”, '+q.en+'. That is what this family is about.');
        if(!S.done&&S.found[S.f+'-0']&&S.found[S.f+'-1']&&S.found[S.f+'-2']){S.done=true;api.ran({words:S.n,idea:F.idea});}
      }
      if(S.all&&S.t>2.5){if(S.k<2)turn(S.k+1);else S.all=false;}
    });
    api.onDraw(function(){
      AR.bg();
      var F=FAM[S.f],q=F.w[S.k],i,k=S.on?clamp(S.t/.9,0,1):0,out=S.told;
      /* the three letters fall into the machine, first one on the right */
      for(i=0;i<3;i++){
        var x=196-i*66,y=40+(S.on&&!out?k*34:0);
        ctx.save();ctx.globalAlpha=S.on&&!out?1-k*.8:1;panel(x-28,y-30,56,60,'#fffdf6',C);AR.w(F.l[i],x,y,40,{col:C});ctx.restore();
      }
      /* the machine */
      rr2(18,84,226,100,14);ctx.fillStyle='#2f7f8a';ctx.fill();ctx.strokeStyle='#1d5560';ctx.lineWidth=4;ctx.stroke();
      panel(34,100,146,68,'#dff0ee','#a9dcd9');
      txt(KIND[S.k],107,130,20,'#1d5560','center','800');txt('kind '+(S.k+1)+' of 3',107,154,17,'#46647f','center','700');
      ctx.save();ctx.translate(214,134);ctx.rotate(S.on&&!out?S.t*9:0);ctx.strokeStyle='#e8c46a';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-28);ctx.stroke();ctx.restore();circ(214,134,8,'#a8801e');
      circ(60,190,11,'#5a4632','#3a2c1e',2);circ(200,190,11,'#5a4632','#3a2c1e',2);
      /* the word that comes out: the three in red, the helpers in blue */
      panel(256,8,252,196,out?'#fffdf6':'#f6efe0',out?C:'#d9cfb8');
      if(out){
        var cols=[],j;for(j=0;j<7;j++)cols[j]=q.i.indexOf(j)>-1?C:'#3f7fc4';
        AR.w(q.k,382,60,74,{cols:cols,marks:'#8a95a0',maxW:226});
        AR.pic(q.pic,310,152,84);txt(q.r,426,146,23,'#17395c','center','800');txt(q.en,426,176,19,'#7a5320','center','700');
      }else txt(S.on?'...':'Which word comes out?',382,112,19,'#8a7a5a','center','800');
      /* the family table */
      panel(12,212,496,120,'#fff6dc','#e0b86a');
      KIND.forEach(function(n,c){txt(n,144+c*140,234,17,'#7a5320','center','700');});
      FAM.forEach(function(G,a){
        var y=260+a*29;if(a===S.f){rr2(18,y-20,484,27,7);ctx.fillStyle='#ffe9b8';ctx.fill();}
        for(var j=0;j<3;j++)AR.w(G.l[j],70-j*24,y-6,25,{col:C});
        G.w.forEach(function(w,c){var f=S.found[a+'-'+c];txt(f?w.r:'?',144+c*140,y,18,f?'#1f6b32':'#b9ad90','center','800');});
      });
    });
  },
  reveal:[
    {who:'nabil',face:'happy',say:function(E){return (E.pred==='idea'?'You said they share an idea. They do! ':E.pred==='same'?'You said they mean the same. They are close, but a kitchen is not a soup. ':'You said it was luck. With three letters in the same order, it is often more than luck. ')+'ط ب خ is the family of cooking.';}},
    {who:'layth',face:'happy',say:'{{tabkh}} is cooking. MaTbakh is the place for it: with ma- at the front, a word is often a place. {{maktab}} is a place for writing: a desk, or an office.'},
    {who:'rameen',face:'think',say:'And {{tabbaakh}} is the person who cooks. A cook! Wait. A box for the kitchen that goes CLANK. Figs. “Nabil must not touch the Tabkh...”'},
    {who:'rameen',face:'cheer',say:'WIDAD IS A COOK! For a woman you say طَبَّاخَة, Tabbaakha!'},
    {who:'mishmish',face:'think',say:'I have heard that word. The man in the shop said “Tabbaakh” about our cooker.'},
    {who:'nabil',face:'smug',say:'He was right as well. In some places it is also the word for a cooker. This one has never cooked anything properly, but that is not its fault.'},
    {who:'narrator',scene:'gate',fx:'swish',say:'A bell rings at the garden gate. The lanterns are lit. There is a suitcase, and a woman with flour on her sleeve and a very big spoon.'},
    {who:'widad',face:'cheer',scene:'gate',say:'Masaa al-khayr!'},
    {who:'narrator',scene:'gate',say:'“Masaa an-noor!” shouts everybody, even the fox. And Amm Nabil has to wipe his eyes twice before he can say anything at all.'}
  ],
  why:[
    {q:'But WHY are the words built like that?',a:'It is an old and clever plan. If you know three letters and a few patterns, you can often guess what a new word is about.'},
    {q:'Does every word with م at the front mean a place?',a:'No. MaTar is rain, and there the م is one of its own three letters: م ط ر. “Often” does not mean every time.'},
    {q:'Does it work with kitaab?',a:'Yes! Kitaab is a book, and it belongs to ك ت ب, the family of writing. Urdu has the word kitaab too. It travelled there from Arabic.'},
    {q:'Do all Arabic words have three letters inside?',a:'Many do. Some have four, and some came from other languages, such as shaay, tea. But three is the most usual.'}
  ],
  turn:[
    {type:'teach',c:'root-family',q:'Mishmish says: “MaTbakh and Tabbaakh are one family. So a kitchen and a cook are the same thing!” What do you tell her?',opts:[{t:'Yes, one family means one meaning',m:'root-equal'},'No, they share an idea: cooking',{t:'No, they only look alike by luck',m:'root-look'}],a:1,why:'Both have to do with cooking, but one is a place and the other is a person.',hint:'Can you stand in a cook?'},
    {type:'fill',c:'root-extra',q:'La’ib is playing. Mal’ab, with ma- at the front, is a ___ for playing.',bank:['place','person','toy'],a:'place',why:'With ma- at the front, a word is often a place: mal’ab, a playground.',hint:'What is a maTbakh for?'},
    {c:'root-family',q:'Which word belongs to the family of ك ت ب, writing?',opts:[{t:'بَيْت',m:'root-look'},'كَاتِب',{t:'مَطْبَخ',m:'root-look'}],a:1,why:'Kaatib, a writer, has ك, then ت, then ب. In bayt there is no ك, and maTbakh has ط ب خ.',hint:'Read from the right. Find the three in order.'},
    {type:'num',c:'root-extra',q:'The word مَطْبَخ has 4 letters. Three of them are the family letters ط ب خ. How many extra letters, or helpers, have been added?',a:1,unit:'helper',min:0,max:6,step:1,wrong:{'4':'root-all','0':'root-all'},why:'Only the م at the front is a helper. Take it away and ط ب خ are left.',hint:'Which letter is not one of the three?'},
    {c:'root-extra',hard:true,q:'The letters د ر س are about lessons. A lesson is “dars”. What is “madrasa” most likely to be?',opts:['Somebody who gives lessons',{t:'A lesson, said in another way',m:'root-equal'},'A place where there are lessons'],a:2,why:'With ma- at the front, the word is often a place. In Arabic, a madrasa is any school.',hint:'It is built like maTbakh and maktab.'},
    {c:'root-family',transfer:true,q:'English has “bake, baker, bakery”. In what way is that like Tabkh, Tabbaakh, maTbakh?',opts:['One idea, and each word shows another side of it',{t:'All three words of each group mean the same thing',m:'root-equal'},{t:'The words look alike, but have nothing in common',m:'root-look'}],a:0,why:'Doing, person, place: both families share one idea and show different sides of it.',hint:'What do a baker and a bakery have in common?'}
  ],
  more:[
    {c:'root-family',q:'Two Arabic words share the letters ل ع ب in the same order. One means playing. What is a good guess about the other?',opts:[{t:'It means exactly the same: playing',m:'root-equal'},'It has something to do with playing',{t:'None: the letters are the same by luck',m:'root-look'}],a:1,why:'Words built on the same three letters often share an idea. Laa’ib, for example, is a player.'},
    {c:'root-family',q:'A word has the letters ب ك ت in it, in that order. Does it belong to the family of ك ت ب?',opts:['No, the three letters keep their own order',{t:'Yes, the same letters in any order will do',m:'root-mix'},{t:'Yes, words that look alike are one family',m:'root-look'}],a:0,why:'ك ت ب and ب ك ت are not the same three in the same order.'},
    {type:'fill',c:'root-extra',q:'Maktab comes from the family of writing. It is a place: a ___.',bank:['pencil','writer','desk'],a:'desk',why:'Ma- at the front often makes a place. A maktab is a desk or an office.'},
    {c:'root-extra',q:'In مَلْعَب, a playground, one letter is a helper, added to the family of three. Which one?',opts:[{t:'The ع in the middle',m:'root-all'},'The ب at the end','The م at the front'],a:2,why:'ل ع ب are the three letters of playing. The م at the front turns them into a place.'}
  ],
  recall:[
    {c:'the-sun',q:'How do you say الشَّاي, the tea?',opts:[{t:'al-shaay, with a clear L',m:'the-say'},'ash-shaay, with a sleepy L',{t:'shaay, as the L is not written',m:'the-gone'}],a:1,why:'Sh is a sun letter. The L is written, but it sleeps.',hint:'It works like “the sun”.'},
    {c:'twin-word',q:'You are asked for a plate of تِين. What do you bring?',opts:['a plate of figs',{t:'a plate of mud',m:'twin-near'},{t:'either: it is one word',m:'twin-same'}],a:0,why:'The light ت makes teen, figs. Mud begins with the heavy ط.',hint:'Look at the first letter: two dots above.'},
    {c:'the-front',q:'You want to say “the kitchen”. Where does al- go?',opts:[{t:'After maTbakh, at its end',m:'the-end'},{t:'Beside it, with a gap',m:'the-apart'},'On the front of maTbakh'],a:2,why:'Al-maTbakh, the kitchen: al- is joined to the front.',hint:'Think of al-bayt, the house.'}
  ],
  gadget:{id:'wordMachine',name:'Three-Letter Machine',line:'Put in three letters and turn the handle. Out come a doing, a place and a person. Do not put toast in it.'},
  next:{beats:[
    {who:'nabil',face:'happy',scene:'gate',say:'هٰذِهِ أُخْتِي! It means: this is my sister. You say it “haadhihi ukhtee”.'},
    {who:'rameen',face:'wow',scene:'gate',say:'The door frame! ن is for Nabil, and و is for Widad! You two grew up in the sun room!'},
    {who:'nabil',face:'happy',scene:'gate',say:'I wrote and asked her to come home. I did not tell you, because I was not sure that she would. I do not like to promise what I cannot be sure of.'},
    {who:'widad',face:'cheer',scene:'gate',say:'I have cooked on ships for twenty years. Then a letter came. One page said “I miss you”. Four pages were about toast.'},
    {who:'narrator',scene:'kitchen',fx:'thud',say:'She opens her box. CLANK! Pots, pans and a hundred small tins. An hour later there is real soup, warm bread and a bowl of figs, and nothing is burnt at all.'},
    {who:'rameen',face:'cheer',scene:'kitchen',say:'Shukran, Widad! That makes nineteen Arabic words in my notebook, and I can read the door, the box and the kitchen wall!'},
    {who:'mishmish',face:'smug',scene:'kitchen',say:'And I found out who she was. I told you on the first day. Nobody was listening. I HEARD it!'}
  ],teaser:'Case closed! Visit any day again'}
});
})();
