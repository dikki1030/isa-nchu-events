// ISA interactions. All destination links remain usable without effects.
(()=>{
const q=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const root=document.documentElement, zh=root.lang==='zh-Hant', t=(a,b)=>zh?b:a;
const motion=()=>root.classList.contains('play')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
const node=(tag,cls,txt)=>{const el=document.createElement(tag);el.className=cls;if(txt)el.textContent=txt;return el};
const btn=(cls,txt,fn)=>{const b=node('button',cls,txt);b.type='button';b.onclick=fn;return b};
const fx=(el,frames,ms=540,delay=0)=>motion()&&el.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.19,.85,.23,1)',fill:'backwards'});
const pic=(id,alt='')=>{const img=new Image();img.alt=alt;img.decoding='async';img.src='photos/'+id+'.jpg';return img};
const menu=q('#explorer'),links=all('.dock-list a',menu);
const covers=['friends26','DZL62I1CdL9','diwali26','DftZ9YCJSPh','DfJ8HfIifvb','DXwp30GiVm5','DeBPBV6idMB','De9BKBuvM0t','welcome'];
const tones=['#ffd578','#b3e4cf','#ffad83','#e2bafd','#fbb8d5','#ffe49a','#aae3fd','#fba991','#95ebd8'];
const preview=node('div','nav-print');preview.setAttribute('aria-hidden','true');
const caption=node('div','nav-caption');preview.append(caption);q('.dock-inner',menu).append(preview);
let current=-1,token=0;
function focusPage(i){
 if(current===i)return;
 current=i;const key=++token;
 menu.style.setProperty('--nav-ink',tones[i]);
 caption.textContent='0'+(i+1)+'   /   '+links[i].textContent;
 if(!matchMedia('(min-width:850px)').matches)return;
 const image=pic(covers[i]);
 image.onload=()=>{if(key!==token)return;const old=q('img',preview);preview.prepend(image);old?.remove();
 fx(image,[{clipPath:'inset(100% 0 0)',scale:1.15},{clipPath:'inset(0)',scale:1}],580)};
}
links.forEach((a,i)=>{
 a.dataset.folio='0'+(i+1);
 a.onpointerenter=a.onfocus=()=>focusPage(i);
});
new MutationObserver(()=>{if(menu.open)focusPage(Math.max(0,links.findIndex(a=>a.hasAttribute('aria-current'))))}).observe(menu,{attributes:true,attributeFilter:['open']});
function shut(){if(!motion()){menu.close();return}
 const a=fx(menu,[{clipPath:'inset(0)'},{clipPath:'inset(0 0 100%)'}],300);
 if(a)a.onfinish=()=>menu.close();else menu.close()
}
q('.close-dock span',menu).textContent=t('Close','關閉');
q('.close-dock',menu).onclick=shut;menu.oncancel=e=>{e.preventDefault();shut()};
const chapter=document.body.dataset.chapter;
if(chapter==='about'){
 const section=node('section','field-notes wrap');section.id='our-work';
 section.innerHTML='<div class="label">'+t('What we do','我們的工作')+'</div><h2>'+t('From arrival to <em>belonging.</em>','從初抵校園到<em>找到歸屬。</em>')+'</h2>';
 const notes=[
 ['First week','入學第一週','Start with the paperwork, the dorm key and the ride to campus. Our arrival guide brings the university’s answers together.','從入學文件、宿舍鑰匙到交通，入學指南整理了學校的官方資訊。','guide.html','DeBPBV6idMB'],
 ['At the table','相聚一桌','At the Welcome Party, newcomers compare notes with returning students. At Diwali, the whole campus is invited to celebrate.','新生在迎新會與學長姐交流，排燈節則邀請全校一起慶祝。','events.html','friends26'],
 ['In conversation','對話交流','Language Mix and ChatSphere give students a place to share everyday experiences across languages and departments.','透過 Language Mix 和 ChatSphere，來自不同科系的同學分享生活經驗。','blog.html#programmes','DXwp30GiVm5']];
 notes.forEach(([a,b,c,d,href,id],i)=>{
 const row=node('article','field-row');const photo=pic(id);photo.loading='lazy';
 row.innerHTML='<small>0'+(i+1)+' / 03</small><div><h3><a href="'+href+'">'+t(a,b)+' ↗</a></h3><p>'+t(c,d)+'</p></div>';row.append(photo);section.append(row)});
 q('.milestones').before(section);
}
const stories=all('.timeline article'),tabs=all('.event-dates button');
if(stories.length){
 const films=['diwali26','DeBPBV6idMB','DXwp30GiVm5','parade26','DfJ8HfIifvb','DZL62I1CdL9'];
 const modal=node('dialog','event-film');document.body.append(modal);
 const close=btn('film-close',t('Close ×','關閉 ×'),()=>modal.close());
 let slide=0;
 const shots=['diwali26','friends26','DftZ9YCJSPh'];
 function openStory(i){
 const card=stories[i],title=q('h3',card).textContent;
 modal.replaceChildren(close);modal.setAttribute('aria-label',title);modal.dataset.festival=i;
 const bg=node('div','film-bg');const copy=node('div','film-copy');
 copy.append(node('small','', '0'+(i+1)+' / 06   ·   '+q('.label',card).textContent),node('h2','',title),node('p','',q('p',card).textContent));
 const actions=node('div','film-actions');
 all('a[href]',card).filter(a=>a.textContent.trim()&&!a.querySelector('.artwork')).forEach(a=>{const link=a.cloneNode(true);link.className='';link.onclick=()=>modal.close();actions.append(link)});
 copy.append(actions);modal.append(bg,copy);
 if(!i){
 const lights=node('div','festival-lights');lights.setAttribute('aria-hidden','true');
 for(let j=0;j<22;j++){const flame=node('i','');flame.style.cssText='left:'+j*4.7+'%;top:'+(2+6*Math.abs(Math.sin(j*.29)))+'%;animation-delay:-'+j*.23+'s';lights.append(flame)}
 modal.append(lights);
 const reel=node('div','light-reel');const count=node('span','');
 const change=step=>{slide=(step+3)%3;const shot=pic(shots[slide]);bg.replaceChildren(shot);count.textContent='0'+(slide+1)+' / 03';fx(shot,[{opacity:.25,scale:1.08},{opacity:1,scale:1}],760)};
 const back=btn('', '←',()=>change(slide-1)),next=btn('','→',()=>change(slide+1));
 back.ariaLabel=t('Previous photo','上一張');next.ariaLabel=t('Next photo','下一張');
 reel.append(back,count,next);copy.append(reel);change(0);
 modal.onkeydown=e=>{if(e.key==='ArrowLeft')change(slide-1);if(e.key==='ArrowRight')change(slide+1)};
 }else{bg.append(i>3||i===2?node('div','film-motif'):pic(films[i]));modal.onkeydown=null}
 modal.showModal();close.focus();modal.scrollTop=0;
 fx(modal,[{clipPath:'inset(49.8% 0)'},{clipPath:'inset(0)'}],750);
 fx(copy,[{opacity:0,translate:'0 42px'},{opacity:1,translate:'0 0'}],660,240);
 document.dispatchEvent(new CustomEvent('isa-score',{detail:'festival'}));
 }
 modal.onclose=()=>{modal.replaceChildren();document.dispatchEvent(new CustomEvent('isa-score',{detail:''}))};
 stories.forEach((card,i)=>{
 const launch=btn('story-launch',i?t('Open story','開啟故事')+'  0'+(i+1)+' ↗':t('Inside Diwali ↗','走進排燈節 ↗'),()=>openStory(i));
 q('p',card).after(launch);
 tabs[i].addEventListener('click',()=>{const art=q('.artwork',card);
 fx(art,[{filter:'saturate(0)',scale:.94},{filter:'saturate(1)',scale:1}],700);
 fx(q('h3',card),[{opacity:0,translate:'-30px 0'},{opacity:1,translate:'0 0'}],540,100)});
 });
 if(location.hash==='#diwali-night')openStory(0);
}

const bag=q('.suitcase');
if(bag){
 const lid=q('.case-lid',bag);lid.innerHTML='<b>IND &nbsp; ✈ &nbsp; TPE</b><i>ISA · NCHU</i>';
 for(const side of ['front','back','left','right'])bag.append(node('span','case-edge edge-'+side));
 const items=all('button',bag);
 const control=btn('bag-key','',()=>set(!bag.classList.contains('opened')));
 q('.case-isa > div').append(control);bag.id='travel-case';control.setAttribute('aria-controls',bag.id);
 function set(open){
  bag.classList.toggle('opened',open);bag.parentElement.classList.toggle('unpacked',open);
  control.setAttribute('aria-expanded',String(open));control.textContent=open?t('Close suitcase ↑','合上行李箱 ↑'):t('Open suitcase ↓','打開行李箱 ↓');
  items.forEach(b=>b.inert=!open);
 }
 set(false);lid.onclick=()=>set(true);
 bag.onpointermove=e=>{if(e.pointerType!=='mouse'||!motion())return;
 const r=bag.getBoundingClientRect();bag.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*13+'deg')};
 bag.onpointerleave=()=>bag.style.removeProperty('--tilt');
}
const grid=q('#roll .photo-grid');
if(grid){
 const fit=img=>{if(img.naturalWidth)img.parentElement.style.setProperty('--ratio',img.naturalWidth+'/'+img.naturalHeight)};
 all('img',grid).forEach(fit);
 grid.addEventListener('load',e=>fit(e.target),true);
 const viewer=q('#big');
 if(viewer){
 const previous=()=>{const last=q('.previous-print',viewer);if(!last||!motion())return;
 fx(last,[{clipPath:'inset(0)',filter:'saturate(1)'},{clipPath:'inset(0 100% 0 0)',filter:'saturate(2)'}],520)};
 new MutationObserver(previous).observe(viewer,{childList:true,subtree:true});
 }
}
const screen=q('.cinema .screen');
if(screen){
 const number=node('span','film-index');screen.prepend(number);
 all('.episode').forEach((ep,i)=>{
 const set=()=>{number.textContent='NCHU   /   '+String(i+1).padStart(2,'0')+'   —   '+String(all('.episode').length).padStart(2,'0');
 fx(q('#film',screen),[{clipPath:'inset(46% 0)'},{clipPath:'inset(0)'}],610);
 fx(q('#film-info',screen),[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],430,140)};
 ep.addEventListener('click',set);if(ep.getAttribute('aria-current')==='true')set();
 });
}
all('.story-grid article').forEach((card,i)=>{
 const words=q('p',card).textContent;card.prepend(node('small','issue-mark','0'+(i+1)+'   /   '+t('Campus journal','校園誌')));
 const p=q('p',card);p.id='column-'+i;
 if(words.length>55){
 const toggle=btn('column-toggle','',()=>fold(!card.classList.contains('folded')));
 function fold(on){card.classList.toggle('folded',on);toggle.textContent=on?t('Read more +','展開 ＋'):t('Show less −','收合 −');toggle.setAttribute('aria-expanded',String(!on))}
 toggle.setAttribute('aria-controls',p.id);p.after(toggle);fold(true)}
});
all('.people article,.former-grid article').forEach((a,i)=>{const stamp=node('small','paper-no',String(i+1).padStart(2,'0'));stamp.setAttribute('aria-hidden','true');a.prepend(stamp)});
const above=q('.return-isa');
above.addEventListener('click',()=>{
 if(!motion())return;const r=above.getBoundingClientRect(),plane=node('span','flight-back','✈');
 plane.setAttribute('aria-hidden','true');document.body.append(plane);
 plane.style.left=r.left+'px';plane.style.top=r.top+'px';
 const a=plane.animate([{transform:'rotate(-100deg)'},{transform:'translate(-32vw,-33vh) rotate(-142deg)',offset:.48,opacity:1},{transform:'translate(-64vw,-94vh) rotate(-90deg)',opacity:0}],{duration:1050,easing:'ease-in-out'});
 a.onfinish=()=>plane.remove();
});
const observer=new IntersectionObserver(entries=>{for(const e of entries){
 if(!e.isIntersecting)continue;
 observer.unobserve(e.target);
 fx(e.target,[{opacity:0,translate:'0 26px',rotate:'-1.3deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],640);
}},{threshold:.08});
all('.field-row,.story-grid article,.case-isa,.paper-no,.cinema .screen').forEach(el=>observer.observe(el));
all('#events,#events-2026,#library,#stories,.milestones,#team-2025,#videos').forEach((s,i)=>{
 const ribbon=node('div','tide');ribbon.setAttribute('aria-hidden','true');
 ribbon.innerHTML='<svg viewBox="0 0 1200 48" preserveAspectRatio="none"><path fill="'+['#ffb85f','#55c8aa','#ba9bff'][i%3]+'" d="M0 20 Q100 -10 200 20 T400 20 T600 20 T800 20 T1000 20 T1200 20 V31 Q1100 1 1000 31 T800 31 T600 31 T400 31 T200 31 T0 31Z"/></svg>';s.prepend(ribbon)
});
if(matchMedia('(pointer:fine)').matches){
 const dot=q('.zoom-isa');
 all('.story-launch,.bag-key,.field-row a,.column-toggle').forEach(b=>{
 b.onpointermove=e=>{if(!motion())return;const r=b.getBoundingClientRect();b.style.translate=(e.clientX-r.x-r.width/2)*.1+'px '+(e.clientY-r.y-r.height/2)*.18+'px'};
 b.onpointerleave=()=>b.style.removeProperty('translate')});
 if(dot)document.addEventListener('pointermove',e=>{if(!motion()||!e.target.closest('.story-ink,.people a.portrait'))return;
 dot.hidden=false;dot.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true});
}
})();
