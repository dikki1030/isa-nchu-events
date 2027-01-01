// Calendar in Asia/Taipei. Dates are visual themes, never ISA event notices.
// 2027 reference: https://www.timeanddate.com/holidays/india/2027
(()=>{
  const themes=[
    ['auto','Automatic','Follow the calendar','自動','依日期切換'],
    ['newyear','New Year','Fireworks · 1 Jan','元旦','煙火 · 1 月 1 日'],
    ['rangoli','Rangoli','Geometric flower patterns','印度彩繪地飾','彩繪地飾'],
    ['kite','Makar Sankranti','Kites · 14 Jan','風箏節','風箏 · 1 月 14 日'],
    ['pot','Pongal','Harvest pot · 15 Jan','豐收節','陶鍋 · 1 月 15 日'],
    ['moon','Eid al-Fitr','Crescent · 10 Mar (tentative)','開齋節','新月 · 3 月 10 日（暫定）'],
    ['holi','Holi','Colour powders · 22 Mar','灑紅節','彩粉 · 3 月 22 日'],
    ['leaf','Ugadi','Mango leaves · 7 Apr','烏嘎迪新年','芒果葉 · 4 月 7 日'],
    ['wheat','Vaisakhi','Golden wheat · 14 Apr','豐收新年','麥穗 · 4 月 14 日'],
    ['rakhi','Raksha Bandhan','Rakhi thread · 17 Aug','兄妹節','彩繩 · 8 月 17 日'],
    ['petals','Onam','Pookalam flowers · 12 Sep','歐南節','鮮花地毯 · 9 月 12 日'],
    ['sticks','Navratri','Dandiya sticks · Oct','九夜節','彩棒 · 10 月'],
    ['diya','Diwali','Clay lamps · 29 Oct','排燈節','油燈 · 10 月 29 日'],
    ['star','Christmas','Paper stars · 25 Dec','聖誕節','紙星星 · 12 月 25 日'],
    ['off','Off','No festival decorations','關閉','不顯示裝飾']
  ];
  function calendar(){
    const [year,m,d]=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).filter(p=>['year','month','day'].includes(p.type)).sort((a,b)=>['year','month','day'].indexOf(a.type)-['year','month','day'].indexOf(b.type)).map(p=>+p.value);
    if((year===2027&&m===1&&d<=3)||(year===2026&&m===12&&d===31))return 'newyear';
    if(m===12&&d>=21&&d<=26)return 'star';
    if(year!==2027)return 'rangoli';
    const date=m*100+d;
    return [[112,114,'kite'],[115,117,'pot'],[309,311,'moon'],[320,323,'holi'],[406,408,'leaf'],[413,415,'wheat'],[816,818,'rakhi'],[909,913,'petals'],[1001,1009,'sticks'],[1026,1101,'diya']].find(([a,b])=>a<=date&&date<=b)?.[2]||'rangoli';
  }
  const petals=(count,shape)=>Array.from({length:count},(_,i)=>'<g transform="rotate('+i*360/count+' 50 50)">'+shape+'</g>').join('');
  const flower=petals(12,'<path d="M50 8Q26 34 50 49Q74 34 50 8Z" fill="#ed7a28" stroke="#ffd57c" stroke-width="2"/>')+petals(12,'<ellipse cx="50" cy="35" rx="5" ry="14" fill="#ffca45" stroke="#c54125"/>')+'<circle cx="50" cy="50" r="9" fill="#ae2543"/>';
  const motifs={
    newyear:petals(16,'<path d="M50 6v15" stroke="#ffae42" stroke-linecap="round" stroke-width="3"/><circle cx="50" cy="27" r="2" fill="#fa6486"/>')+petals(8,'<path d="M50 32v9" stroke="#24d9ba" stroke-width="4" stroke-linecap="round"/>')+'<circle cx="50" cy="50" r="4" fill="#ffbd61"/>',
    rangoli:petals(8,'<path d="M50 3Q20 29 50 50Q80 29 50 3Z" stroke="#e47b26" stroke-width="2.5" fill="none"/><circle cx="50" cy="19" r="4" fill="#19af90"/>')+petals(8,'<path d="M50 24L60 40L50 52L40 40Z" fill="none" stroke="#efa34a" stroke-width="2.5"/>')+'<circle cx="50" cy="50" r="7" fill="#e17c39"/>',
    petals:flower,
    diya:'<path d="M49 60Q21 44 51 5Q78 42 49 60" fill="#ff971b" class="wick"/><path d="M49 61Q36 49 51 27Q65 50 49 61" fill="#fff4a1"/><path d="M5 57Q50 70 95 57Q52 127 5 57" fill="#bc4423" stroke="#ffa53e" stroke-width="3"/><path d="M15 66Q50 83 85 66" fill="none" stroke="#ffc859" stroke-width="4"/><circle cx="50" cy="80" r="4" fill="#ffe5ae"/>',
    kite:'<path d="M54 66Q7 72 27 99" fill="none" stroke="#f29636" stroke-width="2"/><path d="M50 5L90 33L51 70L13 33Z" fill="#ed654e"/><path d="M50 5L90 33H50V70L13 33H50" fill="#14b19d"/><path d="M14 33Q50 11 89 33M50 5V70" fill="none" stroke="#ffdfa3" stroke-width="2"/><path d="M51 68L38 83L62 81Z" fill="#ffb642"/>',
    pot:'<path d="M46 77Q26 50 7 11M51 75L87 10" fill="none" stroke="#59b677" stroke-width="5"/><path d="M25 40H75Q62 48 78 62Q88 81 68 94H32Q12 81 22 62Q38 48 25 40" fill="#cf5530"/><path d="M21 66Q50 80 79 66M24 76Q50 89 76 76" stroke="#ffd140" stroke-width="5" fill="none"/><path d="M24 42Q12 28 31 27Q40 7 53 22Q76 14 76 41Q59 38 59 52T44 42Z" fill="#fff1db"/>',
    moon:'<path d="M67 9A42 42 0 1 0 93 66A39 39 0 0 1 67 9" fill="#ffc05d"/><path d="M72 21L77 34L91 34L80 43L84 57L72 49L60 57L64 43L53 34L67 34Z" fill="#39bc99"/>',
    holi:Array.from({length:65},(_,i)=>'<circle cx="'+(50+Math.cos(i*3.7)*(i%40))+'" cy="'+(50+Math.sin(i*3.7)*(i%40))+'" r="'+(2+i%7)+'" fill="'+['#ff4376','#10cdb2','#fa8e19','#a475ff'][i%4]+'"/>').join(''),
    leaf:'<path d="M3 18Q50 38 97 18" fill="none" stroke="#b07e25" stroke-width="3"/>'+[17,39,61,83].map((x,i)=>'<path d="M'+x+' 24q-21 22 4 60q20 -35 -4 -60" fill="'+(i%2?'#139979':'#83ab37')+'"/><circle cx="'+x+'" cy="24" r="7" fill="#ffab32"/>').join(''),
    wheat:'<path d="M50 94V11" stroke="#de8c26" stroke-width="4"/>'+[25,40,55,70].map(y=>'<path d="M50 '+y+'q-5 -19 -24 -20q1 17 24 20q6 -19 24 -20q-1 17 -24 20" fill="#efa92a"/>').join(''),
    rakhi:'<path d="M1 20L99 80M1 26L99 86" stroke="#df4b36" stroke-width="3"/><g transform="translate(18 18) scale(.64)">'+flower+'</g>',
    sticks:[-40,40].map((a,i)=>'<g transform="rotate('+a+' 50 50)"><rect x="44" y="4" width="12" height="92" rx="5" fill="'+(i?'#ff6959':'#14b5ab')+'"/><path d="M44 13h12M44 22h12M44 31h12M44 71h12M44 81h12" stroke="#ffcf5b" stroke-width="5"/></g>').join(''),
    star:petals(5,'<path d="M50 3L64 43L50 50L36 43Z" fill="#e35243"/><path d="M50 3L64 43L50 50Z" fill="#ffd278"/>')
  };
  const svg=k=>'<svg viewBox="0 0 100 100" aria-hidden="true">'+(motifs[k]||'')+'</svg>';
  const decor=document.createElement('div');decor.className='festival-art';decor.setAttribute('aria-hidden','true');
  document.body.append(decor);
  const button=document.getElementById('festival-switch');
  const modal=document.createElement('dialog');modal.id='festival-menu';modal.setAttribute('aria-label','Festivals of India');
  document.body.append(modal);
  const zh=document.documentElement.lang==='zh-Hant'||new URLSearchParams(location.search).get('lang')==='zh';
  const getName=theme=>theme[zh?3:1];
  modal.innerHTML='<div class="row"><h2>'+(zh?'印度節慶':'Festivals of India')+'</h2><button class="close-festival" aria-label="Close festivals">×</button></div><p>'+(zh?'2027 年節慶背景，依台灣時間切換。各地日期可能不同，並非活動公告。':'Choose a background for every page. Automatic follows the 2027 calendar in Taiwan time. Dates vary by region and do not indicate ISA events.')+'</p><div class="options"></div><a href="https://www.timeanddate.com/holidays/india/2027" target="_blank" rel="noopener">'+(zh?'印度節慶日曆':'India calendar')+' ↗</a>';
  let choice='auto',active;
  try{choice=localStorage.getItem('isaFestival')||choice}catch{}
  if(!themes.some(t=>t[0]===choice))choice='auto';
  function paint(){
    const key=choice==='auto'?calendar():choice;
    button.querySelector('small').textContent=getName(themes.find(t=>t[0]===key));
    modal.querySelectorAll('.options button').forEach(b=>b.setAttribute('aria-pressed',b.value===choice));
    if(active===key)return;
    active=key;decor.dataset.kind=key;
    const sky=document.querySelector('.arrival-sky');
    if(sky){
      sky.querySelectorAll('.year-message,.year-sky').forEach(n=>n.remove());
      if(key==='newyear'){
        const greeting=document.createElement('div');
        greeting.className='year-message';
        greeting.textContent=zh?'2027 新年快樂！':'Happy New Year 2027!';
        sky.querySelector('.lead .label').after(greeting);
        const sparks=document.createElement('div');
        sparks.className='year-sky';sparks.setAttribute('aria-hidden','true');
        sparks.innerHTML=svg(key).repeat(4);
        sky.prepend(sparks);
      }
    }
    decor.innerHTML=key==='off'?'':Array.from({length:6},(_,i)=>'<i style="--n:'+i+'">'+svg(key)+'</i>').join('');
  }
  themes.forEach(t=>{
    const option=document.createElement('button');option.value=t[0];
    option.innerHTML=(motifs[t[0]]?svg(t[0]):'<b aria-hidden="true">'+(t[0]==='auto'?'✳':'⊘')+'</b>')+'<span>'+getName(t)+'<small>'+t[zh?4:2]+'</small></span>';
    option.onclick=()=>{choice=t[0];try{localStorage.setItem('isaFestival',choice)}catch{}paint();modal.close()};
    modal.querySelector('.options').append(option);
  });
  button.onclick=()=>modal.showModal();modal.querySelector('.close-festival').onclick=()=>modal.close();
  paint();setInterval(()=>{if(choice==='auto'&&!document.hidden)paint()},60000);
  document.querySelectorAll('.milestones').forEach(section=>{
    const rail=section.querySelector('.history-scroll');
    section.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*rail.firstElementChild.offsetWidth,behavior:paused?'instant':'smooth'}));
    const update=()=>{const [prev,next]=section.querySelectorAll('button');prev.disabled=rail.scrollLeft<3;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3};
    rail.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
  });
})();