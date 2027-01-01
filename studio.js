// ISA photo studio. The archive owns the originals; this view only layers display copies.
(()=>{
 const host=document.getElementById('studio');
 if(!host)return;
 const zh=document.documentElement.lang==='zh-Hant',t=(a,b)=>zh?b:a;
 const fx=[
 ['gallery','Gallery','相片廊'],['orbit','Orbit','環繞'],['stack','Stack','堆疊'],['contact','Contact sheet','相片牆'],
 ['split','Split','分割'],['exposure','Double exposure','雙重曝光'],['circle','Circle stack','圓形疊影'],['blocks','Colour blocks','色塊'],['ripple','Ripple','漣漪'],
 ['poster','Poster','海報'],['type','Repeat type','重複文字'],['counter','Halftone','網點'],['live','Broadcast','轉播'],['finish','Final frame','片尾'],
 ['promo','Promo reel','精彩集錦'],['teaser','Teaser','預告'],['stretch','Stretch','伸展'],['pixel','Pixels','像素'],['social','Filmstrip','膠卷']
 ];
 const group=[['Layouts','版面',0,4],['Blends','混合',4,9],['Posters','海報',9,14],['Reels','短片',14,19]];
 const $=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const srcs=Array.from(document.querySelectorAll('.albums .album'));
 const list=[
 ['diwali26','Diwali','排燈節',0],['welcome','Welcome Party','迎新晚會',1],['parade26','Anniversary Parade','校慶遊行',2],['friends26','Diwali · Friends','排燈節 · 好友',0]
 ].map(([file,en,cn,k])=>({src:'photos/'+file+'.jpg',label:t(en,cn),year:'2026',url:srcs[k].href}));
 oia.forEach((v,i)=>list.push({src:v.src,label:zh?['排燈節','迎新晚會','印度台北協會','排燈節舞台','迎新自拍','排燈節好友'][i]:v.title.replace(' 2025',''),year:'2025',url:v.url}));
 host.innerHTML=`<div class="st-title"><div><div class="label">ISA NCHU &nbsp; / &nbsp; 2025 – 26</div><h2>${t('Photo <em>studio</em>','相片<em>工作室</em>')}</h2></div><a href="#roll">${t('Browse all 393 photos ↓','瀏覽 393 張相片 ↓')}</a></div>
 <div class="st-shell">
 <div class="st-main">
 <div class="st-bar"><span class="st-index"></span><button class="st-play"></button><button class="st-full" aria-label="${t('Full screen','全螢幕')}">⛶</button></div>
 <div class="st-screen" tabindex="0" aria-label="${t('Photo preview. Use arrow keys to change photos.','相片預覽。使用方向鍵切換。')}"></div>
 <div class="st-nav"><button class="st-back" aria-label="${t('Previous photo','上一張')}">←</button><a class="st-caption" target="_blank" rel="noopener"></a><button class="st-next" aria-label="${t('Next photo','下一張')}">→</button></div>
 <div class="st-reel"></div></div>
 <div class="st-panel"><div class="st-count">${t('Choose a look','選擇風格')} <small>19</small></div>
 <div class="st-groups">${group.map(([a,b],i)=>'<button data-group="'+i+'">'+t(a,b)+'</button>').join('')}</div>
 <div class="st-picks"></div>
 <div class="st-adjust"><label><span></span><output></output></label><input type="range" min="0" max="100" value="50"></div>
 <div class="st-pair"><button data-slot="0">A</button><button data-slot="1">B</button><button class="st-swap" aria-label="${t('Swap images','交換圖片')}">⇄</button></div>
 <p class="st-help"></p>
 <div class="st-actions"><button class="st-mix">${t('Shuffle ↝','隨機 ↝')}</button><button class="st-clear">${t('Reset','重設')}</button></div></div></div>`;
 let a=0,b=2,slot=0,mode=0,value=50,timer=0,drag=null,skip=false;
 const wrap=n=>(n+list.length)%list.length,fmt=n=>String(n).padStart(2,'0');
 const panel=$('.st-screen'),rail=$('.st-reel'),slider=$('input'),play=$('.st-play');
 const canMove=()=>!paused&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 const groupOf=()=>group.findIndex(g=>mode>=g[2]&&mode<g[3]);
 const photo=(n,cls='')=>{
   const img=new Image();img.className=cls;img.alt=list[n].label;img.referrerPolicy='no-referrer';
   img.onerror=()=>{
     img.hidden=true;
     if(img.closest('.st-screen')&&n===a) $('.st-help').textContent=t('Preview unavailable. Open the album from the caption.','無法預覽，請點選標題開啟相簿。');
     if(img.parentNode?.matches('.st-reel button'))img.parentNode.textContent=fmt(n+1);
   };img.src=list[n].src;return img;
 };
 function buildRail(){
   rail.replaceChildren();
   list.forEach((p,i)=>{
     const el=document.createElement('button');el.title=p.label+' · '+p.year;
     el.setAttribute('aria-label',el.title);el.append(photo(i));el.onclick=()=>choose(i);rail.append(el);
   });
 }
 function tune(){
   panel.style.setProperty('--amt',value/100);
   panel.style.setProperty('--cut',value+'%');
   panel.style.setProperty('--radius',(8+value*.55)+'%');
   slider.value=value;$('.st-adjust output').textContent=value+'%';
 }
 function choose(n){
   n=wrap(n);
   if(slot===1){if(n===a)a=b;b=n}else{if(n===b)b=a;a=n}
   render();
 }
 function advance(d){
   slot=0;choose(a+d);
 }
 function layer(name,txt=''){
   const box=document.createElement('div');box.className=name;box.textContent=txt;panel.append(box);return box;
 }
 function animate(el,frames,duration=560,delay=0){
   if(canMove())el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.78,.22,1)',fill:'backwards'});
 }
 function render(){
   const [key,en,cn]=fx[mode],p=list[a],g=groupOf(),pair=g===1;
   panel.replaceChildren();panel.dataset.fx=key;
   $('.st-index').textContent=fmt(a+1)+' / '+fmt(list.length)+'   ·   '+t(en,cn);
   const cap=$('.st-caption');cap.textContent=p.label+' · '+p.year+' ↗';cap.href=p.url;
   all('[data-group]').forEach((el,i)=>el.setAttribute('aria-pressed',i===g));
   all('[data-look]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.look)===mode));
   $('.st-pair').hidden=!pair;$('.st-adjust').hidden=!pair;
   all('[data-slot]').forEach((el,i)=>{
     el.setAttribute('aria-pressed',slot===i);el.replaceChildren(photo(i?b:a),i?'B':'A');
   });
   $('.st-help').textContent=pair?t('Pick A or B, then a thumbnail. Drag across the photo to adjust the effect.','選擇 A 或 B 後點選縮圖，拖曳相片調整效果。'):t('Swipe or use ← → to change photos. Open any archive photo to add it here.','滑動或使用方向鍵切換。開啟相簿中的相片即可加入。');
   [...rail.children].forEach((el,i)=>{
     el.setAttribute('aria-pressed',i===(slot?b:a));el.classList.toggle('partner',pair&&i===(slot?a:b));
   });
   const thumb=rail.children[slot?b:a];
   rail.scrollTo({left:thumb.offsetLeft-(rail.clientWidth-thumb.offsetWidth)/2,behavior:canMove()?'smooth':'instant'});
   if(g===0||key==='social'){
     const range=key==='contact'?[0,1,2,3,4,5]:key==='stack'?[2,1,0]:[-1,0,1];
     range.forEach((d,i)=>{
       const n=wrap(a+d),card=document.createElement('button');
       card.className='st-card';card.style.setProperty('--d',d);card.dataset.offset=d;
       card.setAttribute('aria-label',list[n].label+' '+list[n].year);card.append(photo(n));
       card.onclick=()=>{if(skip)return;if(d)choose(n);else toggleFull()};
       panel.append(card);
       animate(card,[{opacity:.25,translate:'32px 12px',scale:'.94'},{opacity:1,translate:'0 0',scale:'1'}],450,i*40);
     });
     return;
   }
   const base=photo(a,'st-base');panel.append(base);
   if(pair){
     const upper=photo(b,'st-upper');panel.append(upper);
     const label=[t('Position','位置'),t('Exposure','曝光'),t('Radius','半徑'),t('Colour strength','色彩強度'),t('Wave size','波紋大小')][mode-4];
     $('.st-adjust label span').textContent=label;slider.setAttribute('aria-label',label);
     if(key==='split')layer('st-line','↔');
     if(key==='blocks'){
       const paint=layer('st-colours');
       animate(paint,[{clipPath:'inset(50% 50%)'},{clipPath:'inset(0)'}],560);
     }
     if(key==='circle'||key==='ripple'){
       for(let k=1;k<=3;k++){const ring=layer('st-ring');ring.style.setProperty('--r',k)}
     }
     tune();animate(upper,[{opacity:0},{}]);return;
   }
   if(g===2){
     const title=layer('st-headline');
     const txt=key==='counter'?p.year:key==='live'?'ISA / '+p.year:key==='finish'?t('See you next time.','下次見。'):p.label;
     if(key==='type'){
       for(let i=0;i<4;i++){const line=document.createElement('span');line.textContent=txt;title.append(line);animate(line,[{translate:(i%2?'-':'')+'35% 0',opacity:0},{}],580,i*90)}
     }else{
       title.textContent=txt;animate(title,[{clipPath:'inset(100% 0 0)',translate:'0 18px'},{clipPath:'inset(0)',translate:'0 0'}]);
     }
     if(key==='counter'){
       layer('st-dots');animate(title,[{scale:'.7',opacity:0},{}],650);
       if(canMove())for(let i=0;i<6;i++)setTimeout(()=>{if(title.isConnected&&canMove())title.textContent=i===5?p.year:String(Number(p.year)-5+i)},i*78);
     }
     if(key==='live'){
       const lower=layer('st-tag','●  '+p.label);
       animate(lower,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],600);
     }
     if(key==='finish'){
       layer('st-tag','NCHU  /  '+p.year);
       animate(base,[{clipPath:'circle(5% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],980);
     }
     return;
   }
   if(key==='pixel'||key==='teaser'){
     const cols=key==='pixel'?10:5,rows=key==='pixel'?6:1;
     if(canMove())for(let i=0;i<cols*rows;i++){
       const tile=layer('st-tile');tile.style.cssText='left:'+i%cols*100/cols+'%;top:'+Math.floor(i/cols)*100/rows+'%;width:'+101/cols+'%;height:'+101/rows+'%';
       tile.animate([{opacity:1,scale:'1'},{opacity:0,scale:key==='pixel'?'0':'1 0'}],{duration:470,delay:key==='pixel'?(i*37%61)*9:i*87,fill:'both'}).onfinish=()=>tile.remove();
     }
   }else if(key==='stretch')animate(base,[{transform:'scaleY(.08) scaleX(1.28)',filter:'blur(14px)'},{transform:'scaleY(1) scaleX(1)',filter:'none'}],700);
   else {
     animate(base,[{scale:'1.17'},{scale:'1'}],2350);
     const ribbon=layer('st-tag',p.label+'  /  '+p.year);
     animate(ribbon,[{translate:'-90% 0'},{}],490);
   }
 }
 function pick(n){
   mode=n;slot=0;value=mode===5?65:50;
   const g=group[groupOf()];
   $('.st-picks').innerHTML=fx.slice(g[2],g[3]).map((f,i)=>'<button data-look="'+(i+g[2])+'"><i class="st-icon">'+['▥','◉','▱','▦','◧','◒','◎','▚','◌','Aa','≋','#','◩','◫','▶','▥','↕','▩','▤'][i+g[2]]+'</i>'+t(f[1],f[2])+'</button>').join('');
   all('[data-look]').forEach(el=>el.onclick=()=>{mode=+el.dataset.look;value=mode===5?65:50;render()});
   render();
 }
 all('[data-group]').forEach((el,i)=>el.onclick=()=>pick(group[i][2]));
 all('[data-slot]').forEach((el,i)=>el.onclick=()=>{slot=i;render()});
 $('.st-swap').onclick=()=>{[a,b]=[b,a];render()};
 slider.oninput=()=>{value=+slider.value;tune()};
 $('.st-back').onclick=()=>advance(-1);$('.st-next').onclick=()=>advance(1);
 $('.st-mix').onclick=()=>{const old=a;a=wrap(a+1+Math.floor(Math.random()*(list.length-1)));b=old;render()};
 function stop(){clearInterval(timer);timer=0;play.textContent=t('▶ Play','▶ 播放');play.setAttribute('aria-pressed','false')}
 play.onclick=()=>{if(timer){stop();return}slot=0;timer=setInterval(()=>advance(1),3200);play.textContent=t('Ⅱ Pause','Ⅱ 暫停');play.setAttribute('aria-pressed','true')};
 $('.st-clear').onclick=()=>{stop();a=0;b=2;pick(0)};
 function toggleFull(){
   const big=host.classList.toggle('st-wide');
   document.body.classList.toggle('st-locked',big);
   $('.st-full').textContent=big?'×':'⛶';
   $('.st-full').setAttribute('aria-label',big?t('Exit full screen','退出全螢幕'):t('Full screen','全螢幕'));
   if(big)host.scrollTop=0;
   for(const el of document.querySelectorAll('header,.season-nav,main> :not(#studio),footer,.route-pair,.return-isa'))el.inert=big;
   $('.st-full').focus({preventScroll:true});if(!big)$('.st-shell').scrollIntoView({block:'center',behavior:'instant'});
 }
 $('.st-full').onclick=toggleFull;
 panel.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();advance(e.key==='ArrowRight'?1:-1);panel.focus({preventScroll:true})}
 };
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&host.classList.contains('st-wide'))toggleFull()});
 function move(e){
   const r=panel.getBoundingClientRect();
   value=Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*100);
   panel.style.setProperty('--cy',Math.max(0,Math.min(100,100*(e.clientY-r.top)/r.height))+'%');tune();
 }
 panel.onpointerdown=e=>{
   if(!e.isPrimary)return;skip=false;drag=e.clientX;
   if(groupOf()===1){panel.setPointerCapture(e.pointerId);move(e)}
 };
 panel.onpointermove=e=>{
   if(drag!==null&&groupOf()===1)move(e);
   if(!canMove()||e.pointerType!=='mouse')return;
   const card=e.target.closest('.st-card');
   if(card&&panel.dataset.fx==='orbit'){
     const r=panel.getBoundingClientRect();
     panel.style.setProperty('--pan',((e.clientX-r.left)/r.width-.5)*-44+'px');
   }
 };
 panel.onpointerleave=()=>{panel.style.removeProperty('--pan');if(groupOf()!==1)drag=null};
 panel.onpointerup=e=>{
   if(drag===null)return;const dx=e.clientX-drag;drag=null;
   if(groupOf()!==1&&Math.abs(dx)>35){skip=true;advance(dx<0?1:-1);setTimeout(()=>skip=false,260)}
 };
 panel.onpointercancel=()=>drag=null;
 panel.ondragstart=e=>e.preventDefault();
 document.addEventListener('motionchange',()=>{stop();if(!canMove())panel.getAnimations({subtree:true}).forEach(x=>{if(Number.isFinite(x.effect?.getComputedTiming().endTime))x.finish();else x.cancel()})});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop()}).observe(host);
 const add=document.createElement('button');add.className='st-add';add.textContent=t('＋ Use in studio','＋ 加入工作室');
 big.querySelector('.showbar').append(add);
 add.onclick=()=>{
   if(!ready||picture.hidden)return;
   const p=photos[index],url=original(p.id);
   let n=list.findIndex(x=>x.src===picture.getAttribute('src'));
   if(n<0){n=list.length;list.push({label:p.label,src:picture.src,url,year:typeof p.id==='number'?'2025':'2026'});buildRail()}
   big.close();stop();choose(n);host.scrollIntoView({behavior:'instant'});panel.focus({preventScroll:true})
 };
 const updateAdd=()=>add.disabled=!ready||picture.hidden;
 new MutationObserver(updateAdd).observe(big.querySelector('.screen'),{attributes:true,childList:true,subtree:true,attributeFilter:['hidden','src']});
 buildRail();stop();pick(0);
})();