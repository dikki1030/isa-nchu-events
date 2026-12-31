document.documentElement.classList.add('js');
const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
nav.addEventListener('click',()=>toggle(false));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}
});
const photo=document.querySelector('#scene');
if(photo){
  const scenes=[['nchu-lake','NCHU Lake'],['nchu-library','NCHU Library'],['nchu','NCHU Campus']];
  let index=0;
  document.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>{
    index=(index+Number(button.dataset.step)+scenes.length)%scenes.length;
    const [file,title]=scenes[index];
    photo.src='wallpapers/'+file+'.jpg';
    photo.alt=title;
    document.querySelector('#caption').textContent='0'+(index+1)+' / 03  ·  '+title;
  }));
}