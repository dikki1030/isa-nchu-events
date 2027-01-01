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
  const hero=one('.lake');
  one('.brand').insertAdjacentHTML('afterbegin','<svg class="seal-ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" pathLength="100" stroke-dasharray="100" /></svg>');
  const seal=one('.brand img');
  new ResizeObserver(()=>one('.brand').style.setProperty('--seal',seal.offsetWidth+'px')).observe(seal);
  if(hero){
    if(cn){
      one('.overline span').textContent='國立中興大學印度學生會';
      one('.welcome-copy h1').innerHTML='<span>印度在</span> <em>中興</em>';
      one('.welcome-copy p').textContent='在臺中，找到你的夥伴。';
      one('.welcome-copy .btn').innerHTML='探索活動 <span>↗</span>';
      one('.lake-edge span').textContent='從印度到臺灣';
    }
    const size=()=>hero.style.setProperty('--mast-height',one('main').offsetTop+'px');
    size();new ResizeObserver(size).observe(one('header'));
    hero.onpointermove=e=>{
      if(!moving()||e.pointerType!=='mouse')return;
      hero.style.setProperty('--mx',12-24*e.clientX/innerWidth+'px');
      hero.style.setProperty('--my',8-16*e.clientY/innerHeight+'px');
    };
    one('.earth-box').insertAdjacentHTML('beforeend','<div class="flight-end"><span>'+t('Taoyuan','桃園')+'</span><svg viewBox="0 0 80 28" aria-hidden="true"><path pathLength="100" stroke-dasharray="100" d="M1 22Q20 -12 41 14T79 6"/></svg><a href="#community">'+t('Taichung · NCHU ↓','臺中 · 中興大學 ↓')+'</a></div>');
    const end=one('.flight-end');
    const arrive=()=>{end.classList.remove('arrived');requestAnimationFrame(()=>end.classList.add('arrived'))};
    document.addEventListener('isa-landed',arrive);
    one('.flight-end a').onclick=e=>{
      e.preventDefault();
      if(moving())one('#earth').animate([{scale:1},{scale:1.58,transformOrigin:'73% 42%',opacity:.35},{scale:1}],850);
      one('#community').scrollIntoView({behavior:behavior()});
      history.replaceState(null,'','#community');
    };
  }
  const mask=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(!isIntersecting)return;
    mask.unobserve(target);if(moving())target.classList.add('unveil');
  }),{threshold:.12});
  all('.chapter figure,.portrait,.former-photo,.past-event img,.album img').forEach(el=>mask.observe(el));
  all('.btn').forEach(el=>{
    el.onpointermove=e=>{
      if(!moving()||e.pointerType!=='mouse')return;
      const r=el.getBoundingClientRect();
      el.style.translate=(e.clientX-r.left-r.width/2)*.045+'px '+(e.clientY-r.top-r.height/2)*.1+'px';
    };
    el.onpointerleave=()=>el.style.removeProperty('translate');
  });
  const albums=all('.albums .album');
  if(albums.length){
    const wall=document.createElement('section');
    wall.className='wall wrap';
    wall.innerHTML='<div class="wall-head"><div><div class="label">ISA · 2025 / 2026</div><h2>'+t('On <em>campus</em>','校園<em>回憶</em>')+'</h2></div><div class="wall-controls"><output></output><button aria-label="'+t('Previous album','上一個相簿')+'">←</button><button aria-label="'+t('Next album','下一個相簿')+'">→</button></div></div><div class="wall-track"></div>';
    one('.chapter').after(wall);
    const track=one('.wall-track',wall),[back,forward]=all('button',wall);
    const filters=all('#roll .filterbar button');
    const originals=[...albums,...all('.past-event')];
    const cover=document.createElement('dialog');
    cover.className='wall-preview';
    cover.innerHTML='<button class="profile-x" aria-label="'+t('Close','關閉')+'">×</button><img referrerpolicy="no-referrer" alt=""><div><strong></strong><button class="btn"></button></div>';
    document.body.append(cover);
    one('.profile-x',cover).onclick=()=>cover.close();
    cover.onclick=e=>{if(e.target===cover)cover.close()};
    originals.forEach((album,i)=>{
      const b=button('','wall-card'),pic=one('img',album).cloneNode();
      b.innerHTML='<span></span><strong></strong><small></small>';
      one('span',b).append(pic);pic.alt='';pic.loading='lazy';
      one('strong',b).textContent=one('strong',album).textContent+' ↗';
      one('small',b).textContent=one('.label',album).textContent;
      b.onclick=()=>{
        const title=one('strong',album).textContent;
        cover.setAttribute('aria-label',title);
        const large=one('img',cover);large.src=pic.src;large.alt=title;
        one('strong',cover).textContent=title+' · '+one('.label',album).textContent;
        const open=one('.btn',cover);
        open.textContent=i<albums.length?t('Browse album →','瀏覽相簿 →'):t('OIA album ↗','國際處相簿 ↗');
        open.onclick=()=>{
          cover.close();
          if(i>=albums.length){album.click();return}
          filters[i+1].click();filters[i+1].focus({preventScroll:true});
          one('#roll').scrollIntoView({behavior:behavior()});
        };
        cover.showModal();expand(cover,pic);
      };
      track.append(b);mask.observe(one('span',b));
    });
    let pos=0;
    const cards=Array.from(track.children);
    function sync(){
      const max=track.scrollWidth-track.clientWidth;
      const step=cards[1].offsetLeft-cards[0].offsetLeft;
      pos=track.scrollLeft>=max-2?cards.length-1:Math.round(track.scrollLeft/step);
      back.disabled=pos===0;forward.disabled=pos===cards.length-1;
      one('output',wall).textContent=(pos+1)+' / '+cards.length;
    }
    const go=d=>track.scrollTo({left:cards[Math.max(0,Math.min(cards.length-1,pos+d))].offsetLeft-cards[0].offsetLeft,behavior:behavior()});
    back.onclick=()=>go(-1);forward.onclick=()=>go(1);
    track.onscroll=sync;new ResizeObserver(sync).observe(track);sync();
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
        one('.profile-link',copy).remove();one('a',copy).classList.remove('unveil');
        const source=one('a',copy),more=document.createElement('a');
        more.href=source.href;more.target='_blank';more.rel='noopener';more.className='btn';
        more.textContent=t('Election announcement ↗','選舉公告 ↗');
        const close=button('×','profile-x');close.setAttribute('aria-label',t('Close profile','關閉簡介'));
        close.onclick=()=>dlg.close();wrap.append(copy);
        dlg.setAttribute('aria-label',one('h3',copy).textContent);
        dlg.replaceChildren(close,wrap,more);dlg.showModal();expand(dlg,one('a',card));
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
    document.body.classList.toggle('down',scrollY>48);
    top.hidden=scrollY<innerHeight*.68;
    top.style.setProperty('--progress',Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%');
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
})();