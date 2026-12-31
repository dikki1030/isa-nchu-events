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