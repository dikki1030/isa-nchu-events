// Apply the saved palette before the stylesheet paints.
(() => {
  const key='isa-palette';
  const media=matchMedia('(prefers-color-scheme: dark)');
  const html=document.documentElement;
  let saved;
  try{saved=localStorage.getItem(key)}catch{}
  const preference=()=>saved==='dark'||saved==='light'?saved:media.matches?'dark':'light';
  function apply(){
    const palette=preference(),dark=palette==='dark';
    html.dataset.theme=palette;
    document.querySelector('meta[name="theme-color"]').content=dark?'#10192c':'#fff8ea';
    const toggle=document.querySelector('.palette');
    if(toggle){
      toggle.setAttribute('aria-checked',String(dark));
      toggle.title=dark?'Switch to light theme':'Switch to dark theme';
    }
  }
  apply();
  media.addEventListener('change',apply);
  addEventListener('storage',e=>{if(e.key===key||e.key===null){saved=e.newValue;apply()}});
  addEventListener('pageshow',()=>{try{saved=localStorage.getItem(key)}catch{}apply()});
  document.addEventListener('DOMContentLoaded',()=>{
    const button=document.querySelector('.palette');
    apply();
    button.onclick=()=>{
      saved=preference()==='dark'?'light':'dark';
      try{localStorage.setItem(key,saved)}catch{}
      if(!document.startViewTransition||!html.classList.contains('play')||
          matchMedia('(prefers-reduced-motion: reduce)').matches){apply();return}
      const r=button.getBoundingClientRect();
      html.style.setProperty('--origin',(r.left+r.width/2)+'px '+(r.top+r.height/2)+'px');
      html.classList.add('switching');
      const transition=document.startViewTransition(apply);
      transition.finished.finally(()=>html.classList.remove('switching'));
    };
  });
})();