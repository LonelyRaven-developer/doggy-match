(() => {
  "use strict";
  const $=id=>document.getElementById(id),canvas=$("board"),ctx=canvas.getContext("2d");
  const tr={
    ru:{
      title:"Щенячья вечеринка!",subtitle:"Собирай щенков и создавай мощные комбо.",
      campaign:"Приключение",selectLevel:"Выбор уровня",levelsTitle:"Уровни",
      dailyChallenge:"Испытание дня",dailyBadgeNew:"НОВОЕ",dailyBadgeDone:"✓ ГОТОВО",
      dailyRewardShort:"Подарок",themesShort:"Стиль",leaderShort:"Топ",
      completedCount:"Пройдено: {done} / {total}",
      levelAria:"Уровень {n}",lockedAria:"Уровень {n} — закрыт",starsAria:"звёзд: {s} из 3",
      blitz:"На время · 60 сек",leaderboard:"Топ игроков",
      best:"Рекорд",blitzBest:"Блиц",blitzRecord:"Рекорд блица",stars:"Звёзды",moves:"Ходы",time:"Время",
      paw:"Лапка",whistle:"Свисток",bomb:"Мяч-бомба",pause:"Пауза",
      music:"Музыка",sound:"Звуки",help:"Комбо",
      moreMoves:"+5 ходов за рекламу",paused:"Пауза",resume:"Продолжить",
      menu:"Главное меню",close:"Закрыть",levelsTab:"Уровни",blitzTab:"На время",
      goal:"Цель",collect:"Собери собак",clean:"Очисти следы",bones:"Доставь косточки вниз",
      score:"Набери очки",blitzGoalBanner:"Набери максимум очков за 60 сек!",
      win:"Уровень пройден!",dailyWin:"Испытание пройдено!",lose:"Попробуем ещё?",timeUp:"Время вышло!",
      dailyBonusGot:"Награда дня: +1 🐾, +1 📯, +1 💣!",
      dailyBonusAlready:"Награда за сегодня уже получена",
      combo:"ГАВ-КОМБО!",superCombo:"СУПЕР-КОМБО!",bonusBanner:"БОНУС!",
      feverIdle:"ГАВ-ДРАЙВ",feverBanner:"ГАВ-ДРАЙВ x2!",
      stripeBanner:"ПОЛОСАТАЯ!",bombBanner:"БОМБА!",rainbowBanner:"РАДУГА!",
      noMoves:"Нет ходов — перемешиваем!",adTime:"+15 секунд за рекламу",reward:"Награда получена!",
      adCancelled:"Реклама не досмотрена — награда не получена",
      secondChanceTitle:"Почти получилось!",
      secondChanceMovesDesc:"Ходы закончились! Добавь ещё 5 ходов и добей цель.",
      secondChanceTimeDesc:"Время вышло! Добавь ещё 15 секунд и побей рекорд.",
      secondChanceSkip:"Нет, завершить",
      needSelect:"Выбери клетку",invalidBoosterTarget:"Выбери фишку или ящик",
      getBoosterAd:"+1 за рекламу",boosterGot:"+1 «{name}» получено!",
      noBooster:"Бустер закончился",next:"Продолжить",again:"Ещё раз",record:"Рекорд",
      level:"Уровень",goalDone:"Цель выполнена!",
      helpTitle:"Шпаргалка комбо",
      helpStripeTitle:"4 в ряд → Полосатая",helpStripeDesc:"Очищает всю строку или столбец.",
      helpBombTitle:"Угол Г / Т (5) → Бомба",helpBombDesc:"Взрывает область 3×3 вокруг себя.",
      helpRainbowTitle:"5 в линию → Радужная лапка",helpRainbowDesc:"Убирает всех собак выбранной породы.",
      helpSuperTip:"Поменяй две спецфишки местами — получится Супер-комбо!",
      gotIt:"Понятно!",
      dailyRewardTitle:"Подарок дня",
      dailyRewardReady:"Заходи каждый день и забирай бустеры! Серия: день {day} из 7.",
      dailyRewardClaimed:"Сегодняшний подарок уже получен! Возвращайся завтра (серия: {day}/7).",
      dayShort:"День {n}",claim:"Забрать подарок",claimedBtn:"Получено ✓",
      starChestTitle:"Сундук звёзд",
      starChestReady:"Сундук готов! Открывай и забирай бесплатные бустеры (доступно: {n}).",
      starChestNeed:"Набери ещё {need} ★ в «Приключении», чтобы открыть следующий сундук.",
      starChestPreview:"Внутри: {reward}",openChest:"Открыть сундук",chestOpened:"Сундук открыт: {reward}!",
      chestReadyShort:"Открыть!",
      themesTitle:"Парк и стиль",themesStarsHint:"У тебя {stars} ★ — открывай новые темы и аксессуары!",
      parkThemeLabel:"Тема парка",accessoryLabel:"Аксессуары щенков",
      themeMeadow:"Лужайка",themeBeach:"Пляж",themeAutumn:"Осень",themeWinter:"Зима",
      accNone:"Без всего",accBandana:"Бандана",accGlasses:"Очки",accBeanie:"Шапочка",
      selectedLabel:"Выбрано ✓",unlockedLabel:"Открыто",needStarsLabel:"Нужно {n} ★",
      needMoreStarsToast:"Нужно {n} ★ для открытия"
    },
    en:{
      title:"Puppy Party!",subtitle:"Match adorable pups and make pawsome combos.",
      campaign:"Adventure",selectLevel:"Select level",levelsTitle:"Levels",
      dailyChallenge:"Daily Challenge",dailyBadgeNew:"NEW",dailyBadgeDone:"✓ DONE",
      dailyRewardShort:"Gift",themesShort:"Style",leaderShort:"Top",
      completedCount:"Completed: {done} / {total}",
      levelAria:"Level {n}",lockedAria:"Level {n} — locked",starsAria:"stars: {s} of 3",
      blitz:"Time Attack · 60 sec",leaderboard:"Top Players",
      best:"Best score",blitzBest:"Blitz",blitzRecord:"Blitz record",stars:"Stars",moves:"Moves",time:"Time",
      paw:"Paw",whistle:"Whistle",bomb:"Ball bomb",pause:"Pause",
      music:"Music",sound:"Sound",help:"Combos",
      moreMoves:"+5 moves for ad",paused:"Paused",resume:"Resume",
      menu:"Main menu",close:"Close",levelsTab:"Levels",blitzTab:"Time Attack",
      goal:"Goal",collect:"Collect pups",clean:"Clear paw prints",bones:"Drop bones to the bottom",
      score:"Score points",blitzGoalBanner:"Score as many points as you can in 60s!",
      win:"Level complete!",dailyWin:"Daily complete!",lose:"Try again?",timeUp:"Time's up!",
      dailyBonusGot:"Daily reward: +1 🐾, +1 📯, +1 💣!",
      dailyBonusAlready:"Today's reward already claimed",
      combo:"PAWSOME COMBO!",superCombo:"SUPER COMBO!",bonusBanner:"BONUS!",
      feverIdle:"PAW FEVER",feverBanner:"PAW FEVER x2!",
      stripeBanner:"STRIPE!",bombBanner:"BOOM!",rainbowBanner:"RAINBOW!",
      noMoves:"No moves — shuffling!",adTime:"+15 sec for ad",reward:"Reward received!",
      adCancelled:"Ad not completed — no reward granted",
      secondChanceTitle:"Almost there!",
      secondChanceMovesDesc:"Out of moves! Add 5 more moves to finish the goal.",
      secondChanceTimeDesc:"Time's up! Add 15 more seconds to beat your record.",
      secondChanceSkip:"No, finish",
      needSelect:"Choose a tile",invalidBoosterTarget:"Choose a pup or crate",
      getBoosterAd:"+1 for ad",boosterGot:"+1 {name} received!",
      noBooster:"No boosters left",next:"Continue",again:"Play again",record:"Record",
      level:"Level",goalDone:"Goal complete!",
      helpTitle:"Combo Guide",
      helpStripeTitle:"4 in a row → Stripe",helpStripeDesc:"Clears an entire row or column.",
      helpBombTitle:"L / T shape (5) → Bomb",helpBombDesc:"Blasts a 3×3 area around it.",
      helpRainbowTitle:"5 in a line → Rainbow Paw",helpRainbowDesc:"Clears all pups of the swapped breed.",
      helpSuperTip:"Swap two special tiles together for a Super Combo!",
      gotIt:"Got it!",
      dailyRewardTitle:"Daily Gift",
      dailyRewardReady:"Log in daily for free boosters! Streak: day {day} of 7.",
      dailyRewardClaimed:"Today's gift is claimed! Come back tomorrow (streak: {day}/7).",
      dayShort:"Day {n}",claim:"Claim gift",claimedBtn:"Claimed ✓",
      starChestTitle:"Star Chest",
      starChestReady:"Chest is ready! Open it for free boosters (available: {n}).",
      starChestNeed:"Earn {need} more ★ in Adventure to unlock the next chest.",
      starChestPreview:"Inside: {reward}",openChest:"Open chest",chestOpened:"Chest opened: {reward}!",
      chestReadyShort:"Open!",
      themesTitle:"Park & Style",themesStarsHint:"You have {stars} ★ — unlock new themes and accessories!",
      parkThemeLabel:"Park Theme",accessoryLabel:"Puppy Accessory",
      themeMeadow:"Meadow",themeBeach:"Beach",themeAutumn:"Autumn",themeWinter:"Winter",
      accNone:"Classic",accBandana:"Bandana",accGlasses:"Sunglasses",accBeanie:"Beanie",
      selectedLabel:"Equipped ✓",unlockedLabel:"Unlocked",needStarsLabel:"Need {n} ★",
      needMoreStarsToast:"Collect {n} ★ to unlock"
    }
  };

  const ALL_SCREENS=[
    "home","gameScreen","pauseScreen","secondChanceScreen","resultScreen",
    "levelsScreen","helpScreen","dailyRewardScreen","starChestScreen","themesScreen","leaderScreen"
  ];
  const BOARD_THEMES={
    meadow:{bg:"rgba(216,239,197,.42)",light:"#d4edc4",dark:"#c8e7b6",meta:"#fff0d9",swatch:"linear-gradient(135deg,#fff0d9,#c8e7b6)",emoji:"🌿",stars:0,nameKey:"themeMeadow"},
    beach:{bg:"rgba(244,228,188,.48)",light:"#f7ebc8",dark:"#ecd9a8",meta:"#e5f7ff",swatch:"linear-gradient(135deg,#dff6ff,#ffe4a8)",emoji:"🏖️",stars:15,nameKey:"themeBeach"},
    autumn:{bg:"rgba(243,213,178,.48)",light:"#f6ddc0",dark:"#ebcaa3",meta:"#fcead4",swatch:"linear-gradient(135deg,#fbe2c1,#f0b37e)",emoji:"🍁",stars:35,nameKey:"themeAutumn"},
    winter:{bg:"rgba(216,236,251,.52)",light:"#e3f2fd",dark:"#cde5f7",meta:"#e8f4ff",swatch:"linear-gradient(135deg,#ffffff,#bcdcf9)",emoji:"❄️",stars:60,nameKey:"themeWinter"}
  };
  const ACCESSORIES=[
    {id:"none",stars:0,nameKey:"accNone"},
    {id:"bandana",stars:10,nameKey:"accBandana"},
    {id:"glasses",stars:25,nameKey:"accGlasses"},
    {id:"beanie",stars:45,nameKey:"accBeanie"}
  ];
  const DAILY_REWARDS=[
    {icon:"🐾",label:"+1",grant:{paw:1}},
    {icon:"📯",label:"+1",grant:{whistle:1}},
    {icon:"💣",label:"+1",grant:{bomb:1}},
    {icon:"🐾",label:"+2",grant:{paw:2}},
    {icon:"📯",label:"+2",grant:{whistle:2}},
    {icon:"💣",label:"+2",grant:{bomb:2}},
    {icon:"🎁",label:"🐾+1 📯+1 💣+1",grant:{paw:1,whistle:1,bomb:1}}
  ];
  const CHEST_REWARDS=[
    {paw:1,whistle:1},
    {bomb:1,paw:1},
    {paw:1,whistle:1,bomb:1}
  ];
  const STARS_PER_CHEST=10;

  const RAY_COLORS=["#ff6a00","#009dff","#e6a800","#00bfa5","#8c38ff","#ff2e88"];
  const ICE_COLORS=["#d9f9ff","#8ad9ff","#4ab5f0","#fff"];
  const WOOD_COLORS=["#e3a966","#c48241","#8c5223","#5d3214"];
  const DIRT_COLORS=["#b87c47","#87532c","#5c3518","#9c6438"];
  const GOLD_COLORS=["#fff6b8","#ffd64a","#f4a928","#fff"];

  let lang="ru",board=[],rows=8,cols=8,cell=0,score=0,moves=25,level=1,mode="campaign",seconds=60,timer=null;
  let paused=false,selected=null,boost=null,drag=null,usedTimeAd=false,usedSecondChance=false,secondChanceOpen=false;
  let busy=false,bonusRunning=false,adActive=false,shake=0;
  let particles=[],debris=[],popping=[],effects=[],floats=[],hint=null;
  let lastInput=Date.now(),finished=false,lastResultWin=false,lastFrame=performance.now();
  let feverCharge=0,feverActive=false,feverTimer=0,lastMatchAt=0;
  let goalState={collected:0,cleaned:0,bones:0,pendingBones:0},levelConfig=null;
  let helpReturnState=null,goalBannerTimer=null,firstHintTimer=null;
  const TYPES=6;
  const FEVER_DURATION=7.5;
  const trn=k=>tr[lang][k]||tr.en[k]||k;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));

  function todayKey(){
    if(typeof window.getTodayKey==="function")return window.getTodayKey();
    const d=new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  }
  function yesterdayKey(){
    const d=new Date();
    d.setDate(d.getDate()-1);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  }
  async function waitActive(ms){
    let elapsed=0,last=performance.now();
    while(elapsed<ms){
      if(finished)return false;
      await wait(25);
      const now=performance.now();
      if(!paused&&!adActive&&!document.hidden)elapsed+=(now-last);
      last=now;
    }
    return !finished;
  }
  const totalLevels=()=>Array.isArray(window.Levels)&&window.Levels.length?window.Levels.length:100;
  const getMaxUnlockedLevel=()=>Math.max(1,Math.min(totalLevels(),Number(Platform.data.level)||1));
  const getLevelStars=n=>Math.max(0,Math.min(3,Number(Platform.data.starsByLevel?.[n])||0));
  const getTotalStars=()=>Object.values(Platform.data.starsByLevel||{}).reduce((a,b)=>a+(Number(b)||0),0);
  const isLevelUnlocked=n=>n>=1&&n<=totalLevels()&&(n<=getMaxUnlockedLevel()||getLevelStars(n)>0);
  const isActiveGameplay=()=>!paused&&!finished&&!secondChanceOpen&&!$("gameScreen").classList.contains("hidden")&&$("helpScreen").classList.contains("hidden");
  const isGoalMode=()=>mode==="campaign"||mode==="daily";
  const easeOutCubic=t=>1-Math.pow(1-t,3);
  const easeOutBounce=t=>{
    if(t<0.75){const u=t/0.75;return u*u;}
    const u=(t-0.75)/0.25;return 1-Math.sin(u*Math.PI)*0.08;
  };
  function tween(ms,fn){
    return new Promise(resolve=>{
      const start=performance.now();
      function step(now){
        const p=Math.min(1,(now-start)/ms);
        fn(p);
        if(p<1)requestAnimationFrame(step);
        else resolve();
      }
      requestAnimationFrame(step);
    });
  }
  function formatReward(grant){
    const parts=[];
    if(grant.paw)parts.push(`+${grant.paw} 🐾`);
    if(grant.whistle)parts.push(`+${grant.whistle} 📯`);
    if(grant.bomb)parts.push(`+${grant.bomb} 💣`);
    return parts.join(", ");
  }
  function grantBoosters(grant){
    for(const key of ["paw","whistle","bomb"]){
      if(grant[key])Platform.data.boosters[key]=(Number(Platform.data.boosters[key])||0)+grant[key];
    }
  }
  function applyTheme(themeId){
    const key=BOARD_THEMES[themeId]?themeId:"meadow";
    document.body.dataset.theme=key;
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute("content",BOARD_THEMES[key].meta);
  }
  function getActiveBoardTheme(){
    return BOARD_THEMES[Platform.data.theme]||BOARD_THEMES.meadow;
  }
  function addScore(pts){
    const mult=(mode==="blitz"&&feverActive)?2:1;
    score+=Math.round(pts*mult);
  }
  function chargeFever(amount){
    if(mode!=="blitz"||finished)return;
    lastMatchAt=performance.now();
    if(feverActive){
      feverTimer=Math.min(FEVER_DURATION+.5,feverTimer+.55);
      return;
    }
    feverCharge=Math.min(100,feverCharge+amount);
    if(feverCharge>=100){
      feverActive=true;
      feverCharge=100;
      feverTimer=FEVER_DURATION;
      AudioFX.fever();
      showComboBanner(trn("feverBanner"));
      shake=Math.max(shake,6);
      updateFeverUi();
    }
  }
  function updateFeverUi(){
    const bar=$("feverBar"),fillEl=$("feverFill"),label=$("feverLabel"),wrap=canvas.parentElement;
    const showBar=mode==="blitz";
    if(bar)bar.classList.toggle("hidden",!showBar);
    if(!showBar){
      if(wrap)wrap.classList.remove("fever");
      return;
    }
    const pct=feverActive?Math.max(0,Math.min(100,(feverTimer/FEVER_DURATION)*100)):Math.max(0,Math.min(100,feverCharge));
    if(fillEl)fillEl.style.width=`${pct.toFixed(1)}%`;
    if(bar)bar.classList.toggle("active",feverActive);
    if(wrap)wrap.classList.toggle("fever",feverActive);
    if(label){
      const secSuffix=lang==="ru"?"с":"s";
      label.textContent=feverActive?`${trn("feverBanner")} · ${feverTimer.toFixed(1)}${secSuffix}`:trn("feverIdle");
    }
  }
  function updateTimerUrgency(){
    const box=$("timerBox");
    if(!box)return;
    box.classList.toggle("urgent",mode==="blitz"&&seconds<=10&&seconds>0&&!finished);
  }
  function resetIdle(){
    clearTimeout(firstHintTimer);
    firstHintTimer=null;
    lastInput=Date.now();
    hint=null;
  }
  function show(id,keepGameBehind=false){
    ALL_SCREENS.forEach(x=>{
      const el=$(x);
      if(!el)return;
      const shouldShow=x===id||(keepGameBehind&&x==="gameScreen");
      el.classList.toggle("hidden",!shouldShow);
    });
  }
  function toast(s){const el=$("toast");el.textContent=s;el.style.opacity=1;clearTimeout(toast._t);toast._t=setTimeout(()=>el.style.opacity=0,1750);}
  function showComboBanner(text){
    const el=$("comboText");if(!el)return;
    el.textContent=text;
    el.classList.remove("show");
    void el.offsetWidth;
    el.classList.add("show");
  }
  function showStartGoalBanner(){
    const banner=$("goalBanner"),iconEl=$("goalBannerIcon"),titleEl=$("goalBannerTitle"),subEl=$("goalBannerSub");
    if(!banner||!titleEl||!subEl)return;
    clearTimeout(goalBannerTimer);
    if(mode==="blitz"){
      titleEl.textContent=trn("blitz");
      subEl.textContent=trn("blitzGoalBanner");
      const icon=Sprites.iconUrl("score");
      if(iconEl&&icon){iconEl.src=icon;iconEl.classList.remove("hidden");}
    }else{
      const g=goalProgress();
      titleEl.textContent=mode==="daily"?trn("dailyChallenge"):`${trn("level")} ${level}`;
      subEl.textContent=g.target?`${g.label}: ${g.target.toLocaleString()}`:g.label;
      const icon=g.icon||Sprites.iconUrl("score");
      if(iconEl&&icon){iconEl.src=icon;iconEl.classList.remove("hidden");}
      else if(iconEl)iconEl.classList.add("hidden");
    }
    banner.classList.remove("hidden","show");
    void banner.offsetWidth;
    banner.classList.add("show");
    goalBannerTimer=setTimeout(()=>{
      banner.classList.remove("show");
      banner.classList.add("hidden");
    },1600);
  }

  function makeCell(tile=null){return {tile,dirt:0,kennel:0,ice:0,bone:false,boneOy:0,hole:false};}
  function makeTile(type,special=0,oy=0){return {type,special,ox:0,oy,nextBlinkAt:0,blinkEnd:0};}
  function randomType(){return Math.floor(Math.random()*TYPES);}
  function addBeam(x,y,axis){effects.push({kind:axis==="h"?"beamH":"beamV",x,y,t:0,dur:.34});}
  function addWave(x,y,radius=2.15,color="#ffe082"){effects.push({kind:"wave",x,y,radius,color,t:0,dur:.38});}
  function addRay(x1,y1,x2,y2,color="#ffcc00"){effects.push({kind:"ray",x1,y1,x2,y2,color,seed:Math.random()*100,t:0,dur:.62});}
  function addFloat(x,y,text,color="#fff",size=18){floats.push({x:(x+.5)*cell,y:(y+.42)*cell,text,color,size,life:1,dur:.85});}
  function addParticle(x,y,char="✦",color="#fff"){particles.push({x:(x+.5)*cell,y:(y+.5)*cell,life:1,size:15+Math.random()*9,char,color});}

  function pushDebris(item){
    if(debris.length>140)debris.shift();
    debris.push(item);
  }
  function spawnIceShards(x,y){
    const cx=(x+.5)*cell,cy=(y+.5)*cell;
    for(let i=0;i<8;i++){
      const ang=Math.random()*Math.PI*2;
      const spd=(70+Math.random()*135)*(cell/60);
      pushDebris({
        shape:"shard",
        x:cx+(Math.random()-.5)*cell*.4,
        y:cy+(Math.random()-.5)*cell*.4,
        vx:Math.cos(ang)*spd,
        vy:Math.sin(ang)*spd-55,
        g:360,
        size:(5+Math.random()*6)*(cell/60),
        rot:Math.random()*Math.PI*2,
        vrot:(Math.random()-.5)*11,
        color:ICE_COLORS[i%ICE_COLORS.length],
        stroke:"#2782bd",
        life:1,dur:.52+Math.random()*.2
      });
    }
  }
  function spawnWoodSplinters(x,y,heavy=false){
    const cx=(x+.5)*cell,cy=(y+.5)*cell;
    const count=heavy?10:6;
    for(let i=0;i<count;i++){
      const ang=Math.random()*Math.PI*2;
      const spd=(60+Math.random()*140)*(cell/60);
      pushDebris({
        shape:"plank",
        x:cx+(Math.random()-.5)*cell*.45,
        y:cy+(Math.random()-.5)*cell*.4,
        vx:Math.cos(ang)*spd,
        vy:Math.sin(ang)*spd-80,
        g:440,
        size:(7+Math.random()*6)*(cell/60),
        rot:Math.random()*Math.PI*2,
        vrot:(Math.random()-.5)*14,
        color:WOOD_COLORS[i%WOOD_COLORS.length],
        stroke:"#3d1e0a",
        life:1,dur:.55+Math.random()*.22
      });
    }
  }
  function spawnDirtSplash(x,y){
    const cx=(x+.5)*cell,cy=(y+.5)*cell;
    for(let i=0;i<8;i++){
      const ang=Math.random()*Math.PI*2;
      const spd=(50+Math.random()*115)*(cell/60);
      pushDebris({
        shape:"drop",
        x:cx+(Math.random()-.5)*cell*.45,
        y:cy+(Math.random()-.5)*cell*.35,
        vx:Math.cos(ang)*spd,
        vy:Math.sin(ang)*spd-65,
        g:390,
        size:(3.8+Math.random()*4.2)*(cell/60),
        rot:0,vrot:0,
        color:DIRT_COLORS[i%DIRT_COLORS.length],
        stroke:"#3f220e",
        life:1,dur:.48+Math.random()*.18
      });
    }
  }
  function spawnBoneBurst(x,y){
    const cx=(x+.5)*cell,cy=(y+.6)*cell;
    for(let i=0;i<10;i++){
      const ang=-Math.PI*.9+Math.random()*Math.PI*.8;
      const spd=(75+Math.random()*120)*(cell/60);
      pushDebris({
        shape:"spark",
        x:cx+(Math.random()-.5)*cell*.35,
        y:cy,
        vx:Math.cos(ang)*spd,
        vy:Math.sin(ang)*spd-40,
        g:240,
        size:(5+Math.random()*5)*(cell/60),
        rot:Math.random()*Math.PI,
        vrot:(Math.random()-.5)*8,
        color:GOLD_COLORS[i%GOLD_COLORS.length],
        stroke:"#a36818",
        life:1,dur:.65+Math.random()*.2
      });
    }
  }
  function spawnTileDrops(x,y,color){
    const cx=(x+.5)*cell,cy=(y+.5)*cell;
    for(let i=0;i<3;i++){
      const ang=Math.random()*Math.PI*2;
      const spd=(45+Math.random()*95)*(cell/60);
      pushDebris({
        shape:"drop",
        x:cx,y:cy,
        vx:Math.cos(ang)*spd,
        vy:Math.sin(ang)*spd-50,
        g:300,
        size:(3.2+Math.random()*2.8)*(cell/60),
        rot:0,vrot:0,
        color,stroke:"",
        life:1,dur:.38+Math.random()*.15
      });
    }
  }

  function nextPlayableUp(x,startY){
    let y=startY;
    while(y>=0&&board[y]?.[x]?.hole)y--;
    return y;
  }
  function topPlayableRow(x){
    for(let y=0;y<rows;y++)if(!board[y][x].hole)return y;
    return -1;
  }
  function bottomPlayableRow(x){
    for(let y=rows-1;y>=0;y--)if(!board[y][x].hole)return y;
    return -1;
  }
  function countActiveBones(){
    let n=0;
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(board[y][x].bone)n++;
    return n;
  }
  function columnHasKennel(x){
    for(let y=0;y<rows;y++)if(!board[y][x].hole&&board[y][x].kennel)return true;
    return false;
  }
  function getBoneSpawnCandidates(){
    const cfgCols=Array.isArray(levelConfig?.boneCols)&&levelConfig.boneCols.length
      ? levelConfig.boneCols
      : [1,4,6,2,5,3,0,7];
    const order=[...new Set([...cfgCols,1,4,6,2,5,3,0,7])];
    const valid=[];
    for(const x of order){
      if(x<0||x>=cols)continue;
      const ty=topPlayableRow(x);
      const by=bottomPlayableRow(x);
      if(ty<0||by<=ty)continue;
      const topCell=board[ty][x];
      if(!topCell.kennel&&!topCell.bone)valid.push({x,ty,hasKennel:columnHasKennel(x)});
    }
    const clean=valid.filter(v=>!v.hasKennel);
    return clean.length?clean:valid;
  }
  function fillRandomTilesNoMatches(){
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const c=board[y][x];
      if(c.hole||c.kennel){c.tile=null;continue;}
      let v,tries=0;
      do{
        v=randomType();tries++;
      }while(tries<25&&(
        (x>1&&board[y][x-1].tile?.type===v&&board[y][x-2].tile?.type===v)||
        (y>1&&board[y-1][x].tile?.type===v&&board[y-2][x].tile?.type===v)
      ));
      c.tile=makeTile(v,0);
    }
  }
  function initBoard(){
    board=Array.from({length:rows},()=>Array.from({length:cols},()=>makeCell()));
    if(isGoalMode()&&Array.isArray(levelConfig?.holes)){
      for(const h of levelConfig.holes){
        const c=board[h.y]?.[h.x];
        if(c)c.hole=true;
      }
    }
    if(isGoalMode()&&Array.isArray(levelConfig?.blockers)){
      for(const b of levelConfig.blockers){
        const c=board[b.y]?.[b.x];
        if(!c||c.hole)continue;
        if(b.kind==="dirt")c.dirt=1;
        if(b.kind==="kennel")c.kennel=b.hp;
        if(b.kind==="ice")c.ice=1;
      }
    }
    for(let attempt=0;attempt<12;attempt++){
      fillRandomTilesNoMatches();
      if(hasMoves())break;
    }
    goalState.pendingBones=0;
    if(isGoalMode()&&levelConfig?.goal==="bones"){
      const candidates=getBoneSpawnCandidates();
      const initialTarget=Math.min(3,levelConfig.boneCount);
      let placed=0;
      for(const slot of candidates){
        if(placed>=initialTarget)break;
        board[slot.ty][slot.x].bone=true;
        placed++;
      }
      goalState.pendingBones=Math.max(0,levelConfig.boneCount-placed);
    }
  }
  function resize(){
    const dpr=Math.min(window.devicePixelRatio||1,2),wrap=canvas.parentElement;
    const r=wrap.getBoundingClientRect();
    const side=Math.max(1,Math.floor(Math.min(r.width||wrap.clientWidth||320,r.height||r.width||320)));
    canvas.style.width="100%";canvas.style.height="100%";
    canvas.width=Math.max(1,Math.floor(side*dpr));canvas.height=Math.max(1,Math.floor(side*dpr));
    ctx.setTransform(dpr,0,0,dpr,0,0);cell=side/cols;Sprites.build(128);
  }
  function isHintCell(x,y){return !!hint&&((hint[0].x===x&&hint[0].y===y)||(hint[1].x===x&&hint[1].y===y));}
  function drawDebris(dt){
    for(const d of debris){
      d.life-=dt/d.dur;
      if(d.life<=0)continue;
      d.vy+=d.g*dt;
      d.x+=d.vx*dt;
      d.y+=d.vy*dt;
      d.rot+=d.vrot*dt;
      ctx.save();
      ctx.globalAlpha=Math.max(0,Math.min(1,d.life*1.35));
      ctx.translate(d.x,d.y);
      ctx.rotate(d.rot);
      if(d.shape==="shard"){
        ctx.fillStyle=d.color;
        ctx.beginPath();
        ctx.moveTo(0,-d.size);
        ctx.lineTo(d.size*.62,0);
        ctx.lineTo(0,d.size*.82);
        ctx.lineTo(-d.size*.52,.1*d.size);
        ctx.closePath();
        ctx.fill();
        if(d.stroke){ctx.strokeStyle=d.stroke;ctx.lineWidth=1.1;ctx.stroke();}
      }else if(d.shape==="plank"){
        ctx.fillStyle=d.color;
        ctx.beginPath();ctx.roundRect(-d.size*.9,-d.size*.32,d.size*1.8,d.size*.64,1.5);ctx.fill();
        if(d.stroke){ctx.strokeStyle=d.stroke;ctx.lineWidth=1.1;ctx.stroke();}
      }else if(d.shape==="spark"){
        ctx.fillStyle=d.color;
        ctx.beginPath();
        for(let i=0;i<8;i++){
          const r=i%2===0?d.size:d.size*.36;
          const a=i*Math.PI/4;
          const px=Math.cos(a)*r,py=Math.sin(a)*r;
          if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
        }
        ctx.closePath();ctx.fill();
        if(d.stroke){ctx.strokeStyle=d.stroke;ctx.lineWidth=.9;ctx.stroke();}
      }else{
        ctx.fillStyle=d.color;
        ctx.beginPath();ctx.arc(0,0,d.size,0,Math.PI*2);ctx.fill();
        if(d.stroke){ctx.strokeStyle=d.stroke;ctx.lineWidth=.9;ctx.stroke();}
      }
      ctx.restore();
    }
    debris=debris.filter(d=>d.life>0);
  }
  function drawEffects(w,h,dt){
    let maxRayVis=0;
    for(const e of effects){
      if(e.kind==="ray"){
        const vis=e.t<.55?1:Math.max(0,1-(e.t-.55)/.45);
        if(vis>maxRayVis)maxRayVis=vis;
      }
    }
    if(maxRayVis>0){
      ctx.save();
      ctx.fillStyle=`rgba(34,18,62,${.3*maxRayVis})`;
      ctx.fillRect(0,0,w,h);
      ctx.restore();
    }
    for(const e of effects){
      e.t+=dt/e.dur;
      if(e.t>=1)continue;
      const alpha=Math.max(0,1-e.t);
      if(e.kind==="beamH"){
        const y=(e.y+.5)*cell,thick=cell*.72*(1-e.t*.65);
        ctx.save();ctx.globalAlpha=alpha;
        const grad=ctx.createLinearGradient(0,y-thick/2,0,y+thick/2);
        grad.addColorStop(0,"rgba(255,214,74,0)");
        grad.addColorStop(.5,"rgba(255,255,255,.95)");
        grad.addColorStop(1,"rgba(255,214,74,0)");
        ctx.fillStyle=grad;ctx.fillRect(0,y-thick/2,w,thick);
        const core=Math.max(2,cell*.16*(1-e.t*.5));
        ctx.fillStyle="#fff";ctx.fillRect(0,y-core/2,w,core);
        const cx=(e.x+.5)*cell,travel=Math.max(cx,w-cx)*easeOutCubic(e.t);
        const cr=cell*.22*(1-e.t*.5);
        ctx.beginPath();ctx.arc(cx-travel,y,cr,0,Math.PI*2);ctx.arc(cx+travel,y,cr,0,Math.PI*2);ctx.fill();
        ctx.restore();
      }else if(e.kind==="beamV"){
        const x=(e.x+.5)*cell,thick=cell*.72*(1-e.t*.65);
        ctx.save();ctx.globalAlpha=alpha;
        const grad=ctx.createLinearGradient(x-thick/2,0,x+thick/2,0);
        grad.addColorStop(0,"rgba(255,214,74,0)");
        grad.addColorStop(.5,"rgba(255,255,255,.95)");
        grad.addColorStop(1,"rgba(255,214,74,0)");
        ctx.fillStyle=grad;ctx.fillRect(x-thick/2,0,thick,h);
        const core=Math.max(2,cell*.16*(1-e.t*.5));
        ctx.fillStyle="#fff";ctx.fillRect(x-core/2,0,core,h);
        const cy=(e.y+.5)*cell,travel=Math.max(cy,h-cy)*easeOutCubic(e.t);
        const cr=cell*.22*(1-e.t*.5);
        ctx.beginPath();ctx.arc(x,cy-travel,cr,0,Math.PI*2);ctx.arc(x,cy+travel,cr,0,Math.PI*2);ctx.fill();
        ctx.restore();
      }else if(e.kind==="wave"){
        const cx=(e.x+.5)*cell,cy=(e.y+.5)*cell;
        const r=cell*(.25+e.radius*easeOutCubic(e.t));
        ctx.save();ctx.globalAlpha=alpha;
        const grad=ctx.createRadialGradient(cx,cy,r*.1,cx,cy,r);
        grad.addColorStop(0,"rgba(255,245,190,.65)");
        grad.addColorStop(.7,"rgba(255,140,66,.35)");
        grad.addColorStop(1,"rgba(255,107,53,0)");
        ctx.fillStyle=grad;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
        ctx.strokeStyle=e.color||"#fff4c2";
        ctx.lineWidth=Math.max(2,cell*.16*(1-e.t));
        ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke();
        ctx.restore();
      }else if(e.kind==="ray"){
        const vis=e.t<.55?1:Math.max(0,1-(e.t-.55)/.45);
        const widthScale=1-e.t*.3;
        const x1=(e.x1+.5)*cell,y1=(e.y1+.5)*cell;
        const x2=(e.x2+.5)*cell,y2=(e.y2+.5)*cell;
        const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1;
        const ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
        const segs=Math.max(4,Math.min(9,Math.round(len/(cell*.7))));
        const flicker=Math.floor(e.t*16);
        const pts=[{x:x1,y:y1}];
        for(let i=1;i<segs;i++){
          const f=i/segs;
          const side=i%2===0?1:-1;
          const jitter=side*(.11+.14*Math.abs(Math.sin(e.seed+i*4.7+flicker*2.3)))*cell;
          pts.push({x:x1+dx*f+nx*jitter,y:y1+dy*f+ny*jitter});
        }
        pts.push({x:x2,y:y2});
        const trace=()=>{
          ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
          for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);
          if(pts.length>3){
            const bi=Math.floor(pts.length/2),bp=pts[bi];
            const bdir=Math.floor(e.seed)%2===0?1:-1;
            ctx.moveTo(bp.x,bp.y);
            ctx.lineTo(bp.x+nx*bdir*cell*.24+ux*cell*.22,bp.y+ny*bdir*cell*.24+uy*cell*.22);
          }
        };
        ctx.save();ctx.globalAlpha=vis;ctx.lineCap="round";ctx.lineJoin="round";
        ctx.shadowColor=e.color||"#ffcc00";ctx.shadowBlur=12;
        ctx.strokeStyle="#28124d";ctx.lineWidth=Math.max(6,cell*.24*widthScale);
        trace();ctx.stroke();
        ctx.shadowBlur=8;
        ctx.strokeStyle=e.color||"#ffcc00";ctx.lineWidth=Math.max(3.5,cell*.14*widthScale);
        trace();ctx.stroke();
        ctx.shadowBlur=0;
        ctx.strokeStyle="#fff";ctx.lineWidth=Math.max(1.8,cell*.06*widthScale);
        trace();ctx.stroke();
        const rEnd=cell*(.24+.22*e.t);
        ctx.fillStyle="#fff";ctx.globalAlpha=vis*.95;
        ctx.beginPath();ctx.arc(x1,y1,cell*.14*(1-e.t*.4),0,Math.PI*2);ctx.fill();
        ctx.beginPath();ctx.arc(x2,y2,cell*.17*(1-e.t*.35),0,Math.PI*2);ctx.fill();
        ctx.strokeStyle=e.color||"#ffcc00";ctx.lineWidth=Math.max(2,cell*.08*(1-e.t*.5));
        ctx.beginPath();ctx.arc(x2,y2,rEnd,0,Math.PI*2);ctx.stroke();
        ctx.strokeStyle="#fff";ctx.lineWidth=Math.max(1,cell*.035*(1-e.t*.5));
        ctx.beginPath();ctx.arc(x2,y2,rEnd,0,Math.PI*2);ctx.stroke();
        ctx.restore();
      }
    }
    effects=effects.filter(e=>e.t<1);
  }
  function draw(now=performance.now()){
    const dt=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;

    if(mode==="blitz"&&isActiveGameplay()&&!adActive&&!busy){
      if(feverActive){
        feverTimer-=dt;
        if(feverTimer<=0){
          feverActive=false;
          feverTimer=0;
          feverCharge=0;
        }
        updateFeverUi();
      }else if(feverCharge>0&&now-lastMatchAt>1800){
        feverCharge=Math.max(0,feverCharge-dt*9);
        updateFeverUi();
      }
    }

    const rect=canvas.getBoundingClientRect(),w=rect.width,h=rect.height;if(!w||!h){requestAnimationFrame(draw);return;}
    const theme=getActiveBoardTheme();
    ctx.clearRect(0,0,w,h);ctx.save();
    if(shake>.2){ctx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.84;}else shake=0;
    ctx.fillStyle=theme.bg;ctx.beginPath();ctx.roundRect(0,0,w,h,17);ctx.fill();
    ctx.save();ctx.beginPath();ctx.roundRect(0,0,w,h,17);ctx.clip();
    const pulse=Math.sin(now/180);

    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      if(board[y][x].hole)continue;
      const px=x*cell,py=y*cell;
      ctx.fillStyle=(x+y)%2?theme.dark:theme.light;
      ctx.beginPath();ctx.roundRect(px+1.5,py+1.5,cell-3,cell-3,8);ctx.fill();
    }

    // Золотые стрелочки выхода внизу колонок с косточками
    if(isGoalMode()&&levelConfig?.goal==="bones"){
      for(let x=0;x<cols;x++){
        let colHasBone=false;
        for(let y=0;y<rows;y++)if(board[y][x].bone){colHasBone=true;break;}
        if(!colHasBone)continue;
        const by=bottomPlayableRow(x);
        if(by<0)continue;
        const cx=(x+.5)*cell,cy=(by+1)*cell-4+Math.sin(now/220)*1.6;
        ctx.save();
        ctx.fillStyle="#e09a24";
        ctx.strokeStyle="#fff";
        ctx.lineWidth=1.4;
        ctx.beginPath();
        ctx.moveTo(cx-6,cy-6);ctx.lineTo(cx+6,cy-6);ctx.lineTo(cx,cy+1);ctx.closePath();
        ctx.fill();ctx.stroke();
        ctx.restore();
      }
    }

    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const c=board[y][x];
      if(c.hole)continue;
      const px=x*cell,py=y*cell;
      const dx=c.tile?(c.tile.ox||0)*cell:0,dy=c.tile?(c.tile.oy||0)*cell:0;
      if(c.tile){
        const isSel=selected?.x===x&&selected?.y===y;
        const isHint=isHintCell(x,y);
        const isRainbow=c.tile.special===3;
        const sc=isSel?(1.08+pulse*.03):isHint?(1.04+pulse*.06):isRainbow?(1.03+pulse*.035):1;
        const tx=px+cell/2+dx,ty=py+cell/2+dy;
        Sprites.draw(ctx,c.tile.type,tx,ty,cell*.84,sc,c.tile.special);

        if(c.tile.special===0&&!paused){
          if(!c.tile.nextBlinkAt)c.tile.nextBlinkAt=now+1800+Math.random()*6500;
          if(now>=c.tile.nextBlinkAt){
            c.tile.blinkEnd=now+135;
            c.tile.nextBlinkAt=now+3500+Math.random()*7500;
          }
          if(now<c.tile.blinkEnd){
            Sprites.blink(ctx,c.tile.type,tx,ty,cell*.84,sc);
          }
        }
      }
      if(c.bone)Sprites.bone(ctx,px+cell/2,py+cell*.7+(c.boneOy||0)*cell,cell*.68,-.14);
      if(c.dirt)Sprites.obstacle(ctx,x,y,cell,"dirt");
      if(c.kennel)Sprites.obstacle(ctx,x,y,cell,"kennel",c.kennel);
      if(c.ice)Sprites.obstacle(ctx,x,y,cell,"ice");
      if(c.tile&&c.tile.special===2){
        ctx.save();
        ctx.strokeStyle=`rgba(255,94,43,${.55+.35*Math.abs(pulse)})`;
        ctx.lineWidth=3;
        ctx.beginPath();ctx.roundRect(px+dx+2.5,py+dy+2.5,cell-5,cell-5,9);ctx.stroke();
        ctx.restore();
      }
      if(c.tile&&c.tile.special===3){
        const hue=(now/5)%360;
        ctx.save();
        ctx.shadowColor=`hsl(${hue},95%,58%)`;ctx.shadowBlur=10;
        ctx.strokeStyle=`hsl(${hue},95%,58%)`;
        ctx.lineWidth=3.5;
        ctx.beginPath();ctx.roundRect(px+dx+2.5,py+dy+2.5,cell-5,cell-5,10);ctx.stroke();
        ctx.shadowBlur=0;
        ctx.strokeStyle="rgba(255,255,255,.78)";
        ctx.lineWidth=1.2;
        ctx.beginPath();ctx.roundRect(px+dx+4,py+dy+4,cell-8,cell-8,8);ctx.stroke();
        ctx.restore();
      }
      if(selected?.x===x&&selected?.y===y){ctx.strokeStyle="#fff";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(px+3,py+3,cell-6,cell-6,8);ctx.stroke();}
      if(isHintCell(x,y)){
        ctx.save();ctx.strokeStyle=`rgba(255,214,74,${.55+.4*Math.abs(pulse)})`;ctx.lineWidth=3.5;
        ctx.beginPath();ctx.roundRect(px+3,py+3,cell-6,cell-6,9);ctx.stroke();ctx.restore();
      }
    }
    for(const p of popping){
      p.t+=dt/.19;
      if(p.t<1){
        const sc=p.t<.3?(1+p.t*.7):Math.max(0,1.21*(1-(p.t-.3)/.7));
        ctx.save();ctx.globalAlpha=Math.max(0,1-p.t);
        Sprites.draw(ctx,p.type,(p.x+.5)*cell,(p.y+.5)*cell,cell*.84,sc,p.special);
        ctx.restore();
      }
    }
    popping=popping.filter(p=>p.t<1);
    drawEffects(w,h,dt);
    ctx.restore();
    drawDebris(dt);
    particles.forEach(p=>{
      ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.font=`${p.size}px sans-serif`;
      ctx.textAlign="center";ctx.fillText(p.char,p.x,p.y);ctx.globalAlpha=1;
      p.y-=dt*32;p.life-=dt*1.5;
    });
    particles=particles.filter(p=>p.life>0);
    for(const f of floats){
      f.life-=dt/f.dur;
      if(f.life<=0)continue;
      const a=Math.min(1,f.life*1.6);
      ctx.save();ctx.globalAlpha=Math.max(0,a);
      ctx.font=`900 ${f.size}px system-ui,sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.lineWidth=4;ctx.lineJoin="round";ctx.strokeStyle="rgba(73,59,85,.85)";
      ctx.strokeText(f.text,f.x,f.y);
      ctx.fillStyle=f.color;ctx.fillText(f.text,f.x,f.y);
      ctx.restore();
      f.y-=dt*46;
    }
    floats=floats.filter(f=>f.life>0);
    ctx.restore();requestAnimationFrame(draw);
  }
  function matches(){
    const cells=new Map(),runs=[];
    for(let y=0;y<rows;y++){let x=0;while(x<cols){const v=board[y][x].tile?.type;let end=x+1;while(v!==undefined&&end<cols&&board[y][end].tile?.type===v)end++;if(v!==undefined&&end-x>=3){const run=[];for(let k=x;k<end;k++){run.push({x:k,y});cells.set(`${k},${y}`,{x:k,y});}runs.push({cells:run,type:v,length:end-x,axis:"h"});}x=end;}}
    for(let x=0;x<cols;x++){let y=0;while(y<rows){const v=board[y][x].tile?.type;let end=y+1;while(v!==undefined&&end<rows&&board[end][x].tile?.type===v)end++;if(v!==undefined&&end-y>=3){const run=[];for(let k=y;k<end;k++){run.push({x,y:k});cells.set(`${x},${k}`,{x,y:k});}runs.push({cells:run,type:v,length:end-y,axis:"v"});}y=end;}}
    return {cells:[...cells.values()],runs};
  }
  function findSpecialShape(m){
    const h=m.runs.filter(r=>r.axis==="h"&&r.length>=3),v=m.runs.filter(r=>r.axis==="v"&&r.length>=3);
    const long=m.runs.find(r=>r.length>=5);
    if(long)return {type:3,at:long.cells[Math.floor(long.cells.length/2)],tileType:long.type};
    if(h.length&&v.length){
      const common=m.cells.find(p=>m.runs.filter(r=>r.cells.some(q=>q.x===p.x&&q.y===p.y)).length>=2);
      if(common){
        const owner=m.runs.find(r=>r.cells.some(q=>q.x===common.x&&q.y===common.y));
        return {type:2,at:common,tileType:owner?owner.type:m.runs[0].type};
      }
    }
    const four=m.runs.find(r=>r.length===4);
    if(four)return {type:four.axis==="v"?4:1,at:four.cells[1],tileType:four.type};
    return null;
  }
  function swapCells(a,b){const tmp=board[a.y][a.x].tile;board[a.y][a.x].tile=board[b.y][b.x].tile;board[b.y][b.x].tile=tmp;}
  function isValidSwap(a,b){
    const ca=board[a.y]?.[a.x],cb=board[b.y]?.[b.x];
    if(!ca?.tile||!cb?.tile||ca.hole||cb.hole||ca.kennel||cb.kennel||ca.ice||cb.ice)return false;
    if(ca.tile.special||cb.tile.special)return true;
    swapCells(a,b);const valid=matches().cells.length>0;swapCells(a,b);return valid;
  }
  async function animateSwap(a,b,revert=false){
    const A=board[a.y][a.x].tile,B=board[b.y][b.x].tile;
    if(!A||!B)return;
    const dx=b.x-a.x,dy=b.y-a.y;
    await tween(revert?250:145,p=>{
      const k=revert?(Math.sin(p*Math.PI)*.65):easeOutCubic(p);
      A.ox=dx*k;A.oy=dy*k;B.ox=-dx*k;B.oy=-dy*k;
    });
    A.ox=A.oy=B.ox=B.oy=0;
  }
  async function animateFall(){
    const falling=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const c=board[y][x];
      if(c.hole)continue;
      if(c.tile&&c.tile.oy<0)falling.push({obj:c.tile,key:"oy",start:c.tile.oy});
      if(c.bone&&c.boneOy<0)falling.push({obj:c,key:"boneOy",start:c.boneOy});
    }
    if(!falling.length)return;
    const maxDrop=Math.max(...falling.map(f=>-f.start));
    const ms=Math.min(340,150+maxDrop*32);
    await tween(ms,p=>{
      const k=1-easeOutBounce(p);
      for(const f of falling)f.obj[f.key]=f.start*k;
    });
    for(const f of falling)f.obj[f.key]=0;
  }
  function collectBottomBones(){
    let gotAny=false;
    for(let x=0;x<cols;x++){
      const by=bottomPlayableRow(x);
      if(by<0)continue;
      const c=board[by][x];
      if(c.bone){
        c.bone=false;c.boneOy=0;goalState.bones++;gotAny=true;
        spawnBoneBurst(x,by);
        addFloat(x,by,"+1 🦴","#ffe066",21);
      }
    }
    if(gotAny)AudioFX.bone();
  }
  function spawnPendingBones(){
    if(!isGoalMode()||levelConfig?.goal!=="bones")return false;
    const missing=Math.max(0,levelConfig.boneCount-goalState.bones-countActiveBones());
    goalState.pendingBones=Math.max(goalState.pendingBones,missing);
    if(goalState.pendingBones<=0)return false;
    const maxOnBoard=3;
    let spawned=false;
    while(goalState.pendingBones>0&&countActiveBones()<maxOnBoard){
      const open=getBoneSpawnCandidates();
      if(!open.length)break;
      const slot=open[Math.floor(Math.random()*open.length)];
      board[slot.ty][slot.x].bone=true;
      board[slot.ty][slot.x].boneOy=-.6;
      goalState.pendingBones--;
      addParticle(slot.x,slot.ty,"🦴","#f4c65e");
      spawned=true;
    }
    return spawned;
  }
  async function afterFallBones(){
    collectBottomBones();
    if(spawnPendingBones()){
      await animateFall();
      collectBottomBones();
    }
  }
  function damageNear(x,y){
    let hitIce=false,hitWood=false,hitDirt=false;
    for(let yy=Math.max(0,y-1);yy<=Math.min(rows-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(cols-1,x+1);xx++){
      const c=board[yy][xx];
      if(c.hole)continue;
      if(c.dirt){c.dirt=0;goalState.cleaned++;hitDirt=true;spawnDirtSplash(xx,yy);}
      if(c.kennel){
        c.kennel--;hitWood=true;
        const destroyed=c.kennel<=0;
        spawnWoodSplinters(xx,yy,destroyed);
        if(destroyed){c.kennel=0;c.tile=makeTile(randomType(),0);}
      }
      if(c.ice){c.ice=0;hitIce=true;spawnIceShards(xx,yy);}
    }
    if(hitIce)AudioFX.ice();
    if(hitWood)AudioFX.wood();
    if(hitDirt)AudioFX.dirt();
  }
  function clearOne(x,y,removed,opts={}){
    if(x<0||x>=cols||y<0||y>=rows)return;
    const c=board[y][x];if(!c||c.hole||c.kennel)return;
    if(c.ice&&!opts.ignoreIce){c.ice=0;AudioFX.ice();spawnIceShards(x,y);return;}
    if(!c.tile)return;
    if(!removed.has(`${x},${y}`)){
      const tile=c.tile;removed.add(`${x},${y}`);addScore(10);
      popping.push({type:tile.type,special:tile.special,x,y,t:0});
      if(isGoalMode()&&levelConfig.goal==="collect"&&tile.type===levelConfig.collectType)goalState.collected++;
      addParticle(x,y,["♥","✦","🐾"][Math.floor(Math.random()*3)],Sprites.colors[tile.type]);
      spawnTileDrops(x,y,Sprites.colors[tile.type]);
      if(c.ice&&opts.ignoreIce){c.ice=0;AudioFX.ice();spawnIceShards(x,y);}
      c.tile=null;damageNear(x,y);
    }
  }
  function expandSpecial(x,y,type,removed){
    if(type===1){
      AudioFX.stripe();addBeam(x,y,"h");shake=Math.max(shake,6);
      for(let xx=0;xx<cols;xx++)clearOne(xx,y,removed,{ignoreIce:true});
    }else if(type===4){
      AudioFX.stripe();addBeam(x,y,"v");shake=Math.max(shake,6);
      for(let yy=0;yy<rows;yy++)clearOne(x,yy,removed,{ignoreIce:true});
    }else if(type===2){
      AudioFX.bomb();addWave(x,y,2.15,"#ffb347");shake=Math.max(shake,10);
      for(let yy=y-1;yy<=y+1;yy++)for(let xx=x-1;xx<=x+1;xx++)clearOne(xx,yy,removed,{ignoreIce:true});
    }else if(type===3){
      AudioFX.rainbow();
      const target=board[y][x].tile?.type??randomType();
      const color=RAY_COLORS[target]||Sprites.colors[target];
      addWave(x,y,1.8,color);clearOne(x,y,removed,{ignoreIce:true});
      for(let yy=0;yy<rows;yy++)for(let xx=0;xx<cols;xx++){
        if(!board[yy][xx].hole&&board[yy][xx].tile?.type===target){
          addRay(x,y,xx,yy,color);
          clearOne(xx,yy,removed,{ignoreIce:true});
        }
      }
      shake=Math.max(shake,9);
    }
  }
  async function resolveSpecialSwap(a,b){
    const A=board[a.y][a.x].tile,B=board[b.y][b.x].tile;if(!A||!B||(!A.special&&!B.special))return false;
    await animateSwap(a,b,false);swapCells(a,b);
    const removed=new Set(),scoreBefore=score;
    let usedRainbow=false;

    if(A.special===3&&B.special===3){
      usedRainbow=true;
      AudioFX.rainbow();AudioFX.bomb();
      showComboBanner(trn("superCombo"));
      const cx=Math.floor(cols/2),cy=Math.floor(rows/2);
      addWave(b.x,b.y,5.8,"#ffe066");
      addWave(cx,cy,5.2,"#ff5ec4");
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
        if(!board[y][x].hole&&board[y][x].tile&&!board[y][x].kennel){
          if((x+y)%2===0)addRay(b.x,b.y,x,y,RAY_COLORS[(x+y)%RAY_COLORS.length]);
          clearOne(x,y,removed,{ignoreIce:true});
        }
      }
      shake=16;
      addScore(removed.size*25);
    }else if(A.special===3||B.special===3){
      usedRainbow=true;
      const rainbowAt=A.special===3?b:a;
      const otherAt=A.special===3?a:b;
      const other=board[otherAt.y][otherAt.x].tile;
      const target=other.type;
      const otherSp=other.special;
      const color=RAY_COLORS[target]||Sprites.colors[target];

      AudioFX.rainbow();
      addWave(rainbowAt.x,rainbowAt.y,2.4,color);

      if(otherSp===1||otherSp===4||otherSp===2){
        showComboBanner(trn("superCombo"));
        const targets=[{x:otherAt.x,y:otherAt.y}];
        for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
          if((x===rainbowAt.x&&y===rainbowAt.y)||(x===otherAt.x&&y===otherAt.y))continue;
          const tile=board[y][x].tile;
          if(!board[y][x].hole&&tile&&tile.type===target)targets.push({x,y});
        }
        const rCell=board[rainbowAt.y][rainbowAt.x];
        if(rCell.tile){
          popping.push({type:rCell.tile.type,special:3,x:rainbowAt.x,y:rainbowAt.y,t:0});
          rCell.tile=null;
          removed.add(`${rainbowAt.x},${rainbowAt.y}`);
        }
        const detonateQueue=[];
        const stepTransform=targets.length>10?26:38;
        for(let i=0;i<targets.length;i++){
          const p=targets[i];
          const t=board[p.y][p.x].tile;
          if(!t)continue;
          addRay(rainbowAt.x,rainbowAt.y,p.x,p.y,color);
          if(i>0||!t.special){
            const newSp=otherSp===2?2:(Math.random()<.5?1:4);
            t.special=newSp;
            addParticle(p.x,p.y,"✦","#fff066");
            AudioFX.pop(i%6);
          }
          detonateQueue.push({x:p.x,y:p.y,special:t.special});
          if(i>0)await waitActive(stepTransform);
          if(finished)return true;
        }
        await waitActive(240);
        if(finished)return true;

        const stepBlast=Math.min(115,Math.max(58,Math.floor(900/Math.max(1,detonateQueue.length))));
        const detonated=new Set();
        for(const q of detonateQueue){
          const key=`${q.x},${q.y}`;
          if(detonated.has(key))continue;
          detonated.add(key);
          expandSpecial(q.x,q.y,q.special,removed);
          await waitActive(stepBlast);
          if(finished)return true;
        }
        shake=15;
        addScore(removed.size*22);
      }else{
        clearOne(rainbowAt.x,rainbowAt.y,removed,{ignoreIce:true});
        for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
          const tile=board[y][x].tile;
          if(!board[y][x].hole&&tile&&tile.type===target){
            addRay(rainbowAt.x,rainbowAt.y,x,y,color);
            clearOne(x,y,removed,{ignoreIce:true});
          }
        }
        shake=14;
        addScore(removed.size*20);
      }
    }else if(A.special&&B.special){
      AudioFX.bomb();showComboBanner(trn("superCombo"));
      const hasBomb=A.special===2||B.special===2;
      const bothBombs=A.special===2&&B.special===2;
      if(bothBombs){
        addWave(b.x,b.y,3.1,"#ff8a4d");
        for(let y=b.y-2;y<=b.y+2;y++)for(let x=b.x-2;x<=b.x+2;x++)clearOne(x,y,removed,{ignoreIce:true});
      }else if(hasBomb){
        addWave(b.x,b.y,2.8,"#ffb347");
        for(let d=-1;d<=1;d++){
          if(b.y+d>=0&&b.y+d<rows){addBeam(b.x,b.y+d,"h");for(let x=0;x<cols;x++)clearOne(x,b.y+d,removed,{ignoreIce:true});}
          if(b.x+d>=0&&b.x+d<cols){addBeam(b.x+d,b.y,"v");for(let y=0;y<rows;y++)clearOne(b.x+d,y,removed,{ignoreIce:true});}
        }
      }else{
        addBeam(b.x,b.y,"h");addBeam(b.x,b.y,"v");
        for(let x=0;x<cols;x++)clearOne(x,b.y,removed,{ignoreIce:true});
        for(let y=0;y<rows;y++)clearOne(b.x,y,removed,{ignoreIce:true});
      }
      shake=14;
      addScore(removed.size*20);
    }else{
      const s=A.special?A:B,p=A.special?b:a;
      if(s.special===3)usedRainbow=true;
      expandSpecial(p.x,p.y,s.special,removed);
      addScore(removed.size*20);
    }
    chargeFever(28+Math.min(35,removed.size*2));
    const gained=score-scoreBefore;
    if(gained>0)addFloat(b.x,b.y,`+${gained}`,feverActive?"#ffdd33":"#ffe066",24);
    await waitActive(usedRainbow?340:160);
    if(finished)return true;
    gravity();fill();await animateFall();await afterFallBones();
    return true;
  }
  async function playBonusFinale(){
    if(bonusRunning||finished||!isGoalMode())return;
    bonusRunning=true;busy=true;hint=null;selected=null;boost=null;
    const winMovesLeft=Math.max(0,moves);
    document.querySelectorAll(".booster").forEach(b=>b.classList.remove("active"));
    showComboBanner(trn("bonusBanner"));
    AudioFX.fever();
    await waitActive(380);
    if(finished){bonusRunning=false;return;}

    const candidates=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const c=board[y][x];
      if(!c.hole&&c.tile&&c.tile.special===0&&!c.kennel&&!c.ice)candidates.push({x,y});
    }
    for(let i=candidates.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [candidates[i],candidates[j]]=[candidates[j],candidates[i]];
    }

    const created=[];
    const maxVisual=Math.min(12,moves);
    if(moves>maxVisual){
      const extra=moves-maxVisual;
      addScore(extra*200);
      moves=maxVisual;
      updateHud();
    }
    let idx=0;
    while(moves>0){
      moves--;
      updateHud();
      if(idx<candidates.length){
        const p=candidates[idx++];
        const c=board[p.y][p.x];
        if(c.tile){
          const sp=(Math.random()<.3)?2:(Math.random()<.5?1:4);
          c.tile.special=sp;
          created.push({x:p.x,y:p.y,special:sp});
          addScore(200);
          spawnBoneBurst(p.x,p.y);
          addFloat(p.x,p.y,"+200","#ffe066",19);
          AudioFX.bonus();
        }
      }else{
        addScore(200);
        AudioFX.bonus();
      }
      await waitActive(Math.max(55,120-created.length*5));
      if(finished){bonusRunning=false;return;}
    }

    await waitActive(220);
    if(finished){bonusRunning=false;return;}

    const removed=new Set();
    const detonated=new Set();
    for(const q of created){
      const key=`${q.x},${q.y}`;
      if(detonated.has(key))continue;
      detonated.add(key);
      const before=score;
      expandSpecial(q.x,q.y,q.special,removed);
      addScore(80);
      if(score>before)addFloat(q.x,q.y,`+${score-before}`,"#fff066",20);
      updateHud();
      await waitActive(95);
      if(finished){bonusRunning=false;return;}
    }
    gravity();fill();await animateFall();
    updateHud();
    await waitActive(240);
    bonusRunning=false;
    if(!finished)await finishLevel(true,winMovesLeft);
  }
  async function checkEndState(){
    if(finished||secondChanceOpen||bonusRunning)return;
    if(isGoalMode()){
      if(goalComplete()){
        if(moves>0)await playBonusFinale();
        else await finishLevel(true,0);
      }else if(moves<=0){
        if(!usedSecondChance)openSecondChance();
        else await finishLevel(false,0);
      }else if(!hasMoves())await shuffleBoard();
    }else{
      if(seconds<=0){
        if(!usedTimeAd&&!usedSecondChance)openSecondChance();
        else await finishLevel(false,0);
      }else if(!hasMoves())await shuffleBoard();
    }
  }
  async function resolveMatches(){
    let chain=0;
    while(true){
      const m=matches();if(!m.cells.length)break;chain++;
      const special=findSpecialShape(m),removed=new Set(),scoreBefore=score;
      let hadSpecial=false,hadRainbow=false;
      for(const p of m.cells){
        const tile=board[p.y][p.x].tile;
        if(!tile)continue;
        if(tile.special){
          hadSpecial=true;
          if(tile.special===3)hadRainbow=true;
          expandSpecial(p.x,p.y,tile.special,removed);
        }
        else clearOne(p.x,p.y,removed);
      }
      if(!hadSpecial)AudioFX.pop(chain-1);
      if(special){const c=board[special.at.y][special.at.x];if(c&&!c.hole&&!c.kennel)c.tile=makeTile(special.tileType,special.type);}
      if(chain>1){addScore(removed.size*10*(chain-1));showComboBanner(`x${chain} ${trn("combo")}`);}
      else if(special){
        showComboBanner((special.type===1||special.type===4)?trn("stripeBanner"):special.type===2?trn("bombBanner"):trn("rainbowBanner"));
      }
      chargeFever(18+(chain>1?16:0)+(special?14:0));
      const gained=score-scoreBefore;
      if(gained>0){
        const avgX=m.cells.reduce((s,p)=>s+p.x,0)/m.cells.length;
        const avgY=m.cells.reduce((s,p)=>s+p.y,0)/m.cells.length;
        const boosted=mode==="blitz"&&feverActive;
        addFloat(avgX,avgY,`+${gained}`,boosted?"#ffdd33":chain>=2?"#ffe066":"#fff",boosted||chain>=2?22:18);
      }
      await waitActive(hadRainbow?320:170);
      if(finished)return;
      gravity();fill();await animateFall();await afterFallBones();
      if(chain>10)break;
    }
    if(chain>1){AudioFX.bomb();if(mode==="blitz"){seconds=Math.min(99,seconds+Math.min(2,chain-1));updateTimerUrgency();}}
    updateHud();resetIdle();
    await checkEndState();
  }
  function gravity(){
    for(let x=0;x<cols;x++){
      let write=nextPlayableUp(x,rows-1);
      let boneWrite=write;
      const boneMoves=[];
      for(let y=rows-1;y>=0;y--){
        const c=board[y][x];
        if(c.hole)continue;
        if(c.kennel){
          write=nextPlayableUp(x,y-1);
          boneWrite=write;
          continue;
        }
        let boneNaturalTarget=null;
        if(c.tile){
          if(write!==y&&write>=0){
            const drop=write-y;
            c.tile.oy=(c.tile.oy||0)-drop;
            board[write][x].tile=c.tile;
            c.tile=null;
          }
          if(c.bone)boneNaturalTarget=write;
          write=nextPlayableUp(x,write-1);
        }else if(c.bone){
          boneNaturalTarget=write;
        }
        if(c.bone){
          let target=Math.min(boneNaturalTarget,boneWrite);
          target=nextPlayableUp(x,target);
          if(target>=0){
            boneMoves.push({
              target,
              oy:Math.min(0,(c.boneOy||0)-(target-y))
            });
            boneWrite=nextPlayableUp(x,target-1);
          }
          c.bone=false;
          c.boneOy=0;
        }
      }
      for(const bm of boneMoves){
        if(bm.target>=0&&bm.target<rows&&!board[bm.target][x].hole&&!board[bm.target][x].kennel){
          board[bm.target][x].bone=true;
          board[bm.target][x].boneOy=bm.oy;
        }
      }
    }
  }
  function fill(){
    for(let x=0;x<cols;x++){
      let emptyCount=0;
      for(let y=0;y<rows;y++)if(!board[y][x].hole&&!board[y][x].tile&&!board[y][x].kennel)emptyCount++;
      let idx=0;
      for(let y=0;y<rows;y++){
        const c=board[y][x];
        if(!c.hole&&!c.tile&&!c.kennel){
          c.tile=makeTile(randomType(),0,-(emptyCount-idx+0.35));
          idx++;
        }
      }
    }
  }
  function goalComplete(){
    if(!levelConfig)return false;
    if(levelConfig.goal==="score")return score>=levelConfig.target;
    if(levelConfig.goal==="collect")return goalState.collected>=levelConfig.collectCount;
    if(levelConfig.goal==="clean")return goalState.cleaned>=levelConfig.cleanCount;
    if(levelConfig.goal==="bones")return goalState.bones>=levelConfig.boneCount;
    return false;
  }
  function goalProgress(){
    if(mode==="blitz")return {value:score,target:0,label:trn("score"),icon:null,alt:""};
    const c=levelConfig;
    if(!c)return {value:0,target:0,label:trn("goal"),icon:null,alt:""};
    if(c.goal==="score")return {value:score,target:c.target,label:trn("score"),icon:null,alt:""};
    if(c.goal==="collect"){
      const breed=(lang==="ru"?dogNamesRu:dogNames)[c.collectType]||"";
      return {value:goalState.collected,target:c.collectCount,label:`${trn("collect")} · ${breed}`,icon:Sprites.iconUrl("dog",c.collectType),alt:breed};
    }
    if(c.goal==="clean")return {value:goalState.cleaned,target:c.cleanCount,label:trn("clean"),icon:Sprites.iconUrl("dirt"),alt:trn("clean")};
    return {value:goalState.bones,target:c.boneCount,label:trn("bones"),icon:Sprites.iconUrl("bone"),alt:trn("bones")};
  }
  const dogNames=["Corgi","Husky","Pug","Dalmatian","Dachshund","Poodle"];
  const dogNamesRu=["Корги","Хаски","Мопс","Далматин","Такса","Пудель"];

  function getDailyRewardState(){
    const today=todayKey(),yest=yesterdayKey();
    const last=Platform.data.lastDailyRewardDate||"";
    const claimedToday=last===today;
    const prevStreak=Math.max(0,Math.min(7,Number(Platform.data.dailyStreak)||0));
    let nextIndex=0;
    if(claimedToday){
      nextIndex=Math.max(0,prevStreak-1);
    }else if(last===yest){
      nextIndex=prevStreak%7;
    }else{
      nextIndex=0;
    }
    return {claimedToday,nextIndex,streak:claimedToday?prevStreak:(nextIndex+1)};
  }
  function getStarChestState(){
    const totalStars=getTotalStars();
    const claimed=Math.max(0,Number(Platform.data.starChestsClaimed)||0);
    const available=Math.max(0,Math.floor(totalStars/STARS_PER_CHEST)-claimed);
    const current=Math.max(0,totalStars-claimed*STARS_PER_CHEST);
    const need=available>0?0:(STARS_PER_CHEST-current);
    const reward=CHEST_REWARDS[claimed%CHEST_REWARDS.length];
    return {totalStars,claimed,available,current,need,reward};
  }
  function updateAudioButtons(){
    const mb=$("musicBtn"),sb=$("soundBtn"),hb=$("helpBtn");
    const musicOn=Platform.data.music!==false;
    const soundOn=Platform.data.sound!==false;
    if(hb){
      hb.setAttribute("aria-label",trn("help"));
      hb.setAttribute("title",trn("help"));
    }
    if(mb){
      mb.classList.toggle("off",!musicOn);
      mb.setAttribute("aria-label",trn("music"));
      mb.setAttribute("title",trn("music"));
    }
    if(sb){
      sb.classList.toggle("off",!soundOn);
      sb.textContent=soundOn?"🔊":"🔇";
      sb.setAttribute("aria-label",trn("sound"));
      sb.setAttribute("title",trn("sound"));
    }
  }
  function updateHomeBadges(){
    const today=todayKey();
    const dailyDone=Platform.data.lastDailyChallengeDate===today;
    const dBadge=$("dailyChallengeBadge");
    if(dBadge){
      dBadge.textContent=dailyDone?trn("dailyBadgeDone"):trn("dailyBadgeNew");
      dBadge.classList.toggle("done",dailyDone);
    }
    const dr=getDailyRewardState();
    const drDot=$("dailyRewardDot");
    if(drDot)drDot.classList.toggle("hidden",dr.claimedToday);

    const sc=getStarChestState();
    const scProg=$("starChestProgress"),scDot=$("starChestDot");
    if(scProg)scProg.textContent=sc.available>0?trn("chestReadyShort"):`${Math.min(STARS_PER_CHEST,sc.current)} / ${STARS_PER_CHEST}★`;
    if(scDot)scDot.classList.toggle("hidden",sc.available<=0);
  }
  function updateHud(){
    $("scoreLabel").textContent=score.toLocaleString();
    $("movesValue").textContent=moves;
    $("timerValue").textContent=seconds;
    updateTimerUrgency();
    updateFeverUi();
    $("levelLabel").textContent=mode==="campaign"
      ? `${trn("level")} ${level}`
      : mode==="daily"
        ? trn("dailyChallenge")
        : (lang==="ru"?"Блиц":"Blitz");
    const cb=$("campaignBtn");
    if(cb)cb.textContent=`${trn("campaign")} · ${getMaxUnlockedLevel()}`;
    const g=goalProgress();
    $("objectiveLabel").textContent=g.label;
    $("objectiveValue").textContent=g.target?`${g.value} / ${g.target}`:g.value.toLocaleString();
    $("goalProgress").style.width=g.target?`${Math.min(100,g.value/g.target*100)}%`:"0%";
    const iconEl=$("goalIcon");
    if(iconEl){
      if(g.icon){
        if(iconEl.getAttribute("src")!==g.icon)iconEl.setAttribute("src",g.icon);
        iconEl.alt=g.alt||"";
        iconEl.classList.remove("hidden");
      }else{
        iconEl.removeAttribute("src");
        iconEl.alt="";
        iconEl.classList.add("hidden");
      }
    }
    ["paw","whistle","bomb"].forEach(name=>{
      const count=Number(Platform.data.boosters[name])||0;
      const countEl=$(`${name}Count`);
      const btn=document.querySelector(`[data-boost="${name}"]`);
      if(countEl)countEl.textContent=count>0?String(count):"▶ +1";
      if(btn){
        btn.classList.toggle("empty",count<=0);
        btn.setAttribute("aria-label",count>0?trn(name):`${trn(name)}: ${trn("getBoosterAd")}`);
        if(count<=0&&boost===name){boost=null;btn.classList.remove("active");}
      }
    });
    $("bestLabel").textContent=(Number(Platform.data.best)||0).toLocaleString();
    const blitzBestEl=$("blitzBestLabel");
    if(blitzBestEl)blitzBestEl.textContent=(Number(Platform.data.blitzBest)||0).toLocaleString();
    $("starsLabel").textContent=getTotalStars();
    const rb=$("rewardBtn");
    rb.querySelector("span").textContent=mode==="blitz"?trn("adTime"):trn("moreMoves");
    rb.disabled=mode==="blitz"&&usedTimeAd;
    updateHomeBadges();
  }

  function renderLevelsGrid(){
    const grid=$("levelsGrid");
    if(!grid)return;
    const total=totalLevels();
    const maxUnlocked=getMaxUnlockedLevel();
    let doneCount=0,totalStars=0;
    grid.innerHTML="";
    for(let n=1;n<=total;n++){
      const stars=getLevelStars(n);
      const unlocked=isLevelUnlocked(n);
      const isCurrent=unlocked&&n===maxUnlocked;
      if(stars>0)doneCount++;
      totalStars+=stars;

      const btn=document.createElement("button");
      btn.type="button";
      btn.className=`level-tile ${!unlocked?"locked":isCurrent?"current":"completed"}`;
      btn.disabled=!unlocked;
      btn.dataset.level=String(n);
      const baseAria=trn(unlocked?"levelAria":"lockedAria").replace("{n}",String(n));
      btn.setAttribute("aria-label",unlocked?`${baseAria}, ${trn("starsAria").replace("{s}",String(stars))}`:baseAria);

      const numEl=document.createElement("span");
      numEl.className="level-num";
      numEl.textContent=String(n);
      btn.appendChild(numEl);

      if(unlocked){
        const starsEl=document.createElement("span");
        starsEl.className="level-stars";
        starsEl.textContent="★".repeat(stars)+"☆".repeat(3-stars);
        btn.appendChild(starsEl);
        btn.addEventListener("click",()=>{
          AudioFX.click();
          start("campaign",n);
        });
      }else{
        const lockEl=document.createElement("span");
        lockEl.className="level-lock";
        lockEl.textContent="🔒";
        btn.appendChild(lockEl);
      }
      grid.appendChild(btn);
    }
    const summary=$("levelsSummary");
    if(summary)summary.textContent=trn("completedCount").replace("{done}",String(doneCount)).replace("{total}",String(total));
    const starsSummary=$("levelsStarsSummary");
    if(starsSummary)starsSummary.textContent=`★ ${totalStars} / ${total*3}`;
  }
  function openLevelsScreen(){
    renderLevelsGrid();
    show("levelsScreen");
    requestAnimationFrame(()=>{
      const cur=$("levelsGrid")?.querySelector(".level-tile.current");
      if(cur)cur.scrollIntoView({block:"center"});
    });
  }

  function openHelpScreen(){
    if(adActive||bonusRunning)return;
    if(!$("helpScreen").classList.contains("hidden")){closeHelpScreen();return;}
    const gameVisible=!$("gameScreen").classList.contains("hidden");
    const activeModal=ALL_SCREENS.find(id=>id!=="home"&&id!=="gameScreen"&&id!=="helpScreen"&&!$(id).classList.contains("hidden"));
    const wasPlaying=isActiveGameplay();
    helpReturnState={
      screen:activeModal||(gameVisible?"gameScreen":"home"),
      keepGame:gameVisible&&!!activeModal,
      resumedFromPlay:wasPlaying
    };
    if(wasPlaying){
      paused=true;Platform.stop();clearInterval(timer);timer=null;
    }
    const sImg=$("helpStripeImg"),bImg=$("helpBombImg"),rImg=$("helpRainbowImg");
    if(sImg)sImg.src=Sprites.iconUrl("stripe");
    if(bImg)bImg.src=Sprites.iconUrl("bomb");
    if(rImg)rImg.src=Sprites.iconUrl("rainbow");
    show("helpScreen",gameVisible);
  }
  function closeHelpScreen(){
    const st=helpReturnState;
    helpReturnState=null;
    if(!st){show("home");return;}
    show(st.screen,st.keepGame);
    if(st.resumedFromPlay&&!finished&&!secondChanceOpen){
      paused=false;resetIdle();Platform.start();AudioFX.resume();
      startBlitzTimer();
    }
  }

  function renderDailyRewardScreen(){
    const state=getDailyRewardState();
    const grid=$("dailyRewardGrid"),sub=$("dailyRewardSubtitle"),claimBtn=$("claimDailyRewardBtn");
    if(sub){
      sub.textContent=trn(state.claimedToday?"dailyRewardClaimed":"dailyRewardReady").replace("{day}",String(state.streak));
    }
    if(grid){
      grid.innerHTML="";
      DAILY_REWARDS.forEach((item,idx)=>{
        const card=document.createElement("div");
        const isClaimed=state.claimedToday?(idx<=state.nextIndex):(idx<state.nextIndex);
        const isToday=!state.claimedToday&&idx===state.nextIndex;
        const cls=isClaimed?"claimed":isToday?"today":"locked";
        card.className=`daily-day ${idx===6?"day-7":""} ${cls}`;
        card.innerHTML=`<small>${trn("dayShort").replace("{n}",String(idx+1))}</small><span>${item.icon}</span><b>${isClaimed?"✓":item.label}</b>`;
        grid.appendChild(card);
      });
    }
    if(claimBtn){
      claimBtn.disabled=state.claimedToday;
      claimBtn.textContent=state.claimedToday?trn("claimedBtn"):trn("claim");
    }
  }
  function openDailyRewardScreen(){
    renderDailyRewardScreen();
    show("dailyRewardScreen");
  }

  function renderStarChestScreen(){
    const sc=getStarChestState();
    const desc=$("starChestDesc"),fill=$("starChestFill"),counter=$("starChestCounter"),prev=$("starChestRewardPreview"),btn=$("claimStarChestBtn");
    if(desc){
      desc.textContent=sc.available>0
        ? trn("starChestReady").replace("{n}",String(sc.available))
        : trn("starChestNeed").replace("{need}",String(sc.need));
    }
    if(fill)fill.style.width=`${Math.min(100,(sc.current/STARS_PER_CHEST)*100)}%`;
    if(counter)counter.textContent=`${Math.min(STARS_PER_CHEST,sc.current)} / ${STARS_PER_CHEST} ★`;
    if(prev)prev.textContent=trn("starChestPreview").replace("{reward}",formatReward(sc.reward));
    if(btn){
      btn.disabled=sc.available<=0;
      btn.textContent=trn("openChest");
    }
  }
  function openStarChestScreen(){
    renderStarChestScreen();
    show("starChestScreen");
  }

  function renderThemesScreen(){
    const totalStars=getTotalStars();
    const hintEl=$("themesStarsHint");
    if(hintEl)hintEl.textContent=trn("themesStarsHint").replace("{stars}",String(totalStars));

    const themeGrid=$("themeGrid");
    if(themeGrid){
      themeGrid.innerHTML="";
      Object.entries(BOARD_THEMES).forEach(([id,cfg])=>{
        const unlocked=totalStars>=cfg.stars;
        const selectedNow=Platform.data.theme===id;
        const btn=document.createElement("button");
        btn.type="button";
        btn.className=`style-card ${selectedNow?"selected":""} ${unlocked?"":"locked"}`;
        btn.innerHTML=`
          <span class="style-swatch" style="background:${cfg.swatch}">${unlocked?cfg.emoji:"🔒"}</span>
          <span class="style-meta">
            <span class="style-name">${trn(cfg.nameKey)}</span>
            <span class="style-req">${selectedNow?trn("selectedLabel"):unlocked?trn("unlockedLabel"):trn("needStarsLabel").replace("{n}",String(cfg.stars))}</span>
          </span>`;
        btn.addEventListener("click",()=>{
          if(!unlocked){
            AudioFX.invalid();
            toast(trn("needMoreStarsToast").replace("{n}",String(cfg.stars)));
            return;
          }
          AudioFX.click();
          Platform.data.theme=id;
          applyTheme(id);
          Platform.save();
          renderThemesScreen();
        });
        themeGrid.appendChild(btn);
      });
    }

    const accGrid=$("accessoryGrid");
    if(accGrid){
      accGrid.innerHTML="";
      ACCESSORIES.forEach(acc=>{
        const unlocked=totalStars>=acc.stars;
        const selectedNow=Platform.data.accessory===acc.id;
        const btn=document.createElement("button");
        btn.type="button";
        btn.className=`style-card ${selectedNow?"selected":""} ${unlocked?"":"locked"}`;
        const imgUrl=Sprites.iconUrl("accessory",acc.id);
        btn.innerHTML=`
          <img class="style-preview-img" src="${imgUrl}" alt="">
          <span class="style-meta">
            <span class="style-name">${unlocked?"":"🔒 "}${trn(acc.nameKey)}</span>
            <span class="style-req">${selectedNow?trn("selectedLabel"):unlocked?trn("unlockedLabel"):trn("needStarsLabel").replace("{n}",String(acc.stars))}</span>
          </span>`;
        btn.addEventListener("click",()=>{
          if(!unlocked){
            AudioFX.invalid();
            toast(trn("needMoreStarsToast").replace("{n}",String(acc.stars)));
            return;
          }
          AudioFX.click();
          Platform.data.accessory=acc.id;
          Sprites.setAccessory(acc.id);
          Platform.save();
          renderThemesScreen();
          updateHud();
        });
        accGrid.appendChild(btn);
      });
    }
  }
  function openThemesScreen(){
    renderThemesScreen();
    show("themesScreen");
  }

  function openSecondChance(){
    if(finished||secondChanceOpen)return;
    secondChanceOpen=true;paused=true;hint=null;selected=null;boost=null;
    document.querySelectorAll(".booster").forEach(b=>b.classList.remove("active"));
    Platform.stop();AudioFX.silence();clearInterval(timer);timer=null;
    const isBlitz=mode==="blitz";
    $("secondChanceEmoji").textContent=isBlitz?"⏰":"🐾";
    $("secondChanceTitle").textContent=trn("secondChanceTitle");
    $("secondChanceText").textContent=isBlitz?trn("secondChanceTimeDesc"):trn("secondChanceMovesDesc");
    $("secondChanceAdLabel").textContent=isBlitz?trn("adTime"):trn("moreMoves");
    $("secondChanceSkipBtn").textContent=trn("secondChanceSkip");
    const goalBox=$("secondChanceGoal"),iconEl=$("secondChanceIcon"),progEl=$("secondChanceProgress");
    if(isBlitz){
      const pts=lang==="ru"?"очков":"points";
      const blitzRec=Number(Platform.data.blitzBest)||0;
      iconEl.removeAttribute("src");iconEl.classList.add("hidden");
      progEl.textContent=`${score.toLocaleString()} ${pts} · ${trn("blitzRecord")}: ${blitzRec.toLocaleString()}`;
      goalBox.classList.remove("hidden");
    }else{
      const g=goalProgress();
      if(g.icon){
        iconEl.setAttribute("src",g.icon);
        iconEl.alt=g.alt||"";
        iconEl.classList.remove("hidden");
      }else{
        iconEl.removeAttribute("src");
        iconEl.classList.add("hidden");
      }
      progEl.textContent=g.target?`${g.label}: ${g.value} / ${g.target}`:`${g.label}: ${g.value.toLocaleString()}`;
      goalBox.classList.remove("hidden");
    }
    show("secondChanceScreen",true);
  }
  function findHintMove(){
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      if(board[y][x].hole||!board[y][x].tile||board[y][x].ice||board[y][x].kennel)continue;
      if(x+1<cols&&isValidSwap({x,y},{x:x+1,y}))return [{x,y},{x:x+1,y}];
      if(y+1<rows&&isValidSwap({x,y},{x,y:y+1}))return [{x,y},{x,y:y+1}];
    }
    return null;
  }
  function hasMoves(){return !!findHintMove();}
  async function shuffleBoard(){
    const slots=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(!board[y][x].hole&&!board[y][x].kennel&&board[y][x].tile)slots.push({x,y});
    if(slots.length<2)return;
    const entries=slots.map(s=>({tile:board[s.y][s.x].tile,ox:s.x,oy:s.y}));
    let ok=false;
    for(let attempt=0;attempt<20;attempt++){
      for(let i=entries.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [entries[i],entries[j]]=[entries[j],entries[i]];
      }
      slots.forEach((s,i)=>{board[s.y][s.x].tile=entries[i].tile;});
      if(!matches().cells.length&&hasMoves()){ok=true;break;}
    }
    AudioFX.shuffle();toast(trn("noMoves"));
    if(!ok){
      for(const s of slots){
        let v;
        do{v=randomType();}while(
          (s.x>1&&board[s.y][s.x-1].tile?.type===v&&board[s.y][s.x-2].tile?.type===v)||
          (s.y>1&&board[s.y-1][s.x].tile?.type===v&&board[s.y-2][s.x].tile?.type===v)
        );
        board[s.y][s.x].tile=makeTile(v,0,-(rows-s.y)*.28-1);
      }
      await animateFall();
      return;
    }
    const movesArr=slots.map((s,i)=>({
      t:entries[i].tile,
      dx:entries[i].ox-s.x,
      dy:entries[i].oy-s.y
    }));
    await tween(380,p=>{
      const k=1-easeOutCubic(p);
      for(const m of movesArr){m.t.ox=m.dx*k;m.t.oy=m.dy*k;}
    });
    for(const m of movesArr){m.t.ox=0;m.t.oy=0;}
  }
  async function doMove(a,b){
    if(busy||paused||finished||secondChanceOpen||bonusRunning)return;busy=true;resetIdle();selected=null;
    const ca=board[a.y]?.[a.x],cb=board[b.y]?.[b.x];
    if(!ca?.tile||!cb?.tile||ca.hole||cb.hole||ca.kennel||cb.kennel||ca.ice||cb.ice){busy=false;return;}
    if(ca.tile.special||cb.tile.special){
      if(await resolveSpecialSwap(a,b)){moves--;await resolveMatches();busy=false;updateHud();return;}
    }
    if(!isValidSwap(a,b)){
      AudioFX.invalid();
      await animateSwap(a,b,true);
      busy=false;return;
    }
    await animateSwap(a,b,false);
    swapCells(a,b);moves--;
    await resolveMatches();
    busy=false;updateHud();
  }
  function startBlitzTimer(){
    clearInterval(timer);timer=null;
    if(mode==="blitz"&&!finished&&!secondChanceOpen){
      timer=setInterval(()=>{
        if(!paused&&!busy&&!adActive&&!secondChanceOpen){
          seconds--;
          if(seconds>0&&seconds<=10)AudioFX.tick(seconds<=3);
          updateHud();
          if(seconds<=0){
            if(!usedTimeAd&&!usedSecondChance)openSecondChance();
            else finishLevel(false,0);
          }
        }
      },1000);
    }
  }
  function start(which,targetLevel=null){
    mode=which;
    const maxUnlocked=getMaxUnlockedLevel();
    if(which==="daily"){
      if(typeof window.getDailyLevel!=="function"){
        toast(lang==="ru"?"Не удалось загрузить испытание дня":"Could not load Daily Challenge");
        return;
      }
      levelConfig=window.getDailyLevel(todayKey());
      level=maxUnlocked;
    }else if(which==="campaign"){
      const desired=targetLevel===null?maxUnlocked:Math.floor(Number(targetLevel)||maxUnlocked);
      level=isLevelUnlocked(desired)?desired:maxUnlocked;
      if(!Array.isArray(window.Levels)||!window.Levels.length){
        console.error("Doggy Match: level data is missing. Check that ./levels.js loads before ./game.js.");
        toast(lang==="ru"?"Не удалось загрузить уровни":"Could not load levels");
        return;
      }
      levelConfig=window.Levels[level-1]||window.Levels[0];
    }else{
      level=maxUnlocked;
      levelConfig={rows:8,cols:8,moves:999,goal:"score",target:0,holes:[],blockers:[]};
    }
    if(!levelConfig){
      console.error("Doggy Match: invalid level configuration",level);
      toast(lang==="ru"?"Ошибка конфигурации уровня":"Invalid level configuration");
      return;
    }
    rows=Number(levelConfig.rows)||8;cols=Number(levelConfig.cols)||8;
    score=0;moves=isGoalMode()?levelConfig.moves:999;seconds=60;
    goalState={collected:0,cleaned:0,bones:0,pendingBones:0};
    usedTimeAd=false;usedSecondChance=false;secondChanceOpen=false;bonusRunning=false;
    paused=false;finished=false;lastResultWin=false;selected=null;boost=null;busy=false;
    feverCharge=0;feverActive=false;feverTimer=0;lastMatchAt=0;helpReturnState=null;
    popping=[];effects=[];floats=[];particles=[];debris=[];resetIdle();
    const el=$("comboText");if(el)el.classList.remove("show");
    document.querySelectorAll(".booster").forEach(b=>b.classList.remove("active"));
    initBoard();
    const movesBox=$("movesBox")||$("movesValue").parentElement;
    if(movesBox)movesBox.classList.toggle("hidden",which==="blitz");
    $("timerBox").classList.toggle("hidden",which!=="blitz");
    show("gameScreen");resize();updateHud();showStartGoalBanner();AudioFX.resume();Platform.start();
    startBlitzTimer();
    if(which==="campaign"&&level===1){
      firstHintTimer=setTimeout(()=>{
        if(isActiveGameplay()&&!busy&&!hint)hint=findHintMove();
      },600);
    }
  }
  function starsForResult(win,movesLeft=0){
    if(!win||mode!=="campaign")return 0;
    const maxMoves=Math.max(1,levelConfig.moves);
    const ratio=movesLeft/maxMoves;
    const isScore=levelConfig.goal==="score";
    const threeByScore=isScore?score>=levelConfig.target*2.2:score>=maxMoves*150;
    const twoByScore=isScore?score>=levelConfig.target*1.45:score>=maxMoves*95;
    if(ratio>=.45||threeByScore)return 3;
    if(ratio>=.2||twoByScore)return 2;
    return 1;
  }
  async function finishLevel(win,movesLeft=moves){
    if(finished)return;finished=true;paused=true;secondChanceOpen=false;bonusRunning=false;lastResultWin=!!win;resetIdle();Platform.stop();clearInterval(timer);timer=null;
    const stars=mode==="campaign"?starsForResult(win,movesLeft):0;
    let bonusMsg="";

    if(win&&mode==="campaign"){
      const oldCompleted=Math.max(0,(Number(Platform.data.level)||1)-1);
      const oldStars=getLevelStars(level);
      Platform.data.starsByLevel[level]=Math.max(oldStars,stars);
      Platform.data.level=Math.max(Number(Platform.data.level)||1,Math.min(totalLevels(),level+1));
      if(level>oldCompleted||(level===totalLevels()&&oldStars===0)){
        await Platform.submitScore("levelsTop",level);
      }
      AudioFX.win();
    }else if(win&&mode==="daily"){
      const key=levelConfig?.dateKey||todayKey();
      if(Platform.data.lastDailyChallengeDate!==key){
        Platform.data.lastDailyChallengeDate=key;
        Platform.data.dailyChallengesWon=(Number(Platform.data.dailyChallengesWon)||0)+1;
        grantBoosters({paw:1,whistle:1,bomb:1});
        bonusMsg=trn("dailyBonusGot");
      }else{
        bonusMsg=trn("dailyBonusAlready");
      }
      AudioFX.win();
    }else{
      AudioFX.lose();
    }
    if(mode==="blitz"){
      const prevBlitzBest=Number(Platform.data.blitzBest)||0;
      if(score>prevBlitzBest){
        Platform.data.blitzBest=score;
        await Platform.submitScore("timeAttackTop",score);
      }
    }
    Platform.data.best=Math.max(Number(Platform.data.best)||0,score);
    await Platform.save();

    $("resultTitle").textContent=win?(mode==="daily"?trn("dailyWin"):trn("win")):mode==="blitz"?trn("timeUp"):trn("lose");
    $("resultIcon").textContent=win?"🏆":"🐾";
    $("resultStars").classList.toggle("hidden",mode!=="campaign");
    $("resultLevelsBtn").classList.toggle("hidden",mode!=="campaign");
    if(mode==="campaign")$("resultStars").textContent="★".repeat(stars)+"☆".repeat(3-stars);

    const bonusEl=$("resultBonus");
    if(bonusEl){
      if(bonusMsg){bonusEl.textContent=bonusMsg;bonusEl.classList.remove("hidden");}
      else bonusEl.classList.add("hidden");
    }
    const pts=lang==="ru"?"очков":"points";
    const blitzRec=Number(Platform.data.blitzBest)||0;
    $("resultDescription").textContent=mode==="blitz"
      ? `${score.toLocaleString()} ${pts} · ${trn("blitzRecord")}: ${blitzRec.toLocaleString()}`
      : `${score.toLocaleString()} ${pts}`;
    $("nextBtn").textContent=(win&&mode==="campaign")?trn("next"):trn("again");
    updateHud();
    show("resultScreen",true);
  }
  async function runFullscreen(){
    if(adActive)return;
    adActive=true;
    try{await Platform.fullscreen();}finally{adActive=false;}
    AudioFX.resume();
  }
  async function runRewarded(grant,onSuccess){
    if(adActive||finished)return false;
    adActive=true;clearInterval(timer);timer=null;
    const adBtn=$("secondChanceAdBtn"),skipBtn=$("secondChanceSkipBtn");
    if(secondChanceOpen){if(adBtn)adBtn.disabled=true;if(skipBtn)skipBtn.disabled=true;}
    paused=true;Platform.stop();AudioFX.silence();
    let ok=false;
    try{ok=await Platform.rewarded(grant);}finally{
      adActive=false;
      if(adBtn)adBtn.disabled=false;
      if(skipBtn)skipBtn.disabled=false;
    }
    const pauseOpen=!$("pauseScreen").classList.contains("hidden");
    const helpOpen=!$("helpScreen").classList.contains("hidden");
    if(!finished&&!document.hidden&&!pauseOpen&&!secondChanceOpen&&!helpOpen){
      paused=false;resetIdle();Platform.start();AudioFX.resume();
      startBlitzTimer();
    }
    if(ok&&onSuccess)onSuccess();
    return ok;
  }
  async function continueAfterResult(){
    AudioFX.click();
    const target=mode==="campaign"&&lastResultWin?Math.min(totalLevels(),level+1):level;
    await runFullscreen();
    if(mode==="campaign")start("campaign",target);
    else if(mode==="daily")start("daily");
    else start("blitz");
  }
  function pause(){
    if(!isActiveGameplay())return;
    paused=true;Platform.stop();AudioFX.silence();clearInterval(timer);timer=null;
    $("pauseLevelsBtn").classList.toggle("hidden",mode!=="campaign");
    show("pauseScreen",true);
  }
  function resume(){
    if(finished||secondChanceOpen)return;
    AudioFX.click();paused=false;resetIdle();Platform.start();AudioFX.resume();show("gameScreen");
    startBlitzTimer();
  }
  function point(e){const r=canvas.getBoundingClientRect();return{x:Math.floor((e.clientX-r.left)/cell),y:Math.floor((e.clientY-r.top)/cell)};}
  canvas.addEventListener("pointerdown",e=>{
    if(e.pointerType==="mouse"&&e.button!==0)return;
    if(paused||finished||busy||secondChanceOpen||bonusRunning)return;
    e.preventDefault();resetIdle();
    const p=point(e);
    if(p.x<0||p.x>=cols||p.y<0||p.y>=rows||board[p.y][p.x].hole)return;
    if(boost){useBoosterAt(p);return;}
    drag={x:p.x,y:p.y,sx:e.clientX,sy:e.clientY,id:e.pointerId,triggered:false};
    try{canvas.setPointerCapture(e.pointerId);}catch(err){}
  });
  canvas.addEventListener("pointermove",e=>{
    if(!drag||drag.triggered||e.pointerId!==drag.id)return;
    if(paused||finished||busy||secondChanceOpen||bonusRunning)return;
    const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
    if(Math.max(Math.abs(dx),Math.abs(dy))<cell*.35)return;
    let tx=drag.x,ty=drag.y;
    if(Math.abs(dx)>=Math.abs(dy))tx+=dx>0?1:-1;
    else ty+=dy>0?1:-1;
    drag.triggered=true;
    if(tx>=0&&tx<cols&&ty>=0&&ty<rows&&!board[ty][tx].hole)doMove({x:drag.x,y:drag.y},{x:tx,y:ty});
  });
  canvas.addEventListener("pointerup",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const d=drag;drag=null;
    if(d.triggered||paused||finished||busy||secondChanceOpen||bonusRunning)return;
    const to=point(e);
    if(to.x<0||to.x>=cols||to.y<0||to.y>=rows||board[to.y][to.x].hole)return;
    if(selected&&Math.abs(to.x-selected.x)+Math.abs(to.y-selected.y)===1)doMove(selected,to);
    else if(selected&&selected.x===d.x&&selected.y===d.y){selected=null;AudioFX.click();}
    else{selected={x:d.x,y:d.y};AudioFX.click();}
  });
  canvas.addEventListener("pointercancel",e=>{if(drag&&e.pointerId===drag.id)drag=null;});
  async function useBoosterAt(p){
    if(busy||paused||finished||secondChanceOpen||bonusRunning)return;
    const name=boost;boost=null;document.querySelectorAll(".booster").forEach(b=>b.classList.remove("active"));
    if((Number(Platform.data.boosters[name])||0)<=0){toast(trn("noBooster"));return;}
    const targetCell=board[p.y]?.[p.x];
    if(name!=="whistle"){
      if(!targetCell||targetCell.hole){toast(trn("invalidBoosterTarget"));return;}
      if(name==="paw"){
        const hasWork=targetCell.kennel>0||targetCell.tile||targetCell.ice>0||targetCell.dirt>0;
        if(!hasWork){toast(trn("invalidBoosterTarget"));return;}
      }else{
        let hasWork=false;
        for(let y=Math.max(0,p.y-1);y<=Math.min(rows-1,p.y+1);y++){
          for(let x=Math.max(0,p.x-1);x<=Math.min(cols-1,p.x+1);x++){
            const c=board[y][x];
            if(!c.hole&&(c.kennel>0||c.tile||c.ice>0||c.dirt>0)){hasWork=true;break;}
          }
          if(hasWork)break;
        }
        if(!hasWork){toast(trn("invalidBoosterTarget"));return;}
      }
    }

    busy=true;resetIdle();Platform.data.boosters[name]--;
    AudioFX.booster();
    const scoreBefore=score;
    if(name==="whistle"){
      await shuffleBoard();
    }else if(name==="paw"){
      if(targetCell.kennel>0){
        targetCell.kennel--;
        const destroyed=targetCell.kennel<=0;
        addScore(20);
        AudioFX.wood();
        spawnWoodSplinters(p.x,p.y,destroyed);
        addFloat(p.x,p.y,`+${score-scoreBefore}`,"#ffe066",20);
        shake=Math.max(shake,5);
        if(destroyed){
          targetCell.kennel=0;
          if(!targetCell.tile)targetCell.tile=makeTile(randomType(),0);
        }
      }else{
        const removed=new Set();
        if(targetCell.tile){
          clearOne(p.x,p.y,removed,{ignoreIce:true});
        }else{
          if(targetCell.ice){targetCell.ice=0;AudioFX.ice();spawnIceShards(p.x,p.y);}
          if(targetCell.dirt){targetCell.dirt=0;goalState.cleaned++;AudioFX.dirt();spawnDirtSplash(p.x,p.y);}
        }
        if(score>scoreBefore)addFloat(p.x,p.y,`+${score-scoreBefore}`,"#ffe066",21);
      }
      await waitActive(160);
      if(finished){busy=false;return;}
      gravity();fill();await animateFall();await afterFallBones();
    }else{
      const removed=new Set();
      const directKennels=[];
      addWave(p.x,p.y,2.15,"#ffb347");shake=10;AudioFX.bomb();
      for(let y=Math.max(0,p.y-1);y<=Math.min(rows-1,p.y+1);y++){
        for(let x=Math.max(0,p.x-1);x<=Math.min(cols-1,p.x+1);x++){
          const c=board[y][x];
          if(c.hole)continue;
          if(c.kennel>0){
            directKennels.push({x,y});
          }else if(c.tile){
            clearOne(x,y,removed,{ignoreIce:true});
          }else{
            if(c.ice){c.ice=0;AudioFX.ice();spawnIceShards(x,y);}
            if(c.dirt){c.dirt=0;goalState.cleaned++;AudioFX.dirt();spawnDirtSplash(x,y);}
          }
        }
      }
      for(const k of directKennels){
        const c=board[k.y][k.x];
        if(!c.kennel)continue;
        let hitByNeighbor=false;
        for(const key of removed){
          const [rx,ry]=key.split(",").map(Number);
          if(Math.abs(rx-k.x)<=1&&Math.abs(ry-k.y)<=1){hitByNeighbor=true;break;}
        }
        if(!hitByNeighbor){
          c.kennel--;
          const destroyed=c.kennel<=0;
          addScore(20);
          AudioFX.wood();
          spawnWoodSplinters(k.x,k.y,destroyed);
          if(destroyed){
            c.kennel=0;
            if(!c.tile)c.tile=makeTile(randomType(),0);
          }
        }
      }
      if(score>scoreBefore)addFloat(p.x,p.y,`+${score-scoreBefore}`,"#ffe066",23);
      await waitActive(170);
      if(finished){busy=false;return;}
      gravity();fill();await animateFall();await afterFallBones();
    }
    Platform.save();await resolveMatches();busy=false;updateHud();
  }
  document.querySelectorAll("[data-boost]").forEach(btn=>btn.addEventListener("click",async()=>{
    if(paused||finished||busy||adActive||secondChanceOpen||bonusRunning)return;
    resetIdle();AudioFX.click();
    const name=btn.dataset.boost;
    if((Number(Platform.data.boosters[name])||0)<=0){
      boost=null;document.querySelectorAll(".booster").forEach(b=>b.classList.remove("active"));
      await runRewarded(()=>{
        Platform.data.boosters[name]=(Number(Platform.data.boosters[name])||0)+1;
        Platform.save();updateHud();
      },()=>{
        toast(trn("boosterGot").replace("{name}",trn(name)));
      });
      return;
    }
    if(name==="whistle"){
      boost="whistle";
      await useBoosterAt({x:0,y:0});
      return;
    }
    if(boost===name){
      boost=null;btn.classList.remove("active");return;
    }
    boost=name;
    document.querySelectorAll(".booster").forEach(b=>b.classList.toggle("active",b===btn));
    toast(trn("needSelect"));
  }));
  $("secondChanceAdBtn").onclick=async()=>{
    if(!secondChanceOpen||finished||adActive)return;
    AudioFX.click();
    let granted=false;
    const ok=await runRewarded(()=>{
      granted=true;
      if(mode==="blitz"){
        seconds+=15;
        usedTimeAd=true;
      }else{
        moves+=5;
      }
      usedSecondChance=true;
      updateHud();
    });
    if(ok&&granted){
      secondChanceOpen=false;
      show("gameScreen");
      toast(trn("reward"));
      if(!finished&&!document.hidden){
        paused=false;resetIdle();Platform.start();AudioFX.resume();
        startBlitzTimer();
      }
      if(!hasMoves()){
        busy=true;
        await shuffleBoard();
        busy=false;
      }
    }else{
      toast(trn("adCancelled"));
    }
  };
  $("secondChanceSkipBtn").onclick=()=>{
    if(!secondChanceOpen||finished||adActive)return;
    AudioFX.resume();
    AudioFX.click();
    secondChanceOpen=false;
    finishLevel(false,0);
  };
  $("campaignBtn").onclick=()=>{AudioFX.click();start("campaign");};
  $("dailyChallengeBtn").onclick=()=>{AudioFX.click();start("daily");};
  $("levelsBtn").onclick=()=>{AudioFX.click();openLevelsScreen();};
  $("closeLevels").onclick=()=>{AudioFX.click();updateHud();show("home");};
  $("helpBtn").onclick=()=>{AudioFX.click();openHelpScreen();};
  $("closeHelp").onclick=()=>{AudioFX.click();closeHelpScreen();};
  $("dailyRewardBtn").onclick=()=>{AudioFX.click();openDailyRewardScreen();};
  $("closeDailyReward").onclick=()=>{AudioFX.click();updateHud();show("home");};
  $("claimDailyRewardBtn").onclick=async()=>{
    const st=getDailyRewardState();
    if(st.claimedToday)return;
    const reward=DAILY_REWARDS[st.nextIndex];
    grantBoosters(reward.grant);
    Platform.data.lastDailyRewardDate=todayKey();
    Platform.data.dailyStreak=st.nextIndex+1;
    await Platform.save();
    AudioFX.win();
    renderDailyRewardScreen();
    updateHud();
    toast(`${trn("reward")} ${formatReward(reward.grant)}`);
  };
  $("starChestBtn").onclick=()=>{AudioFX.click();openStarChestScreen();};
  $("closeStarChest").onclick=()=>{AudioFX.click();updateHud();show("home");};
  $("claimStarChestBtn").onclick=async()=>{
    const sc=getStarChestState();
    if(sc.available<=0)return;
    grantBoosters(sc.reward);
    Platform.data.starChestsClaimed=sc.claimed+1;
    await Platform.save();
    AudioFX.win();
    renderStarChestScreen();
    updateHud();
    toast(trn("chestOpened").replace("{reward}",formatReward(sc.reward)));
  };
  $("themesBtn").onclick=()=>{AudioFX.click();openThemesScreen();};
  $("closeThemes").onclick=()=>{AudioFX.click();updateHud();show("home");};

  $("pauseLevelsBtn").onclick=()=>{
    AudioFX.resume();AudioFX.click();
    paused=true;finished=true;secondChanceOpen=false;bonusRunning=false;resetIdle();Platform.stop();clearInterval(timer);timer=null;
    openLevelsScreen();
  };
  $("resultLevelsBtn").onclick=async()=>{
    AudioFX.click();paused=true;finished=true;secondChanceOpen=false;bonusRunning=false;resetIdle();Platform.stop();clearInterval(timer);timer=null;
    await runFullscreen();openLevelsScreen();
  };
  $("blitzBtn").onclick=()=>{AudioFX.click();start("blitz");};
  $("pauseBtn").onclick=()=>{AudioFX.click();pause();};
  $("resumeBtn").onclick=resume;
  $("homeBtn").onclick=()=>{
    AudioFX.resume();AudioFX.click();
    paused=true;finished=true;secondChanceOpen=false;bonusRunning=false;resetIdle();Platform.stop();clearInterval(timer);timer=null;
    updateHud();show("home");
  };
  $("resultHomeBtn").onclick=async()=>{
    AudioFX.click();paused=true;finished=true;secondChanceOpen=false;bonusRunning=false;resetIdle();Platform.stop();clearInterval(timer);timer=null;
    await runFullscreen();updateHud();show("home");
  };
  $("nextBtn").onclick=continueAfterResult;
  $("rewardBtn").onclick=async()=>{
    if(paused||finished||adActive||secondChanceOpen||bonusRunning)return;
    if(mode==="blitz"&&usedTimeAd)return;
    AudioFX.click();
    await runRewarded(()=>{
      if(mode==="blitz"){seconds+=15;usedTimeAd=true;}else moves+=5;
      updateHud();
    },()=>toast(trn("reward")));
  };
  $("musicBtn").onclick=()=>{
    Platform.data.music=Platform.data.music===false;
    AudioFX.setMusicMuted(!Platform.data.music);
    updateAudioButtons();
    if(Platform.data.sound!==false)AudioFX.click();
    Platform.save();
  };
  $("soundBtn").onclick=()=>{
    Platform.data.sound=Platform.data.sound===false;
    AudioFX.setMuted(!Platform.data.sound);
    updateAudioButtons();
    if(Platform.data.sound)AudioFX.click();
    Platform.save();
  };
  $("leaderBtn").onclick=()=>{AudioFX.click();show("leaderScreen");loadLeaders("levelsTop");};
  $("closeLeader").onclick=()=>{AudioFX.click();show("home");};
  async function loadLeaders(id){
    $("leaderContent").textContent=lang==="ru"?"Загрузка…":"Loading…";const result=await Platform.leaders(id),entries=result.entries||[];
    $("leaderContent").innerHTML=entries.length?entries.map((e,i)=>`<div class="leader-row"><span>${i+1}. ${escapeHtml(e.player?.publicName||"Player")}</span><b>${Number(e.score||0).toLocaleString()}</b></div>`).join(""):(lang==="ru"?"Пока нет результатов":"No scores yet");
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  document.querySelectorAll("[data-board]").forEach(btn=>btn.onclick=()=>{
    AudioFX.click();
    document.querySelectorAll("[data-board]").forEach(b=>b.classList.toggle("active",b===btn));
    loadLeaders(btn.dataset.board);
  });
  document.addEventListener("contextmenu",e=>e.preventDefault());
  document.addEventListener("dragstart",e=>e.preventDefault());
  document.addEventListener("keydown",e=>{
    if(e.code!=="Escape")return;
    if(!$("helpScreen").classList.contains("hidden"))closeHelpScreen();
    else if(!$("levelsScreen").classList.contains("hidden")){updateHud();show("home");}
    else if(!$("dailyRewardScreen").classList.contains("hidden")){updateHud();show("home");}
    else if(!$("starChestScreen").classList.contains("hidden")){updateHud();show("home");}
    else if(!$("themesScreen").classList.contains("hidden")){updateHud();show("home");}
    else if(!$("leaderScreen").classList.contains("hidden"))show("home");
    else if(!$("pauseScreen").classList.contains("hidden"))resume();
    else if(isActiveGameplay())pause();
  });
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&isActiveGameplay()&&!adActive)pause();});
  window.addEventListener("blur",()=>{if(isActiveGameplay()&&!adActive)pause();});
  window.addEventListener("resize",resize);
  setInterval(()=>{
    if(paused||finished||busy||adActive||secondChanceOpen||bonusRunning||hint||$("gameScreen").classList.contains("hidden")||!$("helpScreen").classList.contains("hidden"))return;
    if(Date.now()-lastInput>=5000)hint=findHintMove();
  },500);
  async function boot(){
    try{
      await Platform.init();
    }catch(err){
      console.warn("Platform init error",err);
    }
    lang=Platform.lang;document.documentElement.lang=lang;
    document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=trn(el.dataset.i18n);});
    Platform.data.sound=Platform.data.sound!==false;
    Platform.data.music=Platform.data.music!==false;
    AudioFX.setMuted(!Platform.data.sound);
    AudioFX.setMusicMuted(!Platform.data.music);
    applyTheme(Platform.data.theme);
    Sprites.setAccessory(Platform.data.accessory);
    Sprites.build();
    updateAudioButtons();
    updateHud();
    show("home");
    const loader=$("loader");
    if(loader)loader.classList.add("hidden");
    Platform.ready();
    requestAnimationFrame(draw);
  }
  boot();
})();