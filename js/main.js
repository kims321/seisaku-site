document.querySelectorAll('.toggle').forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open',!open)}));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{const b=document.querySelector('.toggle');if(b){b.setAttribute('aria-expanded','false');document.querySelector('#nav').classList.remove('open')}}));document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('[data-category]').forEach(c=>c.hidden=b.dataset.filter!=='すべて'&&c.dataset.category!==b.dataset.filter);resizeThumbnails()}));document.querySelectorAll('form.demo-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.form-result').textContent='試作のため送信されません'}));
const dialog=document.querySelector('.preview-dialog');
if(dialog){
  const frame=dialog.querySelector('iframe');
  const area=dialog.querySelector('.preview-area');
  let activeCard=null;
  function closePreview(){dialog.close()}
  document.querySelectorAll('.card-preview').forEach(button=>button.addEventListener('click',()=>{
    activeCard=button.closest('[data-url]');
    frame.src=activeCard.dataset.url;
    frame.title=activeCard.dataset.name;
    area.classList.remove('mobile');
    dialog.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.width==='pc')));
    dialog.showModal();
    document.body.classList.add('preview-open');
  }));
  dialog.querySelectorAll('[data-width]').forEach(button=>button.addEventListener('click',()=>{
    area.classList.toggle('mobile',button.dataset.width==='mobile');
    dialog.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }));
  dialog.querySelector('.preview-close').addEventListener('click',closePreview);
  dialog.addEventListener('close',()=>{frame.removeAttribute('src');document.body.classList.remove('preview-open')});
  dialog.querySelector('.consult').addEventListener('click',()=>{
    location.href='contact.html?'+new URLSearchParams({topic:'web',design:activeCard.dataset.name}).toString();
  });
}
function resizeThumbnails(){document.querySelectorAll('.screen').forEach(screen=>{const base=screen.classList.contains('phone-screen')?390:1280;screen.style.setProperty('--thumb-scale',screen.clientWidth/base)})}
window.addEventListener('resize',resizeThumbnails);
resizeThumbnails();
document.querySelectorAll('.screen iframe').forEach(frame=>{
  frame.addEventListener('error',()=>frame.classList.add('failed'));
  if(frame.src.startsWith('https://')){
    const timer=setTimeout(()=>frame.classList.add('failed'),10000);
    frame.addEventListener('load',()=>{clearTimeout(timer);frame.classList.remove('failed')});
  }
});
const header=document.querySelector('header');
if(document.body.classList.contains('home')){
  const updateHeader=()=>header.classList.toggle('scrolled',window.scrollY>32);
  window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
  const toggle=header.querySelector('.toggle');
  toggle.addEventListener('click',()=>header.classList.toggle('menu-open',toggle.getAttribute('aria-expanded')==='true'));
  header.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>header.classList.remove('menu-open')));
  const video=document.querySelector('.hero video');
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateMotion(){if(motion.matches)video.pause();else video.play().catch(()=>{});}
  updateMotion();motion.addEventListener('change',updateMotion);
}

const contactForm=document.querySelector('form.demo-form');
if(contactForm){
  const params=new URLSearchParams(location.search);
  const topic=contactForm.elements.topic;
  if([...topic.options].some(option=>option.value===params.get('topic'))) topic.value=params.get('topic');
  if(params.has('design')) contactForm.elements.design.value=params.get('design');
}
