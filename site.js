document.documentElement.classList.add('js');
const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.addEventListener('click',()=>{if(nav.classList.contains('open'))toggle(false)});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}
});

const root=document.documentElement;
const control=document.querySelector('.motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
try{paused=JSON.parse(localStorage.getItem('isaPaused'))??paused}catch{}
if(reduced.matches)paused=true;
reduced.addEventListener('change',e=>{if(e.matches){paused=true;motion()}});
const wheel=document.querySelector('.wheel');
const gallery=document.querySelector('.gallery');
const viewer=document.querySelector('.viewer');
const slides=[...document.querySelectorAll('.enlarge img')];
const thumbs=[...document.querySelectorAll('.thumb')];
let current=0;
function schedule(){
  if(!gallery)return;
  gallery.classList.toggle('hold',paused||document.hidden||viewer.open||document.querySelector("#explorer[open]")||
    (matchMedia('(hover:hover)').matches&&gallery.matches(':hover'))||
    !!gallery.querySelector(':focus-visible'));
}
function advance(step){
  if(!step)return;
  const old=slides[current];
  current=(current+step+slides.length)%slides.length;
  if(!paused&&!viewer.open){
    const direction=Math.sign(step);
    const cut=old.cloneNode(false);
    cut.removeAttribute('class');cut.className='outgoing';cut.setAttribute('aria-hidden','true');
    old.parentElement.append(cut);
    cut.animate([
      {transform:'translateX(0) rotate(0)',opacity:1},
      {transform:'translateX('+(-direction*14)+'%) rotate('+(-direction*4)+'deg)',opacity:.92,offset:.4},
      {transform:'translateX('+(-direction*102)+'%) rotate('+(-direction*13)+'deg)',opacity:.15}
    ],{duration:690,easing:'cubic-bezier(.35,.02,.16,1)'}).onfinish=()=>cut.remove();
  }
  const slide=slides[current];
  slides.forEach((el,i)=>{
    el.classList.toggle('current',i===current);
    el.setAttribute('aria-hidden',i!==current);
    thumbs[i].setAttribute('aria-pressed',i===current);
  });
  document.querySelector('#caption').textContent=slide.dataset.title;
  document.querySelector('.slide-index').textContent='0'+(current+1)+' / 0'+slides.length;
  document.querySelectorAll('.album-link').forEach(a=>a.href=slide.dataset.url);
  if(viewer.open)syncViewer();
  if(!paused)document.querySelector('#caption').animate([
    {opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}
  ],{duration:430,easing:'ease-out'});
  gallery.querySelector('.album-link').textContent=slide.dataset.url.includes('instagram.com')?'See post ↗':'View album ↗';
  schedule();
}
function syncViewer(){
  const img=viewer.querySelector('img'),slide=slides[current];
  img.src=slide.src;img.alt=slide.alt;
  viewer.querySelector('a').textContent=slide.dataset.title+' ↗';
}
if(gallery){
  const open=gallery.querySelector('.enlarge');
  thumbs.forEach((btn,i)=>{
    btn.onclick=()=>advance(i-current);
    btn.addEventListener('animationend',e=>{
      if(e.animationName==='progress'&&i===current)advance(1);
    });
  });
  for(const name of ['mouseenter','mouseleave','focusin','focusout'])
    gallery.addEventListener(name,()=>requestAnimationFrame(schedule));
  open.onclick=()=>{syncViewer();viewer.showModal();schedule()};
  viewer.onclose=schedule;
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
  for(const el of [gallery,viewer]){
    el.onkeydown=e=>{
      if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
    };
  }
  for(const surface of [open,viewer.querySelector('img')]){
    let start,swiped=false;
    surface.onpointerdown=e=>{
      if(!e.isPrimary)return;
      start=[e.clientX,e.clientY];swiped=false;
      surface.setPointerCapture(e.pointerId);
    };
    const resetDrag=()=>{
      start=null;
      slides[current].style.removeProperty('translate');
      surface.classList.remove('pulling');
    };
    surface.onpointermove=e=>{
      if(!start||paused||surface!==open)return;
      const dx=e.clientX-start[0];
      if(Math.abs(dx)>6){
        surface.classList.add('pulling');
        slides[current].style.translate=Math.max(-60,Math.min(60,dx*.5))+'px';
      }
    };
    surface.onpointercancel=resetDrag;
    surface.onpointerup=e=>{
      if(!start)return;
      const dx=e.clientX-start[0],dy=e.clientY-start[1];
      resetDrag();
      if(Math.abs(dx)>Math.max(35,Math.abs(dy))){swiped=true;advance(dx<0?1:-1)}
    };
    surface.addEventListener('click',e=>{if(swiped&&e.detail){e.stopImmediatePropagation();swiped=false}},true);
    surface.ondragstart=()=>false;
  }
}
function motion(){
  root.classList.toggle('paused',paused);
  root.classList.toggle('play',!paused);
  control.textContent=paused?'▶':'Ⅱ';
  control.title=paused?'Play animation':'Pause animation';
  control.setAttribute('aria-label',control.title);
  if(wheel&&paused)wheel.style.transform='';
  schedule();
  document.dispatchEvent(new Event("motionchange"));
}
control.onclick=()=>{
  paused=!paused;
  try{localStorage.setItem('isaPaused',JSON.stringify(paused))}catch{}
  motion();
};
motion();
document.addEventListener('visibilitychange',schedule);
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>advance(Number(b.dataset.step)));
if(wheel){
  const stage=document.querySelector('.stage');
  const print=stage.querySelector('.print');
  stage.onpointermove=e=>{
    if(paused||e.pointerType==='touch')return;
    const r=stage.getBoundingClientRect();
    print.style.setProperty('--angleX',((.5-(e.clientY-r.top)/r.height)*7)+'deg');
    print.style.setProperty('--angleY',(((e.clientX-r.left)/r.width-.5)*-9)+'deg');
    wheel.style.transform='perspective(850px) rotateX('+((.5-(e.clientY-r.top)/r.height)*22)+'deg) rotateY('+((e.clientX/r.width-.5)*26)+'deg)';
  };
  stage.onpointerleave=()=>{
    wheel.style.transform='';
    print.style.removeProperty('--angleX');
    print.style.removeProperty('--angleY');
  };
}
const header=document.querySelector('header');
let scrollFrame=0;
function updateHeader(){
  if(scrollFrame)return;
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=0;
    const distance=Math.max(1,root.scrollHeight-innerHeight);
    header.classList.toggle('scrolled',scrollY>24);
    header.style.setProperty('--read',Math.max(0,Math.min(1,scrollY/distance)));
  });
}
window.addEventListener('resize',updateHeader);
updateHeader();
window.addEventListener('scroll',updateHeader,{passive:true});
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(isIntersecting){target.classList.add('is-visible');io.unobserve(target)}
  }),{threshold:.08});
  document.querySelectorAll('article,h2,.page h1,.album').forEach(el=>{
    el.dataset.reveal='';
    const peers=[...el.parentElement.children].filter(x=>x.tagName===el.tagName);
    el.style.setProperty('--delay',(peers.indexOf(el)%4)*80+'ms');
    io.observe(el);
  });
}
document.querySelectorAll('details').forEach((d,i)=>{
  const item=document.createElement('div'),button=document.createElement('button'),body=document.createElement('div'),inside=document.createElement('div');
  item.className='faq-item';button.textContent=d.querySelector('summary').textContent;
  body.className='faq-body';body.id='answer-'+i;
  button.setAttribute('aria-controls',body.id);
  inside.append(...[...d.children].slice(1));body.append(inside);item.append(button,body);
  function expand(on){
    button.setAttribute('aria-expanded',on);body.inert=!on;item.dataset.open=on;
  }
  expand(d.open);button.onclick=()=>expand(item.dataset.open!=='true');
  d.replaceWith(item);
});
// Follow the pointer only on the illustrated event cards.
document.querySelectorAll('.art').forEach(art=>{
  art.onpointermove=e=>{
    if(paused||e.pointerType!=='mouse')return;
    const box=art.getBoundingClientRect();
    art.style.setProperty('--rx',(0.5-(e.clientY-box.top)/box.height)*18+'deg');
    art.style.setProperty('--ry',((e.clientX-box.left)/box.width-0.5)*18+'deg');
  };
  art.onpointerleave=()=>{art.style.removeProperty('--rx');art.style.removeProperty('--ry')};
});

