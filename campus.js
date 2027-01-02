// Campus interactions shared across the seven public pages.
(()=>{
  const one=(q,el=document)=>el.querySelector(q);
  const all=(q,el=document)=>Array.from(el.querySelectorAll(q));
  const cn=document.documentElement.lang==='zh-Hant';
  const t=(en,zh)=>cn?zh:en;
  const moving=()=>document.documentElement.classList.contains('play');
  const behavior=()=>moving()?'smooth':'instant';
  const button=(label,cls)=>{
    const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;return b;
  };
  function expand(el,source){
    if(!moving()||!source)return;
    const a=source.getBoundingClientRect(),b=el.getBoundingClientRect();
    if(!a.width||!b.width||a.bottom<0||a.top>innerHeight)return;
    const dx=a.x+a.width/2-b.x-b.width/2,dy=a.y+a.height/2-b.y-b.height/2;
    el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+Math.min(a.width/b.width,a.height/b.height)+')',opacity:.55},{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.82,.25,1)'});
  }
  // Draw two interlocking rings around each chapter photograph.
  const chapter=one('.chapter');
  if(chapter){
    const petals=(n,r,w)=>'<g>'+Array.from({length:n},(_,i)=>'<path transform="rotate('+i*360/n+')" d="M0 -58 Q'+w+' -175 0 -'+r+' Q-'+w+' -175 0 -58Z"/>').join('')+'</g>';
    chapter.insertAdjacentHTML('afterbegin','<svg class="petal-field" viewBox="-270 -270 540 540" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true">'+petals(32,248,57)+petals(16,216,89)+'</svg>');
  }
  const ink=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(!isIntersecting)return;
    ink.unobserve(target);
    if(!moving())return;
    if(target.matches('h2'))target.classList.add('ink-in');
    else all('b',target).forEach((el,i)=>{
      const end=Number(el.textContent);
      if(!Number.isFinite(end))return;
      const start=performance.now()+100*i;
      const tick=now=>{
        const t=moving()?Math.min(1,Math.max(0,(now-start)/900)):1;
        el.textContent=Math.round(end*(1-(1-t)**3));
        if(t<1)requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }),{threshold:.35});
  all('section h2,.facts').forEach(el=>ink.observe(el));
  // Event covers turn from the illustrated poster into a photograph.
  all('.scene-link .artwork').forEach(art=>{
    const file=['DftZ9YCJSPh','DeBPBV6idMB','DXwp30GiVm5'][art.dataset.scene];
    if(!file)return;
    const link=art.closest('.scene-link'),pic=new Image();
    pic.alt='';pic.loading='lazy';pic.className='event-print';
    pic.onerror=()=>toggle.remove();
    pic.src='photos/'+file+'.jpg';art.append(pic);
    const toggle=button(t('Photo','照片')+' ↔','flip-cover');
    toggle.setAttribute('aria-label',t('Switch cover for ','切換封面 ')+one('h3',link.closest('article')).textContent);
    toggle.setAttribute('aria-pressed','false');
    toggle.onclick=()=>{
      const on=link.classList.toggle('show-print');
      toggle.setAttribute('aria-pressed',on);toggle.textContent=t(on?'Poster':'Photo',on?'海報':'照片')+' ↔';
    };
    const box=document.createElement('div');box.className='cover-wrap';link.before(box);box.append(link,toggle);
  });

  // Six short films share one player and an indexed transport.
  const episodes=all('.playlist .episode');
  if(episodes.length){
    const bar=document.createElement('div');bar.className='film-cuts';
    const back=button('←',''),next=button('→',''),counter=document.createElement('output');
    back.setAttribute('aria-label',t('Previous film','上一部'));next.setAttribute('aria-label',t('Next film','下一部'));
    const current=()=>episodes.findIndex(e=>e.hasAttribute('aria-current'));
    const updateFilm=()=>{
      const i=current();
      counter.textContent=t('Film ','影片 ')+String(i+1).padStart(2,'0')+' / 0'+episodes.length;
      bar.style.setProperty('--played',100*(i+1)/episodes.length+'%');
    };
    back.onclick=()=>episodes[(current()+episodes.length-1)%episodes.length].click();
    next.onclick=()=>episodes[(current()+1)%episodes.length].click();
    episodes.forEach(e=>e.addEventListener('click',updateFilm));
    bar.append(back,counter,next);one('#film').after(bar);updateFilm();
  }

  // Jump to a chapter in the existing two-track history.
  const rail=one('.history-scroll');
  if(rail){
    const tabs=document.createElement('div');tabs.className='dates-isa';
    const entries=Array.from(rail.children);
    entries.forEach((entry,i)=>{
      const b=button(one('b',entry).textContent,'');
      b.onclick=()=>{
        rail.scrollBy({left:entry.getBoundingClientRect().left-rail.getBoundingClientRect().left,behavior:behavior()});
        entries.forEach((el,j)=>{el.classList.toggle('era-now',i===j);tabs.children[j].setAttribute('aria-pressed',i===j)});
        if(moving())entry.animate([{opacity:.3,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:360});
      };
      tabs.append(b);
    });
    rail.before(tabs);
  }

  // Illustrated story covers link to the corresponding programme.
  const art=[
    '<circle r="62" fill="#f9bf57"/><circle r="53" fill="#892e29"/>'+Array.from({length:8},(_,i)=>'<circle transform="rotate('+i*45+') translate(0 -36)" r="12" fill="'+['#ffdc86','#ff915c','#66c1a5'][i%3]+'"/>').join('')+'<circle r="18" fill="#fff1ce"/>',
    '<path d="M0 64V-42" stroke="#ffe691" stroke-width="5"/>'+[-1,1].map(d=>'<g transform="scale('+d+' 1)"><path fill="#66d9b2" d="M2 48Q8 -4 67 1Q60 46 2 48"/><path fill="#ffc16c" d="M2 1Q3 -49 46 -54Q50 -12 2 1"/></g>').join(''),
    '<path fill="#ff9957" d="M-78 -45h98v62h-60l-25 19V17h-13z"/><path fill="#6be7cc" style="mix-blend-mode:screen" d="M-20 -17h98v62H60v16L37 45h-57z"/><path d="M-60 -25h57M-60 -12h26M-2 4h58M-2 18h40" stroke="#153147" stroke-width="5"/>'
  ];
  all('.story-grid article').forEach((card,i)=>{
    if(!art[i])return;
    const a=document.createElement('a');a.href=one('a',card).href;a.className='story-ink';
    a.setAttribute('aria-label',one('h3',card).textContent);
    a.innerHTML='<svg viewBox="0 0 320 154" aria-hidden="true"><g transform="translate(160 77)"><g class="rings-isa" fill="none" stroke="#fff" opacity=".22">'+Array.from({length:12},(_,j)=>'<ellipse rx="149" ry="52" transform="rotate('+j*15+')"/>').join('')+'</g><g class="symbol-isa">'+art[i]+'</g></g></svg>';
    card.prepend(a);
  });

  const show=one('.start-show');
  if(show){
    if(location.hash==='#studio')location.replace('#roll');
    const dense=button(t('Contact sheet','縮圖總覽'),'photo-density');
    dense.setAttribute('aria-pressed','false');
    dense.onclick=()=>{
      const grid=one('.photo-grid');
      const compact=grid.classList.toggle('compact-isa');
      dense.setAttribute('aria-pressed',compact);
      if(moving())all('button',grid).forEach((el,i)=>el.animate([{scale:.85,opacity:.5},{scale:1,opacity:1}],{duration:250,delay:i*12,fill:'backwards'}));
    };
    show.after(dense);
  }
  const hero=one('.arrival-sky');
  one('.brand').insertAdjacentHTML('afterbegin','<svg class="seal-ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" pathLength="100" stroke-dasharray="100" /></svg>');
  const seal=one('.brand img');
  const emblem=document.createElement('span');
  emblem.className='brand-emblem';
  seal.before(emblem);
  emblem.append(seal,one('.brand .seal-ring'));
  if(hero){
    if(cn)one('.lead .actions .text').textContent='探索活動 ↗';
    new IntersectionObserver(([entry])=>document.body.classList.toggle('on-globe',entry.isIntersecting),{threshold:0}).observe(hero);
    one('.earth-box').insertAdjacentHTML('beforeend','<div class="flight-end"><span>'+t('Taoyuan','桃園')+'</span><svg viewBox="0 0 80 28" aria-hidden="true"><path pathLength="100" stroke-dasharray="100" d="M1 22Q20 -12 41 14T79 6"/></svg><a href="#community">'+t('Taichung · NCHU ↓','臺中 · 中興大學 ↓')+'</a></div>');
    const end=one('.flight-end');
    const arrive=()=>{end.classList.remove('arrived');requestAnimationFrame(()=>end.classList.add('arrived'))};
    document.addEventListener('isa-landed',arrive);

  }
  const mask=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(!isIntersecting)return;
    mask.unobserve(target);if(moving())target.classList.add('unveil');
  }),{threshold:.12});
  all('.chapter figure,.past-event img,.album img').forEach(el=>mask.observe(el));
  all('.btn').forEach(el=>{
    el.onpointermove=e=>{
      if(!moving()||e.pointerType!=='mouse')return;
      const r=el.getBoundingClientRect();
      el.style.translate=(e.clientX-r.left-r.width/2)*.045+'px '+(e.clientY-r.top-r.height/2)*.1+'px';
    };
    el.onpointerleave=()=>el.style.removeProperty('translate');
  });
  if(one('.photo-grid')){
    one('.photo-grid').addEventListener('click',e=>{
      const b=e.target.closest('button:not(.failed)');if(b&&one('#big').open)expand(one('#big'),b);
    });
  }
  const roster=all('.people article,.former-grid article');
  if(roster.length){
    const dlg=document.createElement('dialog');dlg.className='person-isa';document.body.append(dlg);
    dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
    roster.forEach(card=>{
      const link=button(t('View profile ↗','查看簡介 ↗'),'profile-link');
      card.append(link);
      link.onclick=()=>{
        const copy=card.cloneNode(true),wrap=document.createElement('div');
        wrap.className=card.parentElement.className;copy.removeAttribute('data-reveal');
        one('.profile-link',copy).remove();one('a',copy)?.classList.remove('unveil');
        const source=one('a',copy),more=document.createElement('a');
        if(source)more.href=source.href;more.target='_blank';more.rel='noopener';more.className='btn';
        more.textContent=t('Election announcement ↗','選舉公告 ↗');
        const close=button('×','profile-x');close.setAttribute('aria-label',t('Close profile','關閉簡介'));
        close.onclick=()=>dlg.close();wrap.append(copy);
        dlg.setAttribute('aria-label',one('h3',copy).textContent);
        const group=roster.filter(r=>r.parentElement===card.parentElement),n=group.indexOf(card);
        const nav=document.createElement('div'),prev=button('←',''),next=button('→',''),count=document.createElement('output');
        nav.className='profile-turn';count.textContent=(n+1)+' / '+group.length;
        prev.setAttribute('aria-label',t('Previous member','上一位'));next.setAttribute('aria-label',t('Next member','下一位'));
        const move=d=>{one('.profile-link',group[(n+d+group.length)%group.length]).click();one(d>0?'.profile-turn button:last-child':'.profile-turn button',dlg).focus({preventScroll:true})};
        prev.onclick=()=>move(-1);next.onclick=()=>move(1);nav.append(prev,count,next);
        dlg.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)};
        dlg.replaceChildren(close,wrap,nav,...(source?[more]:[]));
        if(!dlg.open){dlg.showModal();expand(dlg,one('.portrait,.former-photo',card))}
        else if(moving())wrap.animate([{opacity:.15,translate:'0 12px'},{opacity:1,translate:'0 0'}],280);
      };
    });
  }
  if(matchMedia('(pointer:fine)').matches){
    const dot=document.createElement('span');dot.className='zoom-isa';dot.textContent='↗';dot.setAttribute('aria-hidden','true');
    document.body.append(dot);
    document.addEventListener('pointermove',e=>{
      const active=moving()&&e.pointerType==='mouse'&&e.target.closest('.wall-card span,.photo-grid button,.gallery .enlarge');
      dot.hidden=!active;
      if(active)dot.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
    },{passive:true});
    dot.hidden=true;
    document.addEventListener('scroll',()=>dot.hidden=true,{passive:true});
    document.addEventListener('click',()=>dot.hidden=true);
    document.addEventListener('pointerleave',()=>dot.hidden=true);
  }
  const footer=one('footer');
  const sky=document.createElement('div');
  sky.innerHTML='<div class="skyline-info wrap"><div class="zone">'+t('India','印度')+' · IST<time></time></div><div class="zone">'+t('Taichung','臺中')+' · UTC+8<time></time></div></div>';
  let stars='',windows='';
  for(let i=0;i<85;i++)stars+='<circle cx="'+i*71%1200+'" cy="'+(i*47%107)+'" r="'+(i%3*.5+.5)+'"/>';
  for(let i=0;i<36;i++)windows+='<path d="M'+(469+i%12*23)+' '+(119+Math.floor(i/12)*15)+'h10v6h-10Z"/>';
  sky.innerHTML+='<svg class="skyline" viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true"><g class="stars" fill="#ffd296">'+stars+'</g><path fill="#285068" d="M0 140L119 72 202 118 345 63 610 153 786 74 816 80 924 33 1200 122V180H0Z"/><path fill="#08172a" d="M0 180V155H110V124H137V83H168V99H185V147H244V120H372V151H449V112H433V104H552V76H568V52H580V76H644V104H763V112H747V150H820V130H903V89H916V69H926V89H950V150H980V122H1080V157H1200V180Z"/><g fill="#ffbd70">'+windows+'</g><path d="M0 176Q270 145 600 172T1200 168" stroke="#ffbd70" fill="none"/></svg>';
  footer.prepend(sky);mask.observe(one('.skyline',sky));
  const clocks=all('time',sky),formats=['Asia/Kolkata','Asia/Taipei'].map(timeZone=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone}));
  function tick(){clocks.forEach((c,i)=>c.textContent=formats[i].format(new Date()))}
  tick();setInterval(tick,15000);
  const top=button('↑','return-isa');top.setAttribute('aria-label',t('Back to top','回到頂端'));document.body.append(top);
  top.onclick=()=>{window.scrollTo({top:0,behavior:behavior()});one('.brand').focus({preventScroll:true})};
  function update(){

    top.hidden=scrollY<innerHeight*.68;
    top.style.setProperty('--progress',Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%');
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
})();