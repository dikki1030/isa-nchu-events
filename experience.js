// Interaction patterns shared by the public pages.
(()=>{
  const $=(s,p=document)=>p.querySelector(s);
  const $$=(s,p=document)=>[...p.querySelectorAll(s)];
  const moving=()=>!document.documentElement.classList.contains('paused');
  const links=$$('nav a');
  const menuButton=$('.menu');
  const menuPanel=document.createElement('dialog');
  menuPanel.id='explorer';
  menuPanel.setAttribute('aria-label','Explore ISA');
  menuPanel.innerHTML='<div class="atlas-head"><span>ISA NCHU &nbsp; / &nbsp; Explore</span><button autofocus aria-label="Close menu">×</button></div><div class="atlas-body"><div class="atlas-links"></div><figure aria-hidden="true"><figcaption></figcaption></figure></div>';
  document.body.append(menuPanel);
  const media=[
    ['diwali26','Indian Students Association'],
    ['DZL62I1CdL9','Our community in Taichung'],
    ['DXwp30GiVm5','Celebrations and gatherings'],
    ['DfJ8HfIifvb','2025–26 · 393 photos'],
    ['DftZ9YCJSPh','Six films from NCHU'],
    ['DfJ8HfIifvb','Indians at NCHU'],
    ['DeBPBV6idMB','Arrival checklist and student Q&A'],
    ['diwali','Elected representatives · 2026–27'],
    ['DZL62I1CdL9','Email, WhatsApp and Instagram']
  ];
  const cover=$('figure',menuPanel);
  const caption=$('figcaption',cover);
  let last=-1;
  function preview(i){
    if(i===last)return;
    last=i;
    const image=new Image();
    image.alt='';image.src='photos/'+media[i][0]+'.jpg';
    cover.querySelector('img')?.remove();
    cover.prepend(image);
    caption.textContent=media[i][1];
    if(moving())image.animate([{opacity:.45,transform:'scale(.95) rotate(-2deg)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
  }
  links.forEach((a,i)=>{
    const link=document.createElement('a');link.href=a.href;
    link.innerHTML='<small>0'+(i+1)+'</small><strong></strong><span aria-hidden="true">↗</span>';
    $('strong',link).textContent=a.textContent;
    link.style.setProperty('--n',i);
    if(a.hasAttribute('aria-current'))link.setAttribute('aria-current','page');
    link.onpointerenter=link.onfocus=()=>preview(i);
    link.onclick=()=>menuPanel.close();
    $('.atlas-links',menuPanel).append(link);
  });
  menuButton.onclick=()=>{
    preview(Math.max(0,links.findIndex(a=>a.hasAttribute('aria-current'))));
    menuPanel.showModal();menuButton.setAttribute('aria-expanded','true');
    schedule();
  };
  menuButton.innerHTML=$('.atlas-head button',menuPanel).innerHTML='<i></i><i></i>';
  menuButton.title='Explore ISA';
  menuPanel.onclose=()=>{menuButton.setAttribute('aria-expanded','false');schedule()};
  $('.atlas-head button',menuPanel).onclick=()=>menuPanel.close();
  menuPanel.onclick=e=>{if(e.target===menuPanel)menuPanel.close()};

  // Event dates stay selectable; each scene has its own description and original source.
  const archive=$('#events-2026 .grid,#events .grid');
  if(archive){
    const tr=(en,cn)=>document.documentElement.lang==='zh-Hant'?cn:en;
    archive.closest('section').classList.add('festival-index');
    const stories=[
      ['2026',tr('Anniversary Parade','校慶遊行'),tr('Walk with the Indian student community through NCHU’s anniversary parade.','和印度學生一起參與中興大學校慶遊行。'),'events.html#parade-album',tr('Browse 96 photos','瀏覽 96 張照片'),'<img src="photos/parade26.jpg" loading="lazy" alt="">'],
      ['2024',tr('Cultural Festival','國際文化節'),tr('Indian dancers opened the festival with classical, regional and contemporary performances.','印度舞者以古典、地方和當代舞蹈為文化節揭開序幕。'),'blog.html#india',tr('University stories','校園故事'),'<b>Rhythms<br>of India</b>'],
      ['2025–26',tr('Language Mix','語言交流'),tr('Explore festival food with Riya and everyday life in India and Taiwan with Sai Dheeraj.','跟著 Riya 探索節慶美食，和 Sai Dheeraj 一起認識印度與臺灣的日常生活。'),'blog.html#mix-2',tr('Explore the sessions','探索交流活動'),'<b>नमस्ते<br>你好!</b>']
    ];
    stories.forEach(([date,title,copy,href,cta,art])=>{
      const block=document.createElement('article');
      block.innerHTML='<div class="artwork" aria-hidden="true"><div class="isa-poster">'+art+'</div></div><div class="label">'+date+'</div><h3>'+title+'</h3><p>'+copy+'</p><a href="'+href+'">'+cta+' →</a>';
      archive.append(block);
    });
  }
  const events=$$('.grid article:has(.artwork)');
  if(events.length){
    const grid=events[0].parentElement;
    const line=document.createElement('div');
    line.className='event-dates';line.setAttribute('role','group');line.setAttribute('aria-label','Choose an event');
    grid.classList.add('timeline');
    grid.prepend(line);
    const dates=events.map((story,i)=>{
      const button=document.createElement('button');
      button.innerHTML='<small></small><strong></strong><span aria-hidden="true">↗</span>';
      $('small',button).textContent=$('.label',story).textContent;
      $('strong',button).textContent=$('h3',story).textContent;
      button.setAttribute('aria-controls',story.id='moment-'+i);
      button.onclick=()=>pick(i);
      line.append(button);return button;
    });
    function pick(i){
      events.forEach((story,j)=>{
        story.hidden=i!==j;dates[j].setAttribute('aria-pressed',i===j);
        if(i===j){
          story.classList.add('is-visible');
          if(moving())story.animate([{opacity:.2,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'});
        }
      });
    }
    line.onkeydown=e=>{
      const n=dates.indexOf(document.activeElement);
      if(n<0||!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return;
      e.preventDefault();
      const to=(n+(/Right|Down/.test(e.key)?1:-1)+dates.length)%dates.length;
      dates[to].focus();pick(to);
    };
    const loadEvent=()=>{
      const i=['#diwali','#welcome-party','#indian-night','#parade','#cultural-festival','#language-mix'].indexOf(location.hash);
      if(i===-1)return;
      pick(i);grid.scrollIntoView({block:'center',behavior:'instant'});
    };
    pick(0);loadEvent();window.addEventListener('hashchange',loadEvent);
  }
  // Full-window player keeps the same iframe, so changing layout preserves playback.
  const cinema=$('.cinema');
  if(cinema){
    const start=$('.watch-wide'),head=$('.cinema-head'),exit=$('button',head);
    start.hidden=false;
    const blocked=[];
    function focusMode(enabled){
      cinema.classList.toggle('theatre',enabled);head.hidden=!enabled;
      document.body.classList.toggle('watching',enabled);
      if(enabled){
        for(let node=cinema;node!==document.body;node=node.parentElement){
          for(const other of node.parentElement.children){
            if(other===node||other.inert)continue;
            blocked.push(other);other.inert=true;
          }
        }
        cinema.setAttribute('role','dialog');cinema.setAttribute('aria-modal','true');cinema.setAttribute('aria-label','Student voices');
        exit.focus({preventScroll:true});
      }else{
        blocked.splice(0).forEach(other=>other.inert=false);
        ['role','aria-modal','aria-label'].forEach(attr=>cinema.removeAttribute(attr));
        start.focus({preventScroll:true});
      }
    }
    start.onclick=()=>focusMode(true);exit.onclick=()=>focusMode(false);
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&cinema.classList.contains('theatre'))focusMode(false);
    });
    $$('.episode').forEach(link=>link.addEventListener('click',()=>{
      if(cinema.classList.contains('theatre'))cinema.scrollTop=0;
    }));
  }
  // Let students address the committee by role without exposing individual addresses.
  $$('.people article').forEach(card=>{
    const role=$('.label',card).textContent;
    const a=document.createElement('a');a.className='role-mail';
    a.href='mailto:nchu.indiansa@gmail.com?subject='+encodeURIComponent('For the '+role+' · NCHU ISA');
    a.textContent='Email the '+role+' ↗';
    card.append(a);
  });
  const contents=$$('.contents a');
  if(contents.length){
    const topics=contents.map(a=>$(a.hash));
    let pending=false;
    const mark=()=>{
      pending=false;
      const at=topics.reduce((best,el,i)=>el&&!el.hidden&&el.getBoundingClientRect().top<innerHeight*.38?i:best,0);
      contents.forEach((a,i)=>{if(at===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
    };
    window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(mark)}},{passive:true});mark();
  }
})();

// Silk threads follow the pointer and the scroll position in the opening scene.
(()=>{
  const canvas=document.querySelector('.silk');
  if(!canvas)return;
  const stage=canvas.parentElement,ctx=canvas.getContext('2d');
  let width,height,frame=0,visible=false,last=0,phase=0,target=.65,position=.65;
  function resize(){
    width=stage.clientWidth;height=stage.clientHeight;
    const dpr=Math.min(devicePixelRatio,1.5);
    canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    run();
  }
  function draw(now){
    frame=requestAnimationFrame(draw);
    if(now-last<32)return;
    phase+=Math.min(50,now-last)*.00065;last=now;
    position+=(target-position)*.07;
    const dark=document.documentElement.dataset.theme==='dark';
    const colors=dark?['#ff943b','#fff4cf','#49ddad']:['#e86619','#cf9739','#008666'];
    ctx.clearRect(0,0,width,height);
    const scroll=stage.getBoundingClientRect().top/height;
    const steps=width>700?70:46;
    for(let j=0;j<33;j++){
      const k=j/32,angle=phase+k*1.45+scroll;
      ctx.beginPath();
      for(let i=0;i<=steps;i++){
        const t=i/steps;
        const y=.69+.085*Math.sin(t*6.4+angle)+.12*Math.cos(t*3.3-angle*.7)
          +.18*(position-.5)*Math.sin(t*4.6)+.17*(k-.5)*Math.cos(t*7+phase);
        ctx.lineTo(t*width,y*height);
      }
      ctx.globalAlpha=(dark?.24:.26)*(.65+.35*Math.sin(phase+j*.18));
      ctx.strokeStyle=colors[Math.floor(j/11)];ctx.lineWidth=1.15;ctx.stroke();
    }
  }
  function run(){
    cancelAnimationFrame(frame);
    if(visible&&!paused&&!document.hidden&&!document.querySelector('dialog[open]'))frame=requestAnimationFrame(draw);
    else if(paused)ctx.clearRect(0,0,width,height);
  }
  stage.addEventListener('pointermove',e=>{target=(e.clientY-stage.getBoundingClientRect().top)/height});
  stage.addEventListener('pointerleave',()=>target=.65);
  document.addEventListener('motionchange',run);
  document.addEventListener('visibilitychange',run);
  const modalState=new MutationObserver(run);
  document.querySelectorAll('dialog').forEach(dialog=>modalState.observe(dialog,{attributes:true,attributeFilter:['open']}));
  if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(stage);
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize',resize);
  resize();
})();