if(wheel) startLights();
function startLights(){
  const canvas=document.querySelector('.lights');
  const ctx=canvas.getContext('2d');
  const stage=canvas.parentElement;
  const tau=Math.PI*2;
  const colors=['#ffab42','#ffead1','#54efce','#ff6754'];
  let w,h,cx,cy,r,frame=0,last=0,clock=0,visible=true,theme=0;
  const dust=Array.from({length:14},()=>({x:Math.random(),y:Math.random(),v:9+Math.random()*34,s:.5+Math.random()*1.7}));
  let stars=[];
  function size(){
    const scale=Math.min(2,devicePixelRatio||1);
    w=stage.clientWidth;h=stage.clientHeight;
    canvas.width=w*scale;canvas.height=h*scale;
    canvas.style.width=w+'px';canvas.style.height=h+'px';
    ctx.setTransform(scale,0,0,scale,0,0);
    cx=wheel.offsetLeft+wheel.offsetWidth/2;
    cy=wheel.offsetTop+wheel.offsetHeight/2;
    if(wheel.offsetParent!==stage){
      const a=stage.getBoundingClientRect(),b=wheel.getBoundingClientRect();
      cx=b.left+b.width/2-a.left;cy=b.top+b.height/2-a.top;
    }
    r=wheel.offsetWidth*.47;
  }
// Festival lights run in the existing canvas loop, suspended when the hero leaves view.
function garland(){
  const bays=w<620?2:w<1020?3:5;
  const span=w/bays;
  const night=root.dataset.theme==='dark';
  const sway=Math.sin(clock*1.4)*2;
  const bulbs=Math.max(7,Math.min(15,Math.round(span/23)));
  ctx.save();
  for(let b=0;b<bays;b++){
    const sag=(w<620?15:21)+sway*Math.cos(b*2+clock*.45);
    const x=b*span;
    ctx.lineWidth=1.15;
    ctx.strokeStyle=night?'#ffdca777':'#92532777';
    ctx.beginPath();ctx.moveTo(x,-2);ctx.quadraticCurveTo(x+span/2,sag*2-2,x+span,-2);ctx.stroke();
    for(let j=1;j<bulbs;j++){
      const t=j/bulbs,k=b*bulbs+j;
      const bx=x+t*span,by=4*t*(1-t)*sag-2;
      const length=3+(j%2)*5;
      const shine=.55+.45*Math.sin(k*.83-clock*2.8);
      const color=night?['#ffae54','#ffda80','#fff3ad','#7df1d0'][k%4]:['#fe7a22','#d56c18','#f9a319','#138673'][k%4];
      ctx.save();ctx.translate(bx,by);ctx.rotate(.14*Math.sin(clock*2.3+b+j*.33));
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,length);ctx.stroke();
      const rad=2.3+shine*.8;
      ctx.shadowBlur=night?11:5;ctx.shadowColor=color;
      dot(0,length+rad,rad,color,.65+.35*shine);
      dot(0,length+rad,rad*2.8,color,.08+.09*shine);
      dot(0,length+rad,rad*.5,'#fff9d0',night?.92:.55);
      ctx.restore();
    }
  }
  ctx.restore();
}
let launchQueue=[],rockets=[];
function launch(x,y,delay){
  launchQueue.push({x,y,delay});
}
function celebrate(){
  if(paused)return;
  launchQueue=[];rockets=[];
  const top=Math.max(60,-stage.getBoundingClientRect().top+header.offsetHeight+20);
  const bottom=Math.min(h,innerHeight-stage.getBoundingClientRect().top);
  const available=Math.max(80,bottom-top);
  for(let i=0;i<7;i++){
    const target=[.17,.78,.43,.9,.08,.64,.31][i];
    launch(w*target,top+available*(.06+.34*((3*i)%7)/7),.39*i);
  }
}
function bloom(x,y,scale){
  const night=root.dataset.theme==='dark';
  const shades=night?['#ffb443','#ffe69b','#ff957c','#64f4cc']:['#ec6e13','#cc4774','#02887c','#bc4c12'];
  const main=shades[Math.floor(Math.random()*shades.length)];
  for(let j=0;j<72;j++){
    const a=tau*j/72;
    const speed=scale*(j%3===0?.5:.88+.15*Math.sin(8*a));
    stars.push({x,y,u:speed*Math.cos(a),v:speed*Math.sin(a),life:1,color:j%3===0?shades[1]:main});
  }
  stars=stars.slice(-310);
}
function sky(dt){
  for(const r of launchQueue){
    r.delay-=dt;
    if(r.delay<=0)rockets.push({...r,age:0});
  }
  launchQueue=launchQueue.filter(r=>r.delay>0);
  rockets=rockets.filter(r=>{
    r.age+=dt;
    if(r.age>=.68){bloom(r.x,r.y,Math.min(225,w*.34));return false}
    for(let j=0;j<16;j++){
      const q=1-Math.max(0,(r.age-j*.006)/.68);
      dot(r.x+q*34,r.y+(h-r.y)*q*q,2-j*.09,colors[0],(1-j/16)*.86);
    }
    return true;
  });
}
const celebrateButton=stage.querySelector('.celebrate');
celebrateButton.onclick=celebrate;
wheel.addEventListener('click',celebrate);
stage.querySelector('.tiranga').addEventListener('click',celebrate);

  function burst(){
    size();
    theme=(theme+1)%3;
    wheel.dataset.theme=theme;
    if(paused)return;
    const speed=Math.max(160,r*1.9);
    for(let j=0;j<108;j++){
      const a=tau*j/108,v=speed*(.37+.63*Math.random());
      stars.push({x:cx,y:cy,u:v*Math.cos(a),v:v*Math.sin(a),life:1,color:colors[j%4]});
    }
    stars=stars.slice(-216);
  }
  wheel.addEventListener('click',burst);
  function dot(x,y,s,color,a){
    ctx.globalAlpha=a;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,s,0,tau);ctx.fill();
  }
  function draw(now){
    if(now-last<30){frame=requestAnimationFrame(draw);return}
    const dt=last?Math.min(.04,(now-last)/1000):0;
    last=now;clock+=dt;
    ctx.clearRect(0,0,w,h);
    garland();sky(dt);
    for(const p of dust){
      const y=(p.y*h-clock*p.v%h+h)%h,x=p.x*w+14*Math.sin(clock+p.y*20);
      dot(x,y,p.s*3,colors[0],.11);dot(x,y,p.s,colors[1],.68);
    }
    for(let k=0;k<3;k++){
      for(let j=0;j<38;j++){
        const a=tau*k/3+clock*.82-j*.013,q=1-j/38;
        const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
        dot(x,y,3.4*q,colors[k],q*.92);
        if(!j){dot(x,y,12,colors[k],.2);dot(x,y,4,'#fff',1)}
      }
    }
    stars=stars.filter(p=>{
      p.life-=dt*.78;if(p.life<=0)return false;
      const drag=Math.exp(-1.35*dt);
      p.u*=drag;p.v=p.v*drag+dt*140;
      ctx.globalAlpha=p.life;ctx.strokeStyle=p.color;ctx.lineWidth=2*p.life;
      ctx.beginPath();ctx.moveTo(p.x,p.y);p.x+=p.u*dt;p.y+=p.v*dt;ctx.lineTo(p.x+p.u*.025,p.y+p.v*.025);ctx.stroke();
      dot(p.x,p.y,2*p.life,p.color,p.life);return true;
    });
    frame=requestAnimationFrame(draw);
  }
  function sync(){
    cancelAnimationFrame(frame);last=0;
    celebrateButton.hidden=paused;
    if(paused||!visible){launchQueue=[];rockets=[];stars=[]}
    if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(draw);
    else ctx.clearRect(0,0,w,h);
  }
  size();sync();
  stage.querySelector(".gallery").addEventListener("animationend",e=>{if(e.animationName==="setPrint")size()});
  if('ResizeObserver' in window)new ResizeObserver(size).observe(stage);
  else window.addEventListener('resize',size);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage);
  document.addEventListener('motionchange',sync);
  document.addEventListener('visibilitychange',sync);

}

