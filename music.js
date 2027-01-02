// One plucked melody per tab. The top window owns the audio clock.
(()=>{
 if(document.querySelector('.isa-music'))return;
 const buttonEl=document.createElement('button');
 buttonEl.className='isa-music';
 buttonEl.innerHTML='<span aria-hidden="true"><i></i><i></i><i></i><i></i></span><b></b>';
 document.querySelector('#language').before(buttonEl);
 if(parent!==window){
  try{
   if(parent.isaPlayer){
    parent.isaPlayer.attach(window,buttonEl);
    return;
   }
  }catch{}
 }
 let button=buttonEl,view=window,frame=null;
 const homeTitle=document.title;
 const pageStyle=document.createElement('style');
 pageStyle.textContent='html.isa-host{overflow:hidden!important} html.isa-host body{display:contents!important} html.isa-host body>:not(#isa-page),html.isa-host body::before,html.isa-host body::after{display:none!important}';
 document.head.append(pageStyle);
 const base=new URL('.',location.href);
 const pages=new Set(['','index.html','about.html','events.html','blog.html','guide.html','team.html','contact.html'].map(p=>new URL(p,base).pathname));
 let ctx,out,timer,next=0,beat=0,wants=true,video=false;
 let arrangement='campus',parts;
 const levels={campus:[1,.6,1],festival:[1.08,1.32,1.1],reading:[.74,.06,.42],portraits:[.95,.29,.75]};
 function mix(name){
  arrangement=name;
  if(!parts)return;
  parts.forEach((part,i)=>part.gain.setTargetAtTime(levels[name][i],ctx.currentTime,.48));
 }
 const melody=[0,2,4,7,9,7,4,2,4,7,12,9,7,4,2,0,7,9,12,14,12,9,7,4,2,4,7,4,2,0,-5,0];
 function note(at,hz,length,level,type,bend=1,part=0){
  const osc=ctx.createOscillator(),amp=ctx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(hz*bend,at);osc.frequency.exponentialRampToValueAtTime(hz,at+Math.min(.11,length/3));
  amp.gain.setValueAtTime(.0001,at);amp.gain.exponentialRampToValueAtTime(level,at+(type==='triangle'?.009:.085));amp.gain.exponentialRampToValueAtTime(.0001,at+length);
  osc.connect(amp).connect(parts[part]);osc.start(at);osc.stop(at+length+.02);
 }
 let analyser;
 const samples=new Float32Array(1024);
 function listen(){
  const bars=button.querySelectorAll("i");
  if(!view.document.documentElement.classList.contains('play')){bars.forEach(b=>b.style.removeProperty('height'));return}
  analyser.getFloatTimeDomainData(samples);
  bars.forEach((bar,k)=>{
   let peak=0;
   for(let i=k*256;i<(k+1)*256;i++)peak=Math.max(peak,Math.abs(samples[i]));
   bar.style.height=(3+Math.min(17,peak*[180,290,235,150][k])).toFixed(1)+'px';
  });
 }
 function schedule(){
  if(!next||next<ctx.currentTime)next=ctx.currentTime+.06;
  while(next<ctx.currentTime+.6){
   const k=beat%16;
   if(beat%2===0)note(next,[147,220,294,147][beat/2%4], .76,.09,'triangle');
   if([0,6,10].includes(k))note(next,k?143:84,.32,.19,'triangle',1.72,1);
   if([1,4,5,8,11,13].includes(k)){
    const key=melody[(Math.floor(beat/16)*6+[1,4,5,8,11,13].indexOf(k))%melody.length];
    const hz=293.665*2**(key/12);
    // End each phrase before the next attack, including the quick 4–5 pair.
    const ticks=({1:3,4:1,5:3,8:3,11:2,13:4})[k];
    note(next,hz,Math.min(1.08,ticks*.415-.055),.21,'sine',.984,2);
   }
   if([3,7,9,14].includes(k))note(next,209,.15,.066,'sine',1.45,1);

   beat++;next+=.415;
  }
 }

 try{wants=localStorage.getItem('isaSound')!=='false'}catch{}
 function dock(){button.classList.toggle('sound-dock',wants&&view.scrollY>90)}
 function running(){return wants&&!video&&ctx?.state==='running'&&!document.hidden}
 function render(){
  dock();
  const on=!!running(),zh=button.lang==='zh-Hant';
  button.setAttribute('aria-pressed',String(on));
  button.querySelector('b').textContent=on?(zh?'靜音':'Mute'):(zh?'音樂':'Sound');
  button.title=on?(zh?'停止音樂':'Mute music'):(zh?'播放音樂':'Play music');
  button.setAttribute('aria-label',button.title);
  clearInterval(timer);
  if(!ctx)return;
  out.gain.setTargetAtTime(on ? .32 : 0,ctx.currentTime,.09);
  if(on){
   schedule();
   timer=setInterval(()=>{schedule();if(button.isConnected)listen()},110);
  }else button.querySelectorAll('i').forEach(b=>b.style.removeProperty('height'));
 }
 function start(){
  if(!wants||video||document.hidden)return;
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    out=ctx.createGain();out.gain.value=0;
    parts=levels[arrangement].map(level=>{const gain=ctx.createGain();gain.gain.value=level;gain.connect(out);return gain});
    analyser=ctx.createAnalyser();analyser.fftSize=1024;
    out.connect(analyser);analyser.connect(ctx.destination);
    ctx.onstatechange=render;
   }
   if(ctx.state!=='running')ctx.resume().catch(render);
   render();
  }catch{render()}
 }
 function toggle(){
  wants=!running();video=false;
  try{localStorage.setItem('isaSound',String(wants))}catch{}
  if(wants)start();else render();
 }
 // Keep the original document and audio context alive across site links.
 function show(url){
  const nextFrame=document.createElement('iframe');
  nextFrame.title='ISA NCHU';
  nextFrame.allow='fullscreen; autoplay; picture-in-picture';
  nextFrame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:none;z-index:2147483647;background:#171332';
  nextFrame.src=url.href;
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  nextFrame.id='isa-page';
  document.documentElement.classList.add('isa-host');
  const film=document.getElementById('film');
  if(!frame&&film){film.dataset.saved=film.src;film.removeAttribute('src')}
  if(!frame)document.querySelectorAll('.proposal iframe').forEach(el=>{
   el.parentElement.querySelector('.pitch')?.style.removeProperty('display');
   el.remove();
  });
  if(frame)frame.replaceWith(nextFrame);
  else document.body.append(nextFrame);
  frame=nextFrame;
  video=false;render();
 }
 function navigate(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a[href]');
  if(!a||!a.href||a.hasAttribute('download')||a.target&&a.target!=='_self')return;
  const url=new URL(a.href,view.location.href);
  if(url.origin!==base.origin||!pages.has(url.pathname)){
   if(frame&&/^https?:$/.test(url.protocol))a.target='_top';
   return;
  }
  if(url.pathname===view.location.pathname&&url.search===view.location.search){
   if(url.href===view.location.href&&!url.hash){e.preventDefault();a.closest('dialog[open]')?.close();view.scrollTo(0,0)}
   return;
  }
  if(!frame&&!wants)return;
  e.preventDefault();
  history.pushState({isaPage:true},'',url);
  show(url);
 }
 window.addEventListener('popstate',()=>{
  if(history.state?.isaPage){
   if(!frame||frame.contentWindow.location.href!==location.href)show(new URL(location.href));
  }else if(frame){
   frame.remove();frame=null;
   document.documentElement.classList.remove('isa-host');
   const film=document.getElementById('film');
   if(film?.dataset.saved)film.src=film.dataset.saved.replace('autoplay=1','autoplay=0');
   document.title=homeTitle;view=window;button=buttonEl;video=false;window.dispatchEvent(new Event('isa-restore'));render();
  }
 });
 function attach(win,control){
  if(win!==window&&win!==frame?.contentWindow)return false;
  view=win;button=control;video=false;
  control.lang=win.document.documentElement.lang;
  control.onclick=toggle;
  const sync=()=>{
   if(win!==window&&frame?.contentWindow===win){
    document.title=frame.title=win.document.title;
    history.replaceState({isaPage:true},'',win.location.href);
   }
  };
  sync();
  win.addEventListener('hashchange',sync);
  win.addEventListener('scroll',dock,{passive:true});
  const doc=win.document;
  doc.addEventListener('click',navigate);
  const baseline=({guide:'reading',blog:'reading',team:'portraits',events:'festival'})[doc.body.dataset.chapter]||'campus';
  let override='',area=baseline;
  function refresh(){if(win===view)mix(override||area)}
  doc.addEventListener('isa-score',e=>{override=e.detail;refresh()});
  const sections=new win.IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    const id=entry.target.id;
    area=['events','events-2026','photos','events-2025'].includes(id)?'festival':['library','stories','programmes','guide'].includes(id)?'reading':id==='representatives'?'portraits':baseline;
    refresh()
   }
  },{rootMargin:'-32% 0px -32% 0px'});
  doc.querySelectorAll('main>section,main>.chapter,main>#representatives,#home,.quick-guide,footer').forEach(el=>sections.observe(el));
  refresh();
  win.addEventListener('isa-restore',refresh);
  function unlock(e){
   if(e.target.closest?.('.isa-music'))return;
   if(wants&&!running()&&!video)start();
  }
  for(const event of ['pointerdown','touchend','keydown','click'])doc.addEventListener(event,unlock,true);
  function hush(){video=true;render()}
  doc.addEventListener('click',e=>{if(e.target.closest('.episode,.pitch'))hush()},true);
  doc.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'&&!e.target.muted)hush()},true);
  win.addEventListener('blur',()=>setTimeout(()=>{if(win===view&&doc.activeElement?.matches('iframe')&&doc.activeElement!==frame)hush()},80));
  render();start();
  return true;
 }
 window.isaPlayer={attach};
 document.addEventListener('visibilitychange',()=>{render();start()});
 window.addEventListener('pagehide',()=>clearInterval(timer));
 window.addEventListener('pageshow',()=>{render();start()});
 attach(window,buttonEl);
})();
