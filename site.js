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
const wheel=document.querySelector('.wheel');
const slides=[...document.querySelectorAll('.scenery img')];
const names=[['nchu-lake','NCHU Lake'],['nchu-library','NCHU Library'],['nchu','NCHU Campus']];
let current=0,timer;
function schedule(){
  clearTimeout(timer);
  if(wheel&&!paused&&!document.hidden)timer=setTimeout(()=>advance(1),8000);
}
function advance(step){
  current=(current+step+slides.length)%slides.length;
  const next=slides[current], [file,title]=names[current];
  function show(){
    if(next!==slides[current])return;
    slides.forEach(s=>s.classList.toggle('current',s===next));
    document.querySelector('#caption').textContent='0'+(current+1)+' / 03 · '+title;
  }
  next.onload=show;
  if(!next.getAttribute('src'))next.src='wallpapers/'+file+'.jpg';
  else if(next.complete&&next.naturalWidth)show();
  schedule();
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
  stage.onpointermove=e=>{
    if(paused||e.pointerType==='touch')return;
    const r=stage.getBoundingClientRect();
    wheel.style.transform='perspective(850px) rotateX('+((.5-(e.clientY-r.top)/r.height)*22)+'deg) rotateY('+((e.clientX/r.width-.5)*26)+'deg)';
  };
  stage.onpointerleave=()=>wheel.style.transform='';
}
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}
  }));
  document.querySelectorAll('article,details,h2,.page h1').forEach(e=>io.observe(e));
}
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
  const dust=Array.from({length:48},()=>({x:Math.random(),y:Math.random(),v:9+Math.random()*34,s:.5+Math.random()*1.7}));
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
  }
  size();sync();
  if('ResizeObserver' in window)new ResizeObserver(size).observe(stage);
  else window.addEventListener('resize',size);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage);
  document.addEventListener('motionchange',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('scroll',()=>{
    if(visible&&!paused)stage.style.setProperty('--depth',Math.min(h*.065,scrollY*.12)+'px');
  },{passive:true});
}

const film=document.querySelector('#film');
if(film){
  const list=document.querySelectorAll('.episode');
  list.forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    if(!link.hasAttribute('aria-current')){
      list.forEach(item=>item.removeAttribute('aria-current'));
      link.setAttribute('aria-current','true');
      film.title=link.querySelector('b').textContent;
      document.querySelector('#film-name').textContent=film.title;
      document.querySelector('#film-info').textContent=link.dataset.info;
      document.querySelector('#original').href=link.href;
      film.src='https://www.youtube-nocookie.com/embed/'+link.dataset.id+'?playsinline=1&rel=0&autoplay=1';
    }
    if(film.getBoundingClientRect().top<0||innerWidth<=900)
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