const film=document.querySelector('#film');
if(film){
  const list=document.querySelectorAll('.episode');
  list.forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    if(!link.hasAttribute('aria-current')||!film.src.includes('autoplay=1')){
      list.forEach(item=>item.removeAttribute('aria-current'));
      link.setAttribute('aria-current','true');
      film.title=link.querySelector('b').textContent;
      document.querySelector('#film-name').textContent=film.title;
      document.querySelector('#film-info').textContent=link.dataset.info;
      document.querySelector('#original').href=link.href;
      film.src='https://www.youtube-nocookie.com/embed/'+link.dataset.id+'?playsinline=1&rel=0&autoplay=1';
    }
    if(!film.closest(".theatre")&&(film.getBoundingClientRect().top<header.offsetHeight||innerWidth<=900))
      film.scrollIntoView({block:'start',behavior:paused?'instant':'smooth'});
  }));
}

// Use a single active inline player for the Library introductions.
let activePitch;
function closePitch(){
  if(!activePitch)return;
  activePitch.parentElement.querySelector('iframe')?.remove();
  activePitch.style.display='';
  activePitch=null;
}
document.querySelectorAll('.pitch').forEach(link=>link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  closePitch();
  if(film)film.src=film.src.replace('&autoplay=1','');
  const player=document.createElement('iframe');
  player.title=link.getAttribute('aria-label');
  player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.referrerPolicy='strict-origin-when-cross-origin';
  player.allowFullscreen=true;
  player.src='https://www.youtube-nocookie.com/embed/'+link.dataset.video+'?playsinline=1&rel=0&autoplay=1';
  link.style.display='none';
  link.after(player);
  activePitch=link;
  player.focus({preventScroll:true});
}));
document.querySelectorAll('.episode').forEach(link=>link.addEventListener('click',closePitch));

