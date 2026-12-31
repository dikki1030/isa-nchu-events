document.documentElement.classList.add('js');
const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
nav.addEventListener('click',()=>toggle(false));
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
  gallery.classList.toggle('hold',paused||document.hidden||viewer.open||
    (matchMedia('(hover:hover)').matches&&gallery.matches(':hover'))||
    !!gallery.querySelector(':focus-visible'));
}
function advance(step){
  current=(current+step+slides.length)%slides.length;
  const slide=slides[current];
  slides.forEach((el,i)=>{
    el.classList.toggle('current',i===current);
    el.setAttribute('aria-hidden',i!==current);
    thumbs[i].setAttribute('aria-pressed',i===current);
  });
  document.querySelector('#caption').textContent=slide.dataset.title;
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
    surface.onpointercancel=()=>start=null;
    surface.onpointerup=e=>{
      if(!start)return;
      const dx=e.clientX-start[0],dy=e.clientY-start[1];
      start=null;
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
  document.querySelectorAll('article,h2,.page h1,.album,.insta-strip a').forEach(el=>{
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
    if(film.getBoundingClientRect().top<header.offsetHeight||innerWidth<=900)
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
    if(!one('#programmes'))location.href='library.html#'+view+'-'+n;
    else explore(view,n);
  };
}
function route(){
  if(!one('#programmes'))return;
  const key=location.hash.slice(1);
  if(/^year-202[456]$/.test(key)){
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
 ['Library conversations','library.html','Language Mix · ChatSphere'],
 ['Event photos','events.html#roll','Diwali · Welcome Party · Anniversary · Google Drive'],
 ['Student videos','index.html#videos','Anand · Living in Taichung · YouTube'],
 ['Meet the committee','team.html','Lokeshwaran · Falak · Madhan'],
 ['Student guide','about.html#guide','Dorms · groceries · paperwork'],
 ['Connect with ISA','contact.html','WhatsApp · Instagram · email'],
 ['India on campus','index.html#india','Dance · Diwali · Chapati'],
 ['Festivals and food','library.html#mix-0','Riya · Language Mix 2025'],
 ['Mind, body and behaviour','library.html#mix-1','Riya · Language Mix 2026'],
 ['India and Taiwan','library.html#mix-2','Sai Dheeraj · Language Mix 2026'],
 ['Green Minds','library.html#chat-0','Sonali · ChatSphere Spring 2026'],
 ['Crossroads','library.html#proposals-0','Riya Tripathi · proposal video'],
 ['Mindful Bytes','library.html#proposals-1','Shweta Rani · proposal video'],
 ['Beyond the Classroom','library.html#proposals-2','Talla Sasi Teja · proposal'],
 ['AI Life','library.html#proposals-3','Muntha Sai Dheeraj · proposal video'],
 ...[["Fall 2026","The Human Thread","Vu Duc Tac (Brandon)","Earth Sync Investigators","Selena Meidi Mulyono"],["Spring 2026","Healthy Circle","Sankar","Green Minds","Sonali"],["Fall 2025","The Innovators","Wilbert","EcoMind","Giang"],["Spring 2025","Mind Matters","Shi-Shyan","BrainStormers","Wilbert"],["Fall 2024","Thrift Shift","Siilen","KAALAMAN","Frank"],["Spring 2024","Global Bites","孟思蘭","Sharing Yourself","楊智富"]].map(([term,...names])=>['ChatSphere · '+term,'library.html#year-'+term.slice(-4),names.join(' · ')])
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
function findSite(){toggle(false);input.value='';matches();finder.showModal();input.focus()}
one('.lookup').onclick=findSite;
input.oninput=matches;
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();results.querySelector('a')?.click()}};
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();findSite()}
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
