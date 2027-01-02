// Original pentatonic melody over a plucked fifth. No samples or third-party audio.
(()=>{
 const zh=document.documentElement.lang==='zh-Hant';
 const switcher=document.createElement('button');switcher.className='isa-music';
 switcher.innerHTML='<span aria-hidden="true"><i></i><i></i><i></i><i></i></span><b>'+(zh?'音樂':'Sound')+'</b>';
 document.querySelector('#language').before(switcher);
 let ctx,out,timer,next=0,beat=0,wants=false,video=false;
 const melody=[0,2,4,7,9,7,4,2,4,7,12,9,7,4,2,0,7,9,12,14,12,9,7,4,2,4,7,4,2,0,-5,0];
 function note(at,hz,length,level,type,bend=1){
  const osc=ctx.createOscillator(),amp=ctx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(hz*bend,at);osc.frequency.exponentialRampToValueAtTime(hz,at+Math.min(.11,length/3));
  amp.gain.setValueAtTime(.0001,at);amp.gain.exponentialRampToValueAtTime(level,at+(type==='triangle'?.009:.085));amp.gain.exponentialRampToValueAtTime(.0001,at+length);
  osc.connect(amp).connect(out);osc.start(at);osc.stop(at+length+.02);
 }
 let analyser;
 const bars=Array.from(switcher.querySelectorAll('i')),samples=new Float32Array(1024);
 function listen(){
  if(!document.documentElement.classList.contains('play')){bars.forEach(b=>b.style.removeProperty('height'));return}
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
   if(beat%2===0)note(next,[147,220,294,147][beat/2%4],3.8,.115,'triangle');
   if([0,6,10].includes(k))note(next,k?143:84,.32,.19,'triangle',1.72);
   if([1,4,5,8,11,13].includes(k)){
    const key=melody[(Math.floor(beat/16)*6+[1,4,5,8,11,13].indexOf(k))%melody.length];
    const hz=293.665*2**(key/12);
    note(next,hz,k===4?.63:2,.23,'sine',.954);
    note(next+.32,hz,1.8,.043,'sine');
   }
   beat++;next+=.415;
  }
 }
 function keepControl(){switcher.classList.toggle('sound-dock',wants&&scrollY>90)}
 window.addEventListener('scroll',keepControl,{passive:true});
 function render(){
  keepControl();
  const on=wants&&!video&&!document.hidden;
  switcher.setAttribute('aria-pressed',String(on));switcher.querySelector('b').textContent=on?(zh?'靜音':'Mute'):(zh?'音樂':'Sound');
  switcher.title=on?(zh?'停止音樂':'Mute music'):(zh?'播放音樂':'Play music');
  switcher.setAttribute('aria-label',switcher.title);
  if(!ctx)return;
  clearInterval(timer);out.gain.setTargetAtTime(on ? .32 : 0,ctx.currentTime,.09);
  if(on){schedule();timer=setInterval(()=>{schedule();listen()},110)}
  else bars.forEach(b=>b.style.removeProperty('height'))
 }
 async function play(){
  if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=0;analyser=ctx.createAnalyser();analyser.fftSize=1024;out.connect(analyser);analyser.connect(ctx.destination)}
  await ctx.resume();if(ctx.state!=="running")throw Error("Audio unavailable");wants=true;video=false;render();
 }
 switcher.onclick=async()=>{
  if(wants&&!video){wants=false;render()}else try{await play()}catch{switcher.title=zh?'無法播放音樂':'Music unavailable';return}
  try{localStorage.setItem('isaSound',String(wants))}catch{}
 };
 // Keep the active Web Audio context alive while showing contact options.
 let contact;
 function contactPanel(){
  const panel=document.createElement('dialog');
  panel.id='isa-contact';
  panel.setAttribute('aria-labelledby','isa-contact-title');
  panel.innerHTML='<form method="dialog"><span>ISA NCHU</span><button autofocus aria-label="'+(zh?'關閉':'Close contact')+'">×</button></form><h2 id="isa-contact-title">'+(zh?'聯絡我們':'Get in touch')+'</h2>';
  for(const [host,label] of [['whatsapp.com',zh?'加入 WhatsApp':'Join WhatsApp'],['instagram.com','Instagram'],['mailto:',zh?'寄信給學生會':'Email ISA'],['guide.html',zh?'學生指南':'Student Guide']]){
   const source=document.querySelector('footer a[href*="'+host+'"]');
   if(!source)continue;
   const a=document.createElement('a');
   a.href=source.href;
   a.textContent=label;
   if(a.origin!==location.origin && a.protocol==='https:'){a.target='_blank';a.rel='noopener'}
   panel.append(a);
  }
  panel.onclick=e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()};
  document.body.append(panel);
  return panel;
 }
 document.addEventListener('click',e=>{
  if(!wants||video||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a[href]');
  if(!a||a.target==='_blank'||a.href!==new URL('contact.html',location.href).href)return;
  e.preventDefault();
  a.closest('dialog[open]')?.close();
  contact??=contactPanel();
  if(!contact.open)contact.showModal();
 });
 function hush(){video=true;render()}
 document.addEventListener('click',e=>{if(e.target.closest('.episode,.pitch,.watch-wide'))hush()},true);
 window.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement?.tagName==='IFRAME')hush()},80));
 document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')hush()},true);
 document.addEventListener('visibilitychange',render);
 window.addEventListener('pagehide',()=>clearInterval(timer));
 window.addEventListener('pageshow',render);
 render();
 try{if(localStorage.getItem('isaSound')==='true'){
 const resume=e=>{
  document.removeEventListener('click',resume,true);
  if(!video&&!e.target.closest('.isa-music,.episode,.pitch,.watch-wide,a'))play().catch(()=>{});
 };
 document.addEventListener('click',resume,true);
 }}catch{}
})();
