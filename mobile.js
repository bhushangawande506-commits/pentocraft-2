// Phone behaviour. Load this before the other scripts.
{
const root=document.documentElement,phone=matchMedia('(max-width:820px)'),menu=document.querySelector('header details');
// hiding the phone's address bar fires "resize"; ignore it, or the scroll animation jumps
let w=innerWidth;
addEventListener('resize',e=>{if(e.isTrusted&&phone.matches&&innerWidth===w)e.stopImmediatePropagation();w=innerWidth});
let film=null,last=scrollY,queued=false;
const run=()=>{
  queued=false;
  const y=Math.max(0,scrollY);
  root.classList.toggle('scrolled',y>(film?film.offsetHeight-80:60));
  root.classList.toggle('in-hero',!!film&&y<film.offsetHeight-innerHeight*.35);
  if(Math.abs(y-last)>6){
    root.classList.toggle('head-up',y>last&&y>160);
    if(menu&&menu.open&&Math.abs(y-last)>24)menu.open=false;
    last=y;
  }
};
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(run)}},{passive:true});
const ready=()=>{film=document.getElementById('film');run()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
if(menu){
  document.addEventListener('click',e=>{if(menu.open&&(!menu.contains(e.target)||e.target.closest('a')))menu.open=false});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
}
}
