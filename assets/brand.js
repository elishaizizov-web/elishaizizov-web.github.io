// Set only after configuring the CleverReach form, DOI and hosted confirmation page.
const cleverReachAction = '';
if (cleverReachAction) {
  for (const form of document.querySelectorAll('.weekly')) {
    form.action = cleverReachAction;
    form.querySelector('fieldset').disabled = false;
    form.querySelector('[role=status]').hidden = true;
  }
}
// Local QA counters only. No identifiers, storage or outbound events.
// Confirmed subscriptions are measured by CleverReach after double opt-in.
if (['localhost','127.0.0.1','local.test'].includes(location.hostname)) {
  const counts = window.previewCounts = {guide:0, channel:0, inquiry:0};
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.hostname === 'whatsapp.com') counts.channel++;
    if (link.origin === location.origin && link.pathname.startsWith('/guides/') && link.pathname !== location.pathname) counts.guide++;
  });
  const result = document.getElementById('form-success');
  if (result) new MutationObserver(() => {
    if (!result.hidden) counts.inquiry++;
  }).observe(result,{attributes:true,attributeFilter:['hidden']});
}

(() => {
 const root = document.querySelector('.opening');
 const still = matchMedia('(prefers-reduced-motion: reduce)');
 const groups = document.querySelectorAll('.start h2,.deck,.pair,.brandmain .band:has(.deck) h1');
 let observer, frame;
 function paint(){
   frame=0;
   const y = Math.max(0, Math.min(scrollY,root.offsetHeight));
   root.querySelector('.atmos').style.transform='translateY('+y*.055+'px)';
   root.querySelector('.river').style.transform='translateY('+y*.09+'px)';
   root.querySelector('.wrap>img').style.transform='scale('+(0.955+0.045*Math.min(y/270,1))+')';
 }
 function queue(){if(!frame)frame=requestAnimationFrame(paint)}
 function setup(){
   observer?.disconnect();
   removeEventListener('scroll',queue);
   cancelAnimationFrame(frame);frame=0;
   document.querySelectorAll('.rise').forEach(el=>el.classList.remove('rise','seen'));
   if(still.matches){root?.querySelectorAll('.atmos,.river,.wrap>img').forEach(e=>e.style.removeProperty('transform'));return}
   if(root){queue();addEventListener('scroll',queue,{passive:true})}
   if (!window.IntersectionObserver) return;
   observer=new IntersectionObserver(entries=>{
     for(const e of entries) if(e.isIntersecting){
       e.target.classList.add('seen');observer.unobserve(e.target);
     }
   },{rootMargin:'0px 0px -3% 0px'});
   groups.forEach(g=>{
     const items=g.matches('.deck')?g.children:g.matches('.pair')?g.querySelectorAll('img,h1,h2,.facts,.pill'):[g];
     Array.from(items).forEach((el,i)=>{
       el.classList.add('rise');el.style.setProperty('--wait',Math.min(i,3)*95+'ms');observer.observe(el);
       el.addEventListener('focusin',()=>el.classList.add('seen'),{once:true});
     });
   });
 }
 still.addEventListener('change',setup);setup();
})();