const questions=[
  ['Which festival would you take a friend to, and what would you share first?','mix',0],
  ['What would you plant in a quiet corner of campus to help people unwind?','chat',0],
  ['Which daily habit surprised you most when you moved to Taiwan?','mix',2],
  ['When has a change in perspective changed what you found beautiful?','proposals',0],
  ['What helps you switch off after a day online?','proposals',1],
  ['What do you do outside class that makes you feel at home?','proposals',2],
  ['What can a teacher teach you that an AI tool cannot?','proposals',3],
  ['How does your body tell you that you need a break?','mix',1]
];
const one=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
function reveal(el){
  if(!el)return;
  el.scrollIntoView({behavior:paused?'instant':'smooth',block:'center'});
  if(!paused)el.animate([{boxShadow:'0 0 0 3px #ffac6d'},{boxShadow:'0 0 0 3px transparent'}],{duration:1500});
}
const yearButtons=all('[data-year]');
function year(y){
  yearButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.year===y)));
  all('.term').forEach(t=>t.hidden=t.dataset.term!==y);
}
function showView(id){
  if(!one('#programmes'))return;
  closePitch();
  all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(id===b.dataset.view)));
  one('.host-record').hidden=!['all','mix'].includes(id);
  one('.garden').hidden=!['all','chat'].includes(id);
  one('.lib-split').hidden=id==='proposals';
  one('.lib-split').classList.toggle('single',id!=='all');
  one('#history').hidden=!['all','chat'].includes(id);
  one('#proposals').hidden=!['all','proposals'].includes(id);
}
yearButtons.forEach(b=>b.onclick=()=>year(b.dataset.year));
all('[data-view]').forEach(b=>b.onclick=()=>showView(b.dataset.view));
function explore(view,n){
  showView(view);
  const el=view==='mix'?all('.session')[n]:view==='chat'?one('.garden'):all('.pitches article')[n];
  reveal(el);
}
let qi=0;
if(one('.prompt-card')){
  one('.back-q').onclick=()=>changeQuestion(-1);
  one('.shuffle').onclick=()=>changeQuestion(1);
  function changeQuestion(delta){
    const q=one('.question'),count=one('.count');
    const outgoing=q.cloneNode(true);
    qi=(qi+delta+questions.length)%questions.length;
    q.textContent=questions[qi][0];
    count.textContent=String(qi+1).padStart(2,'0')+' / '+String(questions.length).padStart(2,'0');
    if(paused)return;
    outgoing.removeAttribute('aria-live');outgoing.setAttribute('aria-hidden','true');
    outgoing.classList.add('leaving');q.after(outgoing);
    outgoing.animate([{opacity:1},{opacity:0,transform:'translateX('+(-delta*28)+'px)'}],{duration:175,fill:'forwards'}).onfinish=()=>outgoing.remove();
    for(const el of [q,count]){
      el.getAnimations().forEach(a=>a.cancel());
      el.animate([{opacity:0,transform:el===q?'translateX('+(delta*30)+'px)':'translateY(9px)'},{opacity:1,transform:'none'}],{duration:300,delay:125,fill:'backwards',easing:'ease-out'});
    }
  };
  one('.topic-link').onclick=()=>{
    const [,view,n]=questions[qi];
    if(!one('#programmes'))location.href='blog.html#'+view+'-'+n;
    else explore(view,n);
  };
}
function route(){
  if(!one('#programmes'))return;
  const key=location.hash.slice(1);
  if(key==='spring-groups'){
    showView('chat');year('2026');reveal(one('#spring-groups'));
  }else if(/^year-202[456]$/.test(key)){
    showView('chat');year(key.slice(-4));reveal(one('#history'));
  }else if(/^(mix|chat|proposals)-[0-3]$/.test(key)){
    const [v,n]=key.split('-');explore(v,+n);
  }else if(['history','proposals','programmes'].includes(key)){
    showView(key==='history'?'chat':key==='programmes'?'all':'proposals');
    one('#'+key).scrollIntoView();
  }
}
if(yearButtons.length){year('2026');route();window.addEventListener('hashchange',route)}
const finder=one('#finder'),input=one('#finder input'),results=one('.results');
const directory=[
 ['Blog · Indians at NCHU','blog.html','Student stories · Library · Language Mix · ChatSphere'],
 ['Healthy Circle and Green Minds','blog.html#spring-groups','Sankar · Sonali · Spring 2026'],
 ['Student stories','blog.html#stories','Riya · Sonali · Sankar · Sai Dheeraj'],
 ['Event photos','events.html#roll','Diwali · Welcome Party · Anniversary · Google Drive'],
 ['Student videos','index.html#videos','Anand · Living in Taichung · YouTube'],
 ['Meet the committee','team.html','Lokeshwaran · Falak · Madhan'],
 ['Student guide','guide.html','Arrival · dorms · fees · courses · ARC · registration · housing · questions · OIA handbook'],
 ['Connect with ISA','contact.html','WhatsApp · Instagram · email'],
 ['India on campus','blog.html#india','Dance · Diwali · Chapati'],
 ['Festivals and food','blog.html#mix-0','Riya · Language Mix 2025'],
 ['Mind, body and behaviour','blog.html#mix-1','Riya · Language Mix 2026'],
 ['India and Taiwan','blog.html#mix-2','Sai Dheeraj · Language Mix 2026'],
 ['Green Minds','blog.html#chat-0','Sonali · ChatSphere Spring 2026'],
 ['Crossroads','blog.html#proposals-0','Riya Tripathi · proposal video'],
 ['Mindful Bytes','blog.html#proposals-1','Shweta Rani · proposal video'],
 ['Beyond the Classroom','blog.html#proposals-2','Talla Sasi Teja · proposal'],
 ['AI Life','blog.html#proposals-3','Muntha Sai Dheeraj · proposal video'],
 ...[["Fall 2026","The Human Thread","Vu Duc Tac (Brandon)","Earth Sync Investigators","Selena Meidi Mulyono"],["Spring 2026","Healthy Circle","Sankar","Green Minds","Sonali"],["Fall 2025","The Innovators","Wilbert","EcoMind","Giang"],["Spring 2025","Mind Matters","Shi-Shyan","BrainStormers","Wilbert"],["Fall 2024","Thrift Shift","Siilen","KAALAMAN","Frank"],["Spring 2024","Global Bites","孟思蘭","Sharing Yourself","楊智富"]].map(([term,...names])=>['ChatSphere · '+term,'blog.html#year-'+term.slice(-4),names.join(' · ')])
];
function matches(){
  results.replaceChildren();
  const words=input.value.toLowerCase().trim().split(/\s+/);
  for(const [title,url,sub] of directory){
    if(!words.every(w=>(title+' '+sub).toLowerCase().includes(w)))continue;
    const a=document.createElement('a'),label=document.createElement('small');
    a.href=url;a.textContent=title;label.textContent=sub;a.append(label);
    a.onclick=()=>{finder.close();if(a.href===location.href)route()};
    results.append(a);
  }
  if(!results.children.length)results.textContent='No matches. Try a host, year or event.';
}
function findSite(){if(nav.classList.contains("open"))toggle(false);input.value='';matches();finder.showModal();input.focus()}
one('.lookup').onclick=findSite;
input.oninput=matches;
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();results.querySelector('a')?.click()}};
document.addEventListener('keydown',e=>{
  if(!document.querySelector('dialog[open]')&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();findSite()}
});
finder.onclick=e=>{if(e.target===finder)finder.close()};

