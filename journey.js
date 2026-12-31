(()=>{
// The flag uses a single fabric surface. Bands, wheel and shading share its coordinates.
function mountFlag(host) {
  const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  const {PI,sin,cos}=Math, tau=PI*2;
  let time=0, gust=0, phase=0, amplitude=1, last=0, raf=0, visible=true;
  // A pinned hoist and travelling waves, with less slack at the top seam.
  function point(x,y){
    const u=x/300,v=y/200, p=u*7.4-phase+.37*v;
    const fold=sin(p)+.34*sin(p*1.92+.73*time)+.12*sin(3*p-.25*time);
    const slack=amplitude*(.74+.26*v);
    return [14+x-9*u+slack*u*(3.7*cos(p)+2*sin(1.8*p)),
      32+y+8*u+slack*u*(14*fold+4*sin(time*2.4-u*4))];
  }
  function band(top,bottom,fill){
    ctx.beginPath();
    for(let x=0;x<=300;x+=3)ctx.lineTo(...point(x,top));
    for(let x=300;x>=0;x-=3)ctx.lineTo(...point(x,bottom));
    ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill()}
  }
  function wheelPoint(angle,r){return point(150+cos(angle)*r,100+sin(angle)*r)}
  function circle(r){
    ctx.beginPath();
    for(let k=0;k<=96;k++)ctx.lineTo(...wheelPoint(k*tau/96,r));
    ctx.closePath();
  }
  function draw(){
    ctx.clearRect(0,0,334,276);
    band(0,200,'#fff');
    ctx.strokeStyle='#53341a33';ctx.lineWidth=1.3;ctx.stroke();
    band(0,200/3,'#ff9933');band(400/3,200,'#138808');
    ctx.fillStyle=ctx.strokeStyle='#000080';
    circle(29);ctx.lineWidth=2.7;ctx.stroke();circle(5);ctx.fill();
    for(let i=0;i<24;i++){
      const a=i*tau/24;
      ctx.beginPath();
      for(const [da,r] of [[0,4],[-.064,12],[0,29],[.064,12]])ctx.lineTo(...wheelPoint(a+da,r));
      ctx.fill();
      ctx.beginPath();ctx.arc(...wheelPoint(a+PI/24,27.5),1.15,0,tau);ctx.fill();
    }
    const light=ctx.createLinearGradient(14,0,300,23);
    for(let i=0;i<=48;i++){
      const u=i/48,p=u*7.4-phase-.15;
      const d=(cos(p)*.65+cos(p*1.92+.73*time)*.34+.17*cos(3*p-.25*time))*(.48+u*.52);
      light.addColorStop(u,d>0?'rgba(57,27,10,'+d*.27+')':'rgba(255,255,255,'+(-d*.32)+')');
    }
    band(0,200,light);
    ctx.strokeStyle='#ffffff70';ctx.lineWidth=1.3;
    ctx.beginPath();ctx.moveTo(18,33);ctx.lineTo(18,231);ctx.stroke();
  }
  function tick(now){
    raf=requestAnimationFrame(tick);
    if(last&&now-last<1000/48)return;
    const dt=last?Math.min((now-last)/1000,.05):0;
    last=now;time+=dt;gust*=Math.exp(-1.25*dt);
    amplitude+=(1+.12*sin(time*1.7)+gust*.52-amplitude)*(1-Math.exp(-6*dt));
    phase+=dt*(3.25+gust*4.8+.36*sin(time*.82));
    draw();
  }
  function sync(){
    cancelAnimationFrame(raf);last=0;
    host.disabled=paused;
    if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  function size(){
    const ratio=Math.min(3,devicePixelRatio||1);
    canvas.width=Math.max(334,Math.round(host.clientWidth*ratio));
    canvas.height=Math.round(canvas.width*276/334);
    ctx.setTransform(canvas.width/334,0,0,canvas.height/276,0,0);
    draw();
  }
  host.addEventListener('pointerenter',()=>gust=.64);
  host.addEventListener('click',()=>gust=1.65);
  size();sync();
  if(window.ResizeObserver)new ResizeObserver(size).observe(host);
  if(window.IntersectionObserver)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(host);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('motionchange',sync);
}

function journey(stage){
  const land=document.createElement('div');
  land.className='journey';land.setAttribute('aria-hidden','true');
  const svg=(w,content)=>'<svg viewBox="0 0 '+w+' 124" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+content+'</svg>';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const gate=svg(360,`
    <circle cx="116" cy="78" r="44" fill="#ffc36e" stroke="none"/>
    <path d="M0 82Q39 70 82 94T188 99T360 124H0" stroke="none" fill="#f9d7a1"/>
    <path d="M0 103l24-8 32 9 44-4 55 10 30-6 31 6 42-2 21 8 48 6H0" fill="#eeb485" stroke="none"/>
    <g fill="#ffedcc">
    <path d="M28 123V88h56v35M31 88q1-9 8-10h34q7 1 8 10M36 78q-2-12 7-18l13-9 13 9q9 6 7 18M56 51V42"/>
    ${repeat(4,i=>'<path d="M'+(34+i*12)+' 116v-14q4-12 8 0v14Z"/>')}
    <path d="M123 123v-10h5l5-53h-5v-5h5V42h6v-7h58v7h6v13h5v5h-5l5 53h5v10H123Z"/>
    <path d="M143 35v-6h50v6m-60 7h70m-70 13h70m-70 5h70m-75 53h23m34 0h23M146 123V90a22 22 0 1144 0v33"/>
    <path fill="#edac74" d="M151 123V90a17 17 0 0134 0v33Z"/>
    <path d="M139 68l-3 38m61-38 3 38M127 118h19m44 0h21"/>
    <text x="168" y="51" text-anchor="middle" font-size="8" letter-spacing="2" font-weight="bold" stroke="none" fill="currentColor">INDIA</text>
    <path d="M224 123V94h57v29m-61-29h65l-8-5h-49zM233 89v-8h39v8m-37-8q17-26 35 0m-17-12v-6"/>
    ${repeat(4,i=>'<path d="M'+(230+i*12)+' 123v-17q4-13 8 0v17"/>')}
    </g><g class="flock"><path d="M78 28q7-3 11 4 4-7 11-6m-2-11q6-2 8 3 4-6 9-5M232 48q5-2 9 3 3-6 9-5"/></g>
  `);
  const city=svg(360,`
    <path d="M0 124L67 99 97 85 114 87 175 51 215 79 276 44 315 70 357 46 360 124Z" fill="#c6e2cc" stroke="none"/>
    <path d="M0 124L86 107 153 84 212 102 272 78 306 89 360 64V124Z" fill="#88b69d" stroke="none"/>
    <g fill="#deefdd"><path d="M57 123V98h24V72h26v51m-21-51V61h16v11M93 61V50m-6 30h14m-14 9h14m-14 9h14M115 123V90h27v33m-22-25h17m-17 8h17"/>
    <path d="M165 124l3-30h26l3 30M181 26V3m-5 23v-8h10v8"/>
    ${repeat(8,i=>'<path d="M171 '+(98-i*9)+'l-3-9h26l-3 9Z"/>')}
    <path d="M212 124V94h28v30m-22-23v15m7-15v15m7-15v15M313 124V77h20v47m-16-41h12m-12 8h12m-12 8h12"/>
    <path d="M260 124V75h34v49m-17-70V42"/>
    ${repeat(3,i=>'<path d="M'+(245+i*4)+' '+(107-i*20)+'q17-4 '+(32-i*4)+' -18q'+(15-i*4)+' 14 '+(32-i*4)+' 18l-6 4h-'+(52-i*8)+'Z"/>')}
    </g><g class="flock"><path d="M102 34q7-3 11 4 4-7 11-6m-34-8q6-2 8 3 4-6 9-5M225 38q5-2 9 3 3-6 9-5"/></g>
  `);
  const route=svg(760,`<path id="flight" d="M14 90 C145 -8 263 107 356 71 C436 40 350 -6 342 42 C328 113 490 112 586 65 Q668 24 746 65" stroke-dasharray="5 7" opacity=".6"/>
  <circle cx="14" cy="90" r="4" fill="#f48436"/><circle cx="746" cy="65" r="4" fill="#3f906c"/>
  <g class="glider" fill="#ee7639" stroke="#8f401d" stroke-width="1.3"><path d="M-24-14L26 0-25 15-16 1Z"/><path d="M-16 1L26 0-12 6-8 14-16 1" fill="#fff6db"/></g>`);
  land.innerHTML=gate+route+city;
  stage.append(land);
  const path=land.querySelector('#flight'),plane=land.querySelector('.glider'),length=path.getTotalLength();
  let raf=0,last=0,elapsed=0,visible=true;
  function position(u){
    const a=path.getPointAtLength(length*u),b=path.getPointAtLength(length*u+1);
    plane.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+')');
    plane.style.opacity=Math.min(1,12*u,12*(1-u));
  }
  function fly(now){
    raf=requestAnimationFrame(fly);
    if(now-last<32)return;
    elapsed+=last?Math.min(now-last,60):0;last=now;
    position((.235+elapsed/12300)%1);
  }
  function sync(){
    cancelAnimationFrame(raf);last=0;
    if(!paused&&!document.hidden&&visible)raf=requestAnimationFrame(fly);
  }
  position(.235);sync();
  if(window.IntersectionObserver)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(land);
  document.addEventListener('motionchange',sync);
  document.addEventListener('visibilitychange',sync);
}

const stage=document.querySelector('.stage');
mountFlag(stage.querySelector('.tiranga'));
journey(stage);
})();