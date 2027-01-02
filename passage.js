// Common artwork, local clocks and motion for the ISA field guide.
(()=>{
const q=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>Array.from(e.querySelectorAll(s));
const zh=document.documentElement.lang==='zh-Hant',t=(a,b)=>zh?b:a;
const moving=()=>document.documentElement.classList.contains('play');
const chapter=document.body.dataset.chapter;
const flower=(color='#ff9238')=>'<svg aria-hidden="true" viewBox="-60 -60 120 120">'+Array.from({length:14},(_,i)=>'<path fill="'+color+'" stroke="#381d55" stroke-width="1.2" transform="rotate('+i*360/14+')" d="M0 0Q-23 -37 0 -58Q23 -37 0 0Z"/>').join('')+'<circle r="22" fill="#ffdd62" stroke="#381d55" stroke-width="2"/><circle r="11" fill="#f35445"/></svg>';
if(chapter==='index'){
 const home=q('#home');
 home.insertAdjacentHTML('afterbegin','<svg class="sky-lines" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--hill)" d="M0 700Q260 770 550 620T1100 630T1440 405V800H0Z"/><path fill="var(--ridge)" d="M0 780Q380 810 660 670T1190 690T1440 560V800H0Z"/><path fill="none" stroke="currentColor" opacity=".38" stroke-width="2" stroke-dasharray="6 9" d="M420 0Q1000 420 1320 28Q1490 -150 1250 380T1430 810"/></svg>');
 q('.earth-box').insertAdjacentHTML('beforeend','<div class="ticket-isa" aria-hidden="true"><small>ISA &nbsp; / &nbsp; NCHU</small><b>IND ✈ TPE</b><i></i></div>');
 const origin=q('.origin');
 const labelTicket=()=>{const route=origin.textContent.match(/[A-Z]{3}(?=\s*→)/);q('.ticket-isa b').textContent=(route?.[0]||'India')+' ✈ TPE'};
 new MutationObserver(labelTicket).observe(origin,{subtree:true,childList:true,characterData:true});labelTicket();
 q('.isa-heading').insertAdjacentHTML('beforeend','<span class="ink-note">'+t('Hello, Taichung!','臺中，你好！')+'</span>');
 let first=false;
 try{first=!location.hash&&!sessionStorage.getItem('isa-welcome');sessionStorage.setItem('isa-welcome','1')}catch{}
 if(first&&moving()){
  const welcome=document.createElement('div');welcome.className='isa-intro';welcome.setAttribute('aria-hidden','true');
  welcome.innerHTML=flower('#ff984f')+'<img src="mark.svg?v=isa" alt="">';
  document.body.append(welcome);
  welcome.addEventListener('animationend',e=>{if(e.target===welcome)welcome.remove()});
  setTimeout(()=>welcome.remove(),1550);
 }
}
if(zh)all('a[href="#events-2026"]').forEach(a=>a.textContent='活動故事');
if(zh&&q('#events-2026 h2 em'))q('#events-2026 h2 em').textContent='活動故事';
if(chapter==='blog'){
 const meter=document.createElement('div');meter.className='read-line';document.body.append(meter);
 const update=()=>meter.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
 addEventListener('scroll',update,{passive:true});update();
}
const connect=document.createElement('a');connect.className='footer-connect';connect.href='contact.html';connect.textContent=t('Let’s connect','聯絡我們')+' ↗';
q('.skyline-info .zone').after(connect);
q('.return-isa').innerHTML='<span aria-hidden="true">✈</span>';
const gallery=q('.photo-grid');
if(gallery){
 const album=q('.filterbar',q('#roll'));
 for(const [hash,i] of [['diwali-album',1],['welcome-album',2],['parade-album',3]]){
  const pick=()=>{if(location.hash==='#'+hash){all('button',album)[i].click();q('#roll').scrollIntoView({block:'start'})}};
  addEventListener('hashchange',pick);pick();
 }
}
all('.isa-poster:has(b)').forEach(el=>el.insertAdjacentHTML('beforeend',flower('#ff6460')));
const cards=all('.timeline article');
if(cards.length){
 const tabs=all('.event-dates button');
 const tones=['#ffb74f','#f3abde','#b9a7fa','#63dfde','#ffc58b','#b5ee9d'];
 const paint=i=>{
  const section=cards[i].closest('section');section.style.setProperty('--tone',tones[i]);section.dataset.story=i;
  if(moving())q('.artwork',cards[i]).animate([{clipPath:'inset(0 100% 0 0 round 18px)'},{clipPath:'inset(0 0 0 0 round 18px)'}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)'});
 };
 tabs.forEach((b,i)=>{
  b.style.setProperty('--event-number','"E.0'+(i+1)+'"');
  new MutationObserver(()=>{if(b.getAttribute('aria-pressed')==='true')paint(i)}).observe(b,{attributes:true,attributeFilter:['aria-pressed']});
 });
 paint(Math.max(0,tabs.findIndex(b=>b.getAttribute('aria-pressed')==='true')));
 cards.slice(0,2).forEach((card,i)=>{
  const a=document.createElement('a');a.href='events.html#'+(i?'welcome':'diwali')+'-album';a.className='browse-isa';a.textContent=t('Browse ','瀏覽 ')+(i?126:165)+t(' photos →',' 張照片 →');card.append(a);
 });
 const lamp='<svg viewBox="0 0 96 92" aria-hidden="true"><path d="M4 50Q48 60 92 50Q46 126 4 50" fill="#b93630" stroke="#ffb833" stroke-width="4"/><path class="wick" d="M48 50Q21 43 49 3Q76 43 48 50" fill="#ffcb46"/><path d="M48 49Q36 45 48 26Q60 45 48 49" fill="#fff7cb"/></svg>';
 q('.cover-wrap',cards[0])?.insertAdjacentHTML('beforeend','<div class="diya-isa">'+lamp+'</div>');
}

// Each suitcase object opens an existing, sourced guide answer.
if(chapter==='guide'){
 const icons=[
 ['Passport','護照',9,'<rect x="14" y="6" width="44" height="60" rx="5" fill="#273989"/><circle cx="36" cy="32" r="13"/><ellipse cx="36" cy="32" rx="6" ry="13"/><path d="M23 32h26M27 53h18"/>'],
 ['Documents','文件',1,'<path fill="#fd8252" d="M6 18h20l8 7h32v36H6Z"/><path fill="#fff8da" d="M14 9h44v45H14Z"/><path d="M23 19h27M23 27h20"/><path fill="#ffca46" d="M5 34h62l-5 28H10Z"/>'],
 ['Arrival','抵達',0,'<path fill="#fff3d5" d="M3 17h66v38H3Z"/><path stroke-dasharray="4 4" d="M52 17v38"/><path fill="#e95854" d="M11 33h10l-5-12h6l12 12h10v5H34L22 50h-6l5-12H11z"/>'],
 ['Dorm key','宿舍鑰匙',4,'<path fill="#ffba39" fill-rule="evenodd" d="M28 35a17 17 0 1 1 9 8L19 61H6V49H15V42H21ZM47 17a6 6 0 1 0 .1 0"/>'],
 ['Campus taxi','搭車到校',5,'<path fill="#ffd446" d="M6 32l10-15h40l10 15v23H6Z"/><path d="M9 33h54M27 17v-6h18v6M14 55v7M58 55v7"/><circle cx="18" cy="43" r="4"/><circle cx="54" cy="43" r="4"/>'],
 ['Money','銀行',11,'<rect x="9" y="12" width="50" height="40" rx="6" fill="#a55b39"/><rect x="6" y="19" width="58" height="42" rx="6" fill="#fa7451"/><path fill="#ffd057" d="M46 32h21v16H46a8 8 0 0 1 0-16Z"/><circle cx="49" cy="40" r="2"/>'],
 ['Student ID','學生證',8,'<rect x="5" y="15" width="62" height="45" rx="5" fill="#fcf4dc"/><circle cx="23" cy="33" r="7" fill="#ed8762"/><path fill="#635ec3" d="M11 52Q23 30 35 52Z"/><path d="M41 30h18M41 38h18M41 46h10"/>'],
 ['Health','健康檢查',10,'<rect x="23" y="9" width="26" height="18" rx="5"/><rect x="6" y="20" width="60" height="42" rx="8" fill="#ef6052"/><path stroke="#fff" stroke-width="7" d="M36 29v24M24 41h24"/>']
 ];
 const bag=document.createElement('div');bag.className='case-isa wrap';
 bag.innerHTML='<div><div class="label">01 &nbsp; / &nbsp; '+t('Before classes','開學前')+'</div><h2>'+t('Unpack your <em>first week.</em>','開箱你的<em>第一週</em>')+'</h2><p>'+t('Choose an item to jump to its answer.','選一個物品，查看相關解答。')+'</p></div><div class="suitcase"><div class="case-lid" aria-hidden="true">IND ✈ TPE</div></div>';
 q('.guide-body').before(bag);
 icons.forEach(([en,cn,id,path],i)=>{
  const b=document.createElement('button');b.style.setProperty('--i',i);b.innerHTML='<svg aria-hidden="true" viewBox="0 0 72 72" stroke="'+(i?'#30264e':'#ffdb70')+'" stroke-width="2.4" stroke-linejoin="round" fill="none">'+path+'</svg>'+t(en,cn);
  b.onclick=()=>{const search=q('#questions input');search.value='';q('#questions .years button').click();
  const item=q('.answers').children[id],trigger=q('button,summary',item);
  if(trigger.tagName==='SUMMARY')item.open=true;else if(trigger.getAttribute('aria-expanded')!=='true')trigger.click();
  trigger.focus({preventScroll:true});item.scrollIntoView({block:'center',behavior:moving()?'smooth':'instant'})};
  q('.suitcase',bag).append(b);
 });
 const open=()=>bag.classList.add('unpacked');
 bag.onfocusin=open;
 new IntersectionObserver(([entry],obs)=>{if(entry.isIntersecting){open();obs.disconnect()}},{threshold:.24}).observe(bag);
}
const show=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return;show.unobserve(target);
 if(moving())target.animate([{opacity:.2,translate:'0 24px',rotate:'-2deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:570,easing:'cubic-bezier(.18,.8,.26,1)'});
}));
all('.story-ink,.isa-clocks,.album,.dispatches article,.roster .panel,.past-event').forEach(el=>show.observe(el));
})();

// Interactive SVG controls share the site's existing handlers and accessible names.
(()=>{
 const tool=document.querySelector('.utility');
 const svg=body=>'<svg class="glyph" width="25" height="25" viewBox="0 0 32 32" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" fill="none" aria-hidden="true">'+body+'</svg>';
 tool.querySelector('.lookup').innerHTML=svg('<g class="lens"><circle cx="13" cy="13" r="8.5"/><path d="m19 19 8 8" stroke-width="4"/><path class="glint" d="M8 13a5 5 0 0 1 5-5"/><path class="cross" d="M9 13h8m-4-4v8"/></g><path class="spark" d="M25 2v7m-3.5-3.5h7"/>');
 tool.querySelector('.palette').innerHTML=svg('<g class="day"><circle cx="16" cy="16" r="6" fill="currentColor"/>'+Array.from({length:8},(_,i)=>'<path d="M16 3v3" transform="rotate('+i*45+' 16 16)"/>').join('')+'</g><g class="night"><path d="M14 4a12 12 0 1 0 14 15A10 10 0 0 1 14 4" fill="currentColor"/><path d="M23 3v7m-3.5-3.5h7M27 12v3m-1.5-1.5h3"/></g>');
 const control=tool.querySelector('.motion');
 let old;
 function paint(){
  const stop=document.documentElement.classList.contains('paused');
  const points=stop?['9,5 17,10 17,22 9,27','17,10 27,16 27,16 17,22']:['8,6 13,6 13,26 8,26','19,6 24,6 24,26 19,26'];
  control.innerHTML=svg(points.map((p,i)=>'<polygon fill="currentColor" stroke-width="1.5" points="'+p+'">'+(old&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'<animate attributeName="points" from="'+old[i]+'" to="'+p+'" dur=".24s" fill="freeze"/>':'')+'</polygon>').join(''));
  old=points;
 }
 paint();document.addEventListener('motionchange',paint);
})();