document.querySelectorAll('.artwork').forEach(el=>{
  const card=el.closest('article'),link=card?.querySelector('a[href]');
  if(!link)return;
  const cover=document.createElement('a');
  cover.className='scene-link';cover.href=link.href;
  cover.setAttribute('aria-label',link.textContent.trim());
  if(link.target){cover.target=link.target;cover.rel='noopener'}
  el.replaceWith(cover);cover.append(el);
});
document.querySelectorAll('.episode').forEach(link=>{
  const play=link.lastElementChild;
  play.innerHTML='<span class="meter"><i></i><i></i><i></i><i></i></span><span class="triangle">▶</span>';
});

;
// Keep the original post links usable with or without the carousel.
document.querySelectorAll('.insta-strip').forEach(strip=>{
  const cards=[...strip.querySelectorAll('a')],n=cards.length;
  if(n<5)return;
  strip.classList.add('fan');
  strip.setAttribute('role','region');
  strip.setAttribute('aria-label','Instagram posts');
  const bar=document.createElement('div');
  bar.className='fan-nav';
  bar.innerHTML='<button aria-label="Previous post">←</button><output></output><button aria-label="Next post">→</button>';
  strip.after(bar);
  let active=0,visible=false,over=false,start=null,dragged=false,timer;
  const step=()=>Math.min(strip.clientWidth*.19,cards[0].offsetWidth*.91);
  function arrange(offset=0){
    const stride=step();
    cards.forEach((card,i)=>{
      const delta=(i-active+n+Math.floor(n/2))%n-Math.floor(n/2);
      const d=delta+offset,dist=Math.abs(d);
      card.style.transform='translate(-50%,-50%) translate('+d*stride+'px,'+(dist*12)+'px) perspective(950px) rotateY('+(-d*13)+'deg) rotate('+d*5+'deg) scale('+(1-dist*.105)+')';
      card.style.zIndex=Math.round(50-dist*10);
      card.style.opacity=Math.abs(delta)>2?0:1;
      card.style.pointerEvents=Math.abs(delta)>2?'none':'auto';
      card.tabIndex=delta?-1:0;
      card.classList.toggle('front',!delta);
    });
    bar.querySelector('output').textContent=String(active+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
  }
  function schedule(){
    clearTimeout(timer);
    if(!paused&&visible&&!over&&!start&&!document.hidden&&!strip.matches(':focus-within')&&!bar.matches(':focus-within'))
      timer=setTimeout(()=>select(active+1),4800);
  }
  function select(i){
    const focused=strip.matches(':focus-within');
    active=(i+n)%n;
    arrange();
    if(focused)cards[active].focus({preventScroll:true});
    schedule();
  }
  bar.firstElementChild.onclick=()=>select(active-1);
  bar.lastElementChild.onclick=()=>select(active+1);
  cards.forEach((card,i)=>{
    card.ondragstart=()=>false;
    card.onclick=e=>{
      if(dragged&&e.detail){e.preventDefault();return}
      if(i!==active){e.preventDefault();select(i)}
    };
  });
  for(const el of [strip,bar]){
    el.onpointerenter=e=>{over=e.pointerType==='mouse';schedule()};
    el.onpointerleave=()=>{over=false;schedule()};
    el.onfocusin=schedule;
    el.onfocusout=()=>queueMicrotask(schedule);
    el.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1));
      }
    };
  }
  strip.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    start={x:e.clientX,id:e.pointerId};dragged=false;schedule();
  };
  strip.onpointermove=e=>{
    if(start?.id!==e.pointerId)return;
    const dx=e.clientX-start.x;
    if(!dragged&&Math.abs(dx)<8)return;
    if(!dragged){strip.setPointerCapture(e.pointerId);strip.classList.add('dragging');dragged=true}
    if(!paused)arrange(Math.max(-1,Math.min(1,dx/step())));
  };
  function finish(e){
    if(start?.id!==e.pointerId)return;
    const dx=e.clientX-start.x;
    start=null;strip.classList.remove('dragging');
    if(dragged)select(active+(e.type==='pointerup'&&Math.abs(dx)>32?Math.sign(-dx):0));
    else schedule();
  }
  strip.onpointerup=strip.onpointercancel=strip.onlostpointercapture=finish;
  strip.addEventListener('pointerleave',e=>{if(!dragged)finish(e)});
  document.addEventListener('motionchange',schedule);
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('resize',()=>arrange());
  arrange();
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;schedule();
  },{threshold:.35}).observe(strip);
});

