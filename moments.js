// One scroll sequence. All destinations remain regular links with motion off.
(()=>{
 const root=document.documentElement, q=s=>document.querySelector(s);
 const zh=root.lang==='zh-Hant', wide=matchMedia('(min-width: 980px) and (min-height: 650px)');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);
 const active=()=>root.classList.contains('play')&&!reduce.matches;
 const hero=q('#home.arrival-sky');
 let scene,stage,photos,earth,landing;
 if(hero){
   scene=document.createElement('div');scene.className='isa-story';
   stage=document.createElement('div');stage.className='isa-frame';
   hero.before(scene);scene.append(stage);stage.append(hero);
   earth=q('#earth');landing=q('.landing');
   photos=document.createElement('div');photos.className='isa-prints wrap';photos.id='campus-moments';
   const events=[
     ['welcome','Welcome Party','迎新晚會','welcome-party'],
     ['diwali26','Diwali','排燈節','diwali'],
     ['parade26','Anniversary Parade','校慶遊行','anniversary']
   ];
   photos.innerHTML='<div class="isa-heading"><div class="label">NCHU &nbsp; / &nbsp; 2026</div><h2>'+(zh?'初到臺中，<em>相聚中興。</em>':'A year <em>together.</em>')+'</h2></div><div class="isa-fan">'+events.map(([file,en,cn,id],i)=>'<a href="events.html#'+id+'" style="--angle:'+[-5,0,5][i]+'deg"><img loading="lazy" alt="" src="photos/'+file+'.jpg"><span>'+(zh?cn:en)+' <b aria-hidden="true">↗</b></span></a>').join('')+'</div>';
   stage.append(photos);
   const arrival=q('.flight-end a');
   arrival.href='#campus-moments';
   arrival.onclick=e=>{
     if(!scene.classList.contains('cinematic'))return;
     e.preventDefault();
     window.scrollTo({top:window.scrollY+scene.getBoundingClientRect().bottom-innerHeight,behavior:'smooth'});
   };
   scene.addEventListener('focusin',e=>{
     if(!scene.classList.contains('cinematic'))return;
     const r=scene.getBoundingClientRect();
     if(photos.contains(e.target)&&r.bottom>innerHeight+5)window.scrollBy({top:r.bottom-innerHeight,behavior:'instant'});
     if(hero.contains(e.target)&&r.top<0)window.scrollBy({top:r.top,behavior:'instant'});
   });
 }
 if(q('#roll')&&!hero){
   const showParade=()=>{
     if(location.hash!=='#anniversary')return;
     const choice=document.querySelectorAll('#roll .filterbar button')[3];
     if(choice){choice.click();q('#roll').scrollIntoView({behavior:'instant'})}
   };
   addEventListener('hashchange',showParade);showParade();
 }
 const lists=hero?[]:[...document.querySelectorAll('.event-dates,.past-events')];
 lists.forEach(list=>{
   list.classList.add('isa-trail');
   const items=Array.from(list.children);
   items.forEach((item,i)=>item.style.setProperty('--rank',i));
   if(list.matches('.event-dates')){
     const selected=()=>list.style.setProperty('--selected',items.findIndex(item=>item.matches('[aria-pressed=true]')));
     new MutationObserver(selected).observe(list,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});selected();
   }
 });
 const cards=hero?[]:[...document.querySelectorAll('.people article,.former-grid article')];
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return;
   observer.unobserve(target);
   if(!active())return;
   const i=cards.indexOf(target);
   const portrait=target.querySelector('.portrait,.former-photo');
   if(!portrait)return;
   portrait.classList.remove('unveil');
   portrait.animate([{clipPath:'circle(8% at 50% 60%)',transform:'translateY(20px) rotate('+((i%3-1)*7)+'deg)',opacity:.1},{clipPath:'circle(78% at 50% 50%)',transform:'none',opacity:1}],{duration:650,delay:(i%3)*75,fill:'backwards',easing:'cubic-bezier(.2,.8,.25,1)'});
 }),{threshold:.15});
 cards.forEach(card=>observer.observe(card));
 let pending=false,last=-1;
 function draw(){
   pending=false;
   const play=active();
   if(scene){
     const r=scene.getBoundingClientRect(),cinema=scene.classList.contains('cinematic');
     const p=cinema?clamp((-r.top)/(scene.offsetHeight-stage.offsetHeight)):0;
     document.body.classList.toggle('over-sky',r.top>=-16);
     if(p!==last){
       last=p;
       const turn=ease(clamp(p/.58)),fade=ease(clamp((p-.29)/.29));
       hero.style.setProperty('--turn',turn);
       hero.style.opacity=1-fade;
       hero.style.visibility=p>=.58?'hidden':'';
       hero.style.pointerEvents=p>.39?'none':'';
       earth.dispatchEvent(new CustomEvent('journey',{detail:turn}));
     }
     const progress=cinema?clamp((p-.27)/.61):play?clamp((innerHeight-photos.getBoundingClientRect().top)/(innerHeight*.55)):1;
     photos.style.visibility=cinema&&p<.27?'hidden':'';
     photos.style.pointerEvents=cinema&&p<.6?'none':'';
     photos.style.setProperty('--open',ease(progress));
     photos.style.setProperty('--split',1-ease(clamp((progress-.15)/.85)));
   }
   lists.forEach(list=>{
     const r=list.getBoundingClientRect();
     list.style.setProperty('--travel',play?clamp((innerHeight*.82-r.top)/(r.height+innerHeight*.18)):1);
   });
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(draw)}}
 function layout(){
   if(scene){
     const inset=q('main').offsetTop;
     scene.style.setProperty('--header-space',inset+'px');
     const fit=active()&&wide.matches&&landing.offsetHeight+inset<=innerHeight+1;
     scene.classList.toggle('cinematic',fit);last=-1;
   }
   schedule();
 }
 if(scene||lists.length){
   addEventListener('scroll',schedule,{passive:true});
   addEventListener('resize',layout);
   addEventListener('pageshow',layout);
   document.addEventListener('motionchange',layout);
   reduce.addEventListener('change',layout);
   if(scene){
     const size=new ResizeObserver(layout);
     [landing,q('header'),q('.season-nav')].forEach(el=>size.observe(el));
   }
   layout();
 }
})();