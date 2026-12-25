/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Arabic.
   Planning notes (outside git): arabic-notes/PACK.md, PLAN.md, BRIEFING-WORLD1.md, SOURCES.md (every Arabic word, with its dictionary page). */
window.PACK={
  /* ---- identity ---- */
  subject:'Arabic',                     /* shown on the grown-ups page */
  syllabus:'a story-led first look that leads towards Cambridge IGCSE Arabic as a Foreign Language 0544; foundation coverage only',
  title:'Arabic',                       /* browser tab + og title */
  sign:['Welcome to','Moon House'],     /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'arabicLab_',               /* NEVER change after publishing */
  voiceLang:'en-GB',                    /* the story is in English. js/lab.js switches "Say it" off and keeps every Arabic word away from the English voice */
  wordsLabel:'Arabic words',
  openWorlds:true,                      /* every world's first chapter is open from the start */

  /* ---- the cast (Moon House: a made-up guest house beside a garden of date palms).
     nabil = teacher, rameen = asker, layth = riddler, mishmish the fennec fox (she) = pupil.
     widad is the World 1 GUEST: chapters 1 to 5 only her voice on the telephone (beats with radio:true), chapter 6 in person.
     voice = [pitch Hz, loudness]. ---- */
  cast:{
    nabil:{name:'Amm Nabil',art:'nabil',color:'#e6d2a8',voice:[130,.3],hold:'toast'},
    rameen:{name:'Rameen',art:'rameen',color:'#d9c6ee',voice:[300,.35],hold:'noteBook'},
    layth:{name:'Layth',art:'layth',color:'#b9dfcf',voice:[265,.35],hold:'dateBasket'},
    mishmish:{name:'Mishmish',art:'mishmish',color:'#ffd3a3',voice:[520,.3],small:true,sfx:'pop'},
    widad:{name:'Widad',art:'widad',color:'#f0bcb4',voice:[215,.3],hold:'bigSpoon'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'nabil',asker:'rameen',pupil:'mishmish',riddler:'layth'},
  avatars:['rameen','layth','mishmish'],/* buddies on the "Who is exploring?" screen */
  /* everything inside x 226..574: that is all a tall phone shows. Mishmish sits on the floor at the left */
  stage:{
    people:{rameen:[316,.84],nabil:[414,.96],layth:[512,.89]},
    small:{mishmish:[254,336,.5]},
    withGuest:{people:{rameen:[298,.62],nabil:[368,.74],layth:[439,.66]},small:{mishmish:[249,336,.38]},guest:[512,.74]}
  },
  scene:'hall',                         /* the home scene; chapters and beats move elsewhere with scene:'kitchen', 'doors', 'sunRoom', 'gate' (js/art-pack.js) */

  /* ---- worlds: one crate each on the bench. Later worlds are added to this list, never renumbered. ---- */
  worlds:[
    {id:'w1',name:'Moon House',prop:'oldPhone',serial:'The Case of the Crackly Telephone'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Breakfast is ready. I do not call it burnt. I call it very finished.','Ah, {name}! The telephone has been very quiet. That means it is about to ring.','Come in, {name}. If you hear something strange, it was probably Mishmish. Pick a crate!'],
    soon:['That room is still being swept.','Not ready yet. Mishmish says she heard it is.'],
    riddleCrate:'Layth’s Riddles',
    riddleIntro:['Layth stops his bicycle. “A riddle first. Then the dates.”','Layth has written a riddle on a date box. “Read it slowly.”'],
    riddleOpen:'Layth leans on the garden wall. Riddle time! Think before you answer.',
    riddleDone:'Layth gives you the biggest date in the basket. “Well done.”',
    riddleStep:'Layth rings his bicycle bell. The story can begin!',
    confHint:'Good listeners say how sure they are.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are.',
    gadgetTitle:'A new thing for your shelf!',
    gadgetBtn:'Put it on the shelf ➤',
    askWho:'someone who speaks Arabic'
  },

  /* ---- the home-language helper on word cards: OFF (rule for every lab) ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'Arabic is a story-led first look at Arabic for complete beginners aged 8 to 12: greetings and their answers, letters that change shape, long and short sounds, light and heavy sounds, the word for “the”, and families of words built on three letters. It leads towards IGCSE Arabic as a Foreign Language, but this is a foundation only. It is not full syllabus coverage, not exam practice, and it makes no claim to make a child exam-ready. It teaches everyday Modern Standard Arabic, the Arabic of books, news and signs. At home, people in each country speak their own kind of Arabic. There are no verses, prayers or religious teaching in this app. Every word was checked against a dictionary, but no Arabic teacher has read the app yet. There is no Arabic voice: most devices have none, or a wrong one, so the “Read” button reads the English and says “this word” for each Arabic word. Sounds are learned by ear: please find somebody who speaks Arabic to say the words with your child. Moon House and everyone in it are made up.',links:[]},

  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/arabic/'},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas']
};