;
// Keep every print inside its own space even at the limits of scroll and pointer movement.
(()=>{
  const scene=document.querySelector('.memory');
  if(!scene)return;
  const holder=scene.querySelector('.sleeves');
  const sources=['DZL62I1CdL9','welcome','diwali','DftZ9YCJSPh',
                 'DfJ8HfIifvb','anniversary','DeBPBV6idMB','DXwp30GiVm5'];

  const table=document.querySelector('.light-table');
  if(!table)return;
  const display=table.querySelector('.photo-stage img');
  const rail=table.querySelector('.filmstrip');
  const info=table.querySelector('.photo-info');
  const link=info.querySelector('a');
  const opener=scene.querySelector('.open-highlights');
  const posts=[...document.querySelectorAll('.insta-strip a')];
  const records=sources.map(name=>{
    const src='photos/'+name+'.jpg';
    const hero=slides.find(el=>el.getAttribute('src')===src);
    const post=posts.find(a=>a.querySelector('img').getAttribute('src')===src);
    return {src,title:hero?.dataset.title||post.textContent.replace(' ↗',''),
      alt:hero?.alt||post.textContent.replace(' ↗',''),url:hero?.dataset.url||post.href};
  });
  let selection=0,origin=null;
  const prints=records.map(({src,title},i)=>{
    const card=document.createElement('button');
    card.setAttribute('aria-label','View '+title);
    const img=new Image();img.alt='';img.loading='lazy';img.src=src;img.draggable=false;
    const thumb=document.createElement('button');
    thumb.setAttribute('aria-label','Show '+title);
    thumb.append(img.cloneNode());
    thumb.onclick=()=>select(i);
    rail.append(thumb);
    card.append(img);
    card.onclick=()=>openPrint(i,card);
    card.onpointermove=e=>{
      if(paused||e.pointerType!=='mouse')return;
      const r=card.getBoundingClientRect();
      const px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      card.style.setProperty('--spot-x',px*100+'%');
      card.style.setProperty('--spot-y',py*100+'%');
      card.style.setProperty('--lean-x',(0.5-py)*13+'deg');
      card.style.setProperty('--lean-y',(px-0.5)*13+'deg');
    };
    holder.append(card);return card;
  });
  function select(i,first=false){
    const dir=Math.sign(i-selection);
    selection=(i+records.length)%records.length;
    const item=records[selection];
    display.src=item.src;display.alt=item.alt;
    info.querySelector('strong').textContent=item.title;
    link.href=item.url;
    link.textContent=item.url.includes('instagram.com')?'See Instagram post ↗':'View Drive album ↗';
    table.querySelector('output').textContent='0'+(selection+1)+' / 0'+records.length;
    [...rail.children].forEach((thumb,k)=>thumb.setAttribute('aria-pressed',k===selection));
    display.getAnimations().forEach(anim=>anim.cancel());
    if(!paused&&!first){
      display.animate([{opacity:.25,transform:'translateX('+(dir*42)+'px) scale(.963)'},{opacity:1,transform:'none'}],
        {duration:390,easing:'cubic-bezier(.19,.8,.24,1)'});
    }
  }
  function openPrint(i,trigger){
    origin=trigger;
    select(i,true);
    table.showModal();sync();
    if(paused)return;
    const from=prints[i].getBoundingClientRect(),to=display.getBoundingClientRect();
    if(!to.width||!to.height)return;
    const dx=from.left+from.width/2-to.left-to.width/2;
    const dy=from.top+from.height/2-to.top-to.height/2;
    display.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+Math.min(1,from.width/to.width)+')',opacity:.55},
      {transform:'none',opacity:1}],{duration:490,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  opener.hidden=false;opener.onclick=()=>openPrint(0,opener);
  table.querySelector('.photo-head button').onclick=()=>table.close();
  table.onclick=e=>{if(e.target===table)table.close()};
  table.onclose=()=>{sync();origin?.focus({preventScroll:true})};
  info.firstElementChild.onclick=()=>select(selection-1);
  info.lastElementChild.onclick=()=>select(selection+1);
  table.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();select(selection+(e.key==='ArrowRight'?1:-1));
    }
  };
  let touch=null;
  const surface=display.parentElement;
  surface.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    touch={x:e.clientX,y:e.clientY,id:e.pointerId};surface.setPointerCapture(e.pointerId);
  };
  surface.onpointermove=e=>{
    if(e.pointerId===touch?.id&&!paused)display.style.translate=(e.clientX-touch.x)*.32+'px';
  };
  surface.onpointerup=surface.onpointercancel=e=>{
    if(touch?.id!==e.pointerId)return;
    const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
    touch=null;display.style.translate='';
    if(e.type==='pointerup'&&Math.abs(dx)>Math.max(38,Math.abs(dy)))select(selection-Math.sign(dx));
  };
  let frame,active=false,phase=0,last=0,x=0,y=0,tx=0,ty=0;
  function paint(now){
    const box=scene.getBoundingClientRect();
    const w=box.width,h=box.height;
    const progress=paused?0:Math.max(-1,Math.min(1,(box.top*2+h-innerHeight)/(innerHeight+h)));
    phase+=paused?0:Math.min(50,now-last)*.00072;
    last=now;
    x+=(tx-x)*.065;y+=(ty-y)*.065;
    const phone=matchMedia("(max-width:654px)").matches;
    const unit=phone?Math.min(w,450):w;
    const band=phone?unit*.48:h;
    // Coordinates and maximum sizes are fractions of the available area.
    const slots=phone?
      [[.182,.25,.278,.365],[.50,.5,.224,.78],[.818,.50,.275,.57],[.182,.75,.278,.365]]:
      [[.23,.155,.18,.215],[.073,.5,.096,.403],[.231,.50,.15,.235],[.23,.845,.18,.215]];
    prints.forEach((el,i)=>{
      const [u,v,mw,mh]=slots[i%4];
      const sign=i<4?1:-1;
      const photo=el.firstElementChild;
      const aspect=photo.naturalHeight?photo.naturalWidth/photo.naturalHeight:1;
      const width=Math.min(unit*mw,band*mh*aspect);
      const dx=sign*(u-.5)*unit;
      const dy=sign*(v*band-h/2);
      const a=i*2.4+phase+progress*.9;
      const drift=paused?0:Math.min(unit*.006,band*.014,10);
      const tilt=sign*([4,-4,3,-3][i%4]+(paused?0:Math.sin(a)*1.2));
      const offsetX=dx+drift*(Math.cos(a)+x*.65);
      const offsetY=dy+drift*(Math.sin(a)+y*.6+progress*.6);
      const size=Math.round(width)+'px';
      if(el.style.width!==size)el.style.width=size;
      el.style.transform='translate(-50%,-50%) translate3d('+offsetX+'px,'+offsetY+'px,0) rotate('+tilt+'deg)';
    });
    if(active&&!paused&&!document.hidden&&!table.open)frame=requestAnimationFrame(paint);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(table.open)return;
    if(paused)x=y=tx=ty=0;
    paint(performance.now());
  }
  prints.forEach(el=>el.firstElementChild.addEventListener('load',sync));
  scene.onpointermove=e=>{
    const box=scene.getBoundingClientRect();
    tx=(e.clientX-box.left)/box.width*2-1;
    ty=(e.clientY-box.top)/box.height*2-1;
  };
  scene.onpointerleave=()=>tx=ty=0;
  document.addEventListener('motionchange',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('resize',sync);
  if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting;sync();
  }).observe(scene);
  sync();
})();

