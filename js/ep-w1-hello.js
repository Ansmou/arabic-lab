/* World 1 "Moon House", chapter 1 (1.1): The Telephone That Waited. Canvas toy: answer the telephone at four times of the day. */
(function(){
PL.word({id:'sabah',w:'صَبَاح الخَيْر SabaaH al-khayr',say:'sa-BAAH al-KHAYR (kh as in Scottish “loch”)',room:'1.1',mean:'Good morning. Word by word: “morning of the good”.',ex:'She came in from the garden and said “SabaaH al-khayr!”'});
PL.word({id:'noor',w:'صَبَاح النُّور SabaaH an-noor',say:'sa-BAAH an-NOOR',room:'1.1',mean:'The usual answer to “good morning”. Word by word: “morning of the light”.',ex:'“SabaaH an-noor,” he answered, and gave me a date.'});
PL.word({id:'masaa',w:'مَسَاء الخَيْر masaa al-khayr',say:'ma-SAA al-KHAYR',room:'1.1',mean:'Good evening. The usual answer is masaa an-noor.',ex:'The lanterns are lit. “Masaa al-khayr!” calls Layth.'});
PL.word({id:'shukran',w:'شُكْرًا shukran',say:'SHOOK-ran',room:'1.1',mean:'Thank you.',ex:'A fig for me? Shukran!'});

NEXT.concept({id:'hello-back',name:'A greeting waits for an answer',world:'w1',room:'1.1',sum:'In Arabic a greeting often gets an answer that gives a little more. “Morning of the good” is answered with “morning of the light”.',dinner:'If somebody wishes you a good morning, what nice thing could you wish them back?',home:'With somebody who speaks Arabic, or just for fun, greet each other in the morning: one says SabaaH al-khayr, the other SabaaH an-noor.'});
NEXT.concept({id:'hello-time',name:'Morning and evening have their own greeting',world:'w1',room:'1.1',sum:'SabaaH is for the morning and masaa is for the evening. The answer keeps the same first word.',dinner:'What time is it now? So would we say SabaaH or masaa?',home:'Draw a sun on one paper and a moon on another. Hold one up. The others call out the greeting that fits.'});

NEXT.misc({id:'hello-silent',c:'hello-back',kid:'Somebody is still waiting! A greeting is like a ball. You throw it back.',parent:'Children may think that a greeting needs no answer.',talk:'Ask: how does it feel when you say hello and nobody answers?'});
NEXT.misc({id:'hello-thanks',c:'hello-back',kid:'Shukran means thank you. That is polite, but it does not answer a greeting.',parent:'Children may use the one Arabic word they know for everything.',talk:'Ask: when would you say thank you, and when would you greet back?'});
NEXT.misc({id:'hello-any',c:'hello-time',kid:'Look out of the window first. SabaaH belongs to the morning, and masaa to the evening.',parent:'Children may use one greeting for the whole day.',talk:'Ask: is it morning or evening in the story?'});
NEXT.misc({id:'hello-word',c:'hello-time',kid:'“An-noor” means the light. It is the first word, SabaaH or masaa, that tells the time.',parent:'Children may mix up which word of the greeting means morning.',talk:'Ask: which word is the same in the greeting and in the answer?'});

var TIME=[
  {t:'7 in the morning',ev:0,top:'#ffc98a',bot:'#fff1cf',sun:[60,120]},{t:'10 in the morning',ev:0,top:'#8fd0f5',bot:'#eaf7ff',sun:[150,50]},
  {t:'6 in the evening',ev:1,top:'#b85f7a',bot:'#ffc27a',sun:[206,124]},{t:'9 in the evening',ev:1,top:'#16204a',bot:'#3b4a86',moon:[178,52]}
];

NEXT.episode({
  id:'w1-hello',title:'The Telephone That Waited',world:'w1',room:'1.1',age:'8+',scene:'hall',
  serial:'The Case of the Crackly Telephone',opener:'An old guest house. A telephone that crackles. A caller who is coming on the sixth evening, and an owner who only smiles. Who is she?',
  concepts:['hello-back','hello-time'],words:['sabah','noor','masaa','shukran'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Moon House is an old guest house beside a garden of date palms, in a warm, sandy country. Its Arabic name, Bayt al-Qamar, is over the arch: بَيْت القَمَر.'},
    {who:'narrator',say:'Rameen has come from Pakistan to stay for the autumn. She knows exactly no Arabic. Layth lives next door and brings the dates.'},
    {who:'nabil',face:'happy',say:'Good morning! I am Amm Nabil. (“’Amm” means uncle. Everybody here calls me that.) Breakfast is ready. I do not call it burnt. I call it very finished.'},
    {who:'mishmish',face:'smug',say:'I am Mishmish, a fennec fox. I am a wild animal, not a pet. Amm Nabil has looked after me since I was a hurt cub. I have the biggest ears in the house. If you want to know what somebody said, ask me. I heard it!'},
    {who:'narrator',fx:'countdown',say:'The old telephone in the hall rings. Amm Nabil has butter on both hands. “Rameen, would you answer it, please?”'},
    {who:'widad',radio:true,face:'cheer',say:'صَبَاح الخَيْر! SabaaH al-khayr!'},
    {who:'rameen',face:'worry',say:'Um. Hello? Yes? This is... a house?'},
    {who:'narrator',say:'Silence. A long, polite silence. Then: click.'},
    {who:'rameen',face:'think',say:'She stopped talking! But WHY? I did say hello.'}
  ],
  predict:{q:'The caller wished Rameen a good morning in Arabic, and then waited. What was she waiting for?',c:'hello-back',truth:'back',opts:[
    {k:'back',label:'A kind answer, given back to her',icon:ART.prop('lightReply')},
    {k:'thanks',label:'The word for “thank you”',icon:ART.prop('sameReply'),m:'hello-thanks'},
    {k:'none',label:'Nothing: a greeting needs no answer',icon:ART.prop('noReply'),m:'hello-silent'}]},
  toyTip:'The telephone rings at four times of the day. Look at the window, read the greeting, and choose the answer that fits.',
  toy:function(api){
    var S=api.state,ANS=[['sabahNoor','SabaaH an-noor'],['masaaNoor','masaa an-noor'],['shukran','shukran']];
    S.i=0;S.a=-1;S.t=9;S.ok={};S.n=0;S.done=false;S.ring=0;
    function answer(k){
      var ev=TIME[S.i].ev,right=k===ev;S.a=k;S.t=0;
      if(right){
        if(!S.ok[S.i]){S.ok[S.i]=true;S.n++;}
        if(window.SFX&&SFX.ding)SFX.ding();
        api.say(ev?'“Masaa an-noor!” Evening of the light. She is smiling. You can hear it.':'“SabaaH an-noor!” Morning of the light. She is smiling. You can hear it.');
      }else{
        if(window.SFX&&SFX.almost)SFX.almost();
        api.say(k===2?'“Shukran” means thank you. She is still waiting for a greeting. Click.':'That one belongs to the '+(k?'evening':'morning')+'. Look out of the window. Click.');
      }
      if(!S.done&&(S.ok[0]||S.ok[1])&&(S.ok[2]||S.ok[3])){S.done=true;api.ran({calls:S.n});}
    }
    api.stepper('Time of day',1,4,1,function(v){S.i=v-1;S.a=-1;S.t=9;});
    ANS.forEach(function(a,k){api.button(a[1],function(){answer(k);},k<2?'go':'');});
    api.onTick(function(dt){S.t+=dt;S.ring+=dt;});
    api.onDraw(function(){
      AR.bg();
      var T=TIME[S.i],right=S.a===T.ev,done=S.a>=0;
      /* the window */
      rr2(12,8,236,160,12);ctx.save();ctx.clip();
      var g=ctx.createLinearGradient(0,8,0,168);g.addColorStop(0,T.top);g.addColorStop(1,T.bot);ctx.fillStyle=g;ctx.fillRect(12,8,236,160);
      if(T.sun)circ(12+T.sun[0],8+T.sun[1],22,'#ffd23f','#e08e0b',3);
      if(T.moon){circ(12+T.moon[0],8+T.moon[1],20,'#fdf3cf','#d9c98a',2);[[40,30],[90,60],[60,84],[120,26],[214,96]].forEach(function(p){dot(12+p[0],8+p[1],2,'#fff');});}
      ctx.fillStyle=T.ev?'#4a5a44':'#7faa62';ctx.beginPath();ctx.moveTo(12,150);ctx.quadraticCurveTo(130,118,248,150);ctx.lineTo(248,168);ctx.lineTo(12,168);ctx.fill();
      ctx.restore();
      rr2(12,8,236,160,12);ctx.strokeStyle='#a8683a';ctx.lineWidth=6;ctx.stroke();line2(130,10,130,166,'#a8683a',4);
      panel(38,136,184,28,'rgba(255,253,246,.94)','#d9c7a6');txt(T.t,130,156,18,'#17395c','center','800');
      /* the telephone and what the caller says */
      var sh=done?0:Math.sin(S.ring*30)*(Math.sin(S.ring*3)>0?2:0);
      AR.pic('oldPhone',300+sh,60,78);
      panel(262,98,246,70,'#fff6f4','#d9988e');
      AR.w(T.ev?'masaaKhayr':'sabahKhayr',385,122,30,{col:'#8f2f3f',maxW:220});
      txt(T.ev?'masaa al-khayr':'SabaaH al-khayr',385,158,18,'#8f2f3f','center','800');
      txt('Someone says:',420,48,17,'#7a5320','center','700');
      /* your answer */
      panel(12,180,496,104,!done?'#f6efe0':right?'#dff2e1':'#ffe9e2',!done?'#d9cfb8':right?'#2f8f46':'#d99a86');
      if(!done)txt('What do you answer?',260,240,23,'#8a7a5a','center','800');
      else{
        var glow=right?clamp(S.t/.8,0,1):0;
        if(glow){ctx.save();ctx.globalAlpha=.5*glow;var q=ctx.createRadialGradient(110,232,4,110,232,64);q.addColorStop(0,'#ffe27a');q.addColorStop(1,'rgba(255,226,122,0)');ctx.fillStyle=q;ctx.fillRect(20,184,180,96);ctx.restore();}
        AR.pic(right?'lightReply':'noReply',70,232,74);
        AR.w(ANS[S.a][0],300,214,36,{col:right?'#1f6b32':'#a5301c',maxW:300});
        txt(ANS[S.a][1],300,266,21,right?'#1f6b32':'#a5301c','center','800');
      }
      txt('Calls answered: '+S.n+' of 4',260,318,19,'#7a5320','center','800');
    });
  },
  reveal:[
    {who:'nabil',face:'happy',say:function(E){return (E.pred==='back'?'You said a kind answer, given back. Exactly! ':E.pred==='thanks'?'You said “thank you”. That is polite, but it is not what she was waiting for. ':'You said no answer is needed. But the caller waited and waited, and then: click! ')+'A greeting here waits for its answer.';}},
    {who:'nabil',face:'happy',say:'{{sabah}} is “morning of the good”. The usual answer gives something back: {{noor}}, “morning of the light”.'},
    {who:'layth',face:'smug',say:'In the evening it is {{masaa}}, and the answer is masaa an-noor. The first word tells the time. The second word is the present.'},
    {who:'narrator',fx:'countdown',say:'The telephone rings again. Rameen looks at the window. Sun. Morning. She picks it up.'},
    {who:'widad',radio:true,face:'cheer',say:'SabaaH al-khayr!'},
    {who:'rameen',face:'cheer',say:'SabaaH an-noor!'},
    {who:'widad',radio:true,face:'happy',say:'Ah! Now we can talk. My name is Widad. I am coming to Moon House. I shall be there on the evening of day six. Tell Nabil that I... krrk... and my... krrrk...'},
    {who:'narrator',scene:'kitchen',fx:'swish',say:'Click. When Rameen says the name Widad in the kitchen, Amm Nabil drops his toast. It breaks like a plate.'},
    {who:'nabil',face:'happy',scene:'kitchen',say:'Widad? Coming here? {{shukran}}, Rameen. Thank you. That is the best thing anybody has told me all year.'}
  ],
  why:[
    {q:'But WHY the light, and not “good morning” again?',a:'You may say the same words back, and that is friendly too. But many people like to give a little more than they were given.'},
    {q:'What do the capital letters in SabaaH mean?',a:'They stand for strong sounds that English does not have. You will find out how to make some of them on day four.'},
    {q:'Do all Arabic speakers talk like this?',a:'At home, people in each country have their own everyday Arabic. This is the Arabic of books, news and signs, and people in many countries know these greetings.'},
    {q:'May I answer any telephone that rings?',a:'Amm Nabil was right beside Rameen, and he asked her to. At home, let a grown-up answer first.'}
  ],
  turn:[
    {type:'teach',c:'hello-back',q:'Mishmish says: “When somebody says SabaaH al-khayr, I keep quiet. That way I hear more!” What do you tell her?',opts:[{t:'Good idea, as a greeting needs no answer from you',m:'hello-silent'},'Say SabaaH an-noor, as somebody is waiting',{t:'Say shukran, as it fits every time',m:'hello-thanks'}],a:1,why:'A greeting waits for its answer. The usual one for the morning is SabaaH an-noor.',hint:'What happened when Rameen did not greet the caller back?'},
    {c:'hello-time',q:'Dinner is over, and the lanterns are lit. You are the first to speak. Which greeting fits?',opts:[{t:'SabaaH al-khayr',m:'hello-any'},{t:'SabaaH an-noor',m:'hello-word'},'masaa al-khayr'],a:2,why:'Masaa is for the evening, and al-khayr is for the person who speaks first.',hint:'Is it morning or evening?'},
    {type:'fill',c:'hello-back',q:'Layth says “masaa al-khayr”. You answer “masaa ___”.',bank:['an-noor',{t:'shukran',m:'hello-thanks'},'al-qamar'],a:'an-noor',why:'An-noor means the light. You give him an evening of light.',hint:'Good is answered with light.'},
    {type:'order',c:'hello-back',q:'Put this telephone call in order.',items:['The telephone rings','Widad says SabaaH al-khayr','You say SabaaH an-noor','Widad tells you her news'],why:'First the greeting, then its answer, and then the news.',hint:'She does not go on until something comes back.'},
    {c:'hello-time',hard:true,q:'You hear only the end of a call: “... an-noor!” What is the best guess?',opts:['Someone greeted first, but we do not know when',{t:'It must be morning, as noor means morning',m:'hello-word'},{t:'It can be any time, and nobody has greeted yet',m:'hello-any'}],a:0,why:'“An-noor” is the end of the usual answer, so a greeting probably came before. The missing first word would tell the time.',hint:'Which word tells the time: the first, or the second?'},
    {c:'hello-time',transfer:true,q:'You record a message that a friend will play at breakfast tomorrow. It is dark where you are now. Which greeting suits her best?',opts:[{t:'masaa al-khayr, as it is dark here',m:'hello-any'},'SabaaH al-khayr, as it will be morning for her',{t:'SabaaH an-noor, as noor means morning',m:'hello-word'}],a:1,why:'She will hear it in the morning. You greet first, so it is SabaaH al-khayr.',hint:'What time will it be when she listens?'}
  ],
  more:[
    {c:'hello-back',q:'A shopkeeper says “SabaaH al-khayr” to you. What is the usual Arabic answer?',opts:[{t:'shukran',m:'hello-thanks'},'SabaaH an-noor',{t:'no answer at all',m:'hello-silent'}],a:1,why:'“Morning of the good” is usually answered with “morning of the light”.'},
    {type:'fill',c:'hello-back',q:'Somebody gives you a glass of water. To say thank you in Arabic, you say ___.',bank:['shukran',{t:'an-noor',m:'hello-word'},'masaa'],a:'shukran',why:'Shukran means thank you. It is for presents and help, not for greetings.'},
    {c:'hello-time',q:'It is eight in the evening, and you are the first to speak. Which Arabic greeting do you use?',opts:['masaa al-khayr',{t:'SabaaH al-khayr',m:'hello-any'},{t:'SabaaH an-noor',m:'hello-word'}],a:0,why:'Masaa is the evening word, and al-khayr is for the person who speaks first.'},
    {c:'hello-time',q:'In “SabaaH al-khayr” and “SabaaH an-noor”, which word means morning?',opts:[{t:'noor',m:'hello-word'},{t:'khayr',m:'hello-word'},'SabaaH'],a:2,why:'SabaaH is morning. Khayr is good, and noor is light.'}
  ],
  recall:[
    {c:'hello-back',q:'Your neighbour calls “masaa al-khayr!” over the wall. What do you call back?',opts:['masaa an-noor!',{t:'shukran!',m:'hello-thanks'},{t:'Nothing, just listen',m:'hello-silent'}],a:0,why:'Evening of the good, evening of the light.',hint:'Good is answered with light.'},
    {c:'hello-time',q:'The sun has just come up, and you are the first to speak. What do you say?',opts:[{t:'masaa al-khayr',m:'hello-any'},{t:'masaa an-noor',m:'hello-word'},'SabaaH al-khayr'],a:2,why:'SabaaH is morning, and al-khayr is for the person who speaks first.',hint:'Which word means morning?'},
    {c:'hello-back',q:'You greet somebody first. She answers “SabaaH an-noor”. What did she give you?',opts:[{t:'Her thanks for a present',m:'hello-thanks'},'A morning of light','A name for the moon'],a:1,why:'An-noor means the light. She gave your greeting back, with a little more.',hint:'What does noor mean?'}
  ],
  gadget:{id:'helloBell',name:'Answering Bell',line:'It rings when somebody says a kind word to you, and it goes on ringing until you give one back.'},
  next:{beats:[
    {who:'rameen',face:'think',scene:'kitchen',say:'But who IS Widad?'},
    {who:'nabil',face:'smug',scene:'kitchen',say:'More toast?'},
    {who:'layth',face:'think',scene:'kitchen',say:'He did not answer. Amm Nabil never says anything that is not true. So when he smiles and offers toast, there is a secret.'},
    {who:'narrator',scene:'hall',fx:'thud',say:'The next morning a cart stops at the gate. A heavy box comes in, and it goes CLANK. There is one Arabic word on it, and nothing else.'}
  ],teaser:'Coming next: The Letter That Hides'}
});
})();