;
// Tactile chapter navigation and a shared photo reveal.
(()=>{
  const top=document.querySelector('.chapter');
  const media=top?.querySelector('figure');
  const curtain=document.querySelector('.stage');
  if(curtain){
    const backdrop=document.createElement('div');
    backdrop.className='atmosphere';
    backdrop.setAttribute('aria-hidden','true');
    curtain.prepend(backdrop);
    function update(){
      const active=curtain.querySelector('.enlarge img.current');
      if(!active||backdrop.lastChild?.src===active.src)return;
      const photo=new Image();photo.alt='';photo.src=active.src;
      backdrop.append(photo);
      while(backdrop.children.length>2)backdrop.firstChild.remove();
    }
    update();
    const observer=new MutationObserver(update);
    slides.forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['class']}));
  }
  if(media){
    let pending=false;
    function position(){
      pending=false;
      const rect=top.getBoundingClientRect();
      const offset=paused?0:Math.max(-1,Math.min(1,-rect.top/rect.height));
      top.style.setProperty('--offset',offset);
    }
    function queue(){
      if(!pending){pending=true;requestAnimationFrame(position)}
    }
    window.addEventListener('scroll',queue,{passive:true});
    document.addEventListener('motionchange',queue);
    position();
  }
  const links=[...nav.querySelectorAll('a')];
  links.forEach((a,i)=>a.style.setProperty('--order',i));
  const indicator=document.createElement('i');
  indicator.className='nav-indicator';indicator.setAttribute('aria-hidden','true');
  nav.append(indicator);
  function track(el){
    if(!el||!el.offsetWidth){indicator.style.opacity=0;return}
    indicator.style.opacity=1;
    indicator.style.transform='translate('+el.offsetLeft+'px,'+el.offsetTop+'px) scaleX('+el.offsetWidth+')';
  }
  const restore=()=>track(nav.querySelector('[aria-current]'));
  links.forEach(a=>{
    a.addEventListener('pointerenter',()=>track(a));
    a.addEventListener('focus',()=>track(a));
  });
  nav.addEventListener('pointerleave',restore);
  nav.addEventListener('focusout',restore);
  window.addEventListener('resize',restore);
  document.fonts.ready.then(restore);restore();
  document.querySelectorAll('.story-links a,.route-pair a,.story-grid article,.chapter figure').forEach(el=>{
    el.addEventListener('pointermove',e=>{
      if(paused||e.pointerType!=='mouse')return;
      const r=el.getBoundingClientRect();
      el.style.setProperty('--px',((e.clientX-r.left)/r.width*100)+'%');
      el.style.setProperty('--py',((e.clientY-r.top)/r.height*100)+'%');
    });
  });
  if('IntersectionObserver'in window){
    const io=new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if(isIntersecting){target.classList.add('in-view');io.unobserve(target)}
      });
    });
    document.querySelectorAll('.story-links,.route-pair,.quick-guide,.guide-body').forEach(x=>io.observe(x));
  }
})();
