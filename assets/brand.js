// Local QA counters only. No identifiers, storage or outbound events.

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
 const groups = document.querySelectorAll('.start h2,.deck,.pair,.brandmain .band:has(.deck) h1,.letter,.continuum .sea:not(.portraitBand) .wrap,.continuum+.band .wrap,.clip-pair figure,.brief,.pair>.portrait-frame');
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
   },{rootMargin:'0px 0px 4% 0px'});
   groups.forEach(g=>{
     const items=g.matches('.deck')?g.children:g.matches('.pair')?g.querySelectorAll('h1,h2,.facts,.pill'):[g];
     Array.from(items).forEach((el,i)=>{
       el.classList.add('rise');el.style.setProperty('--wait',Math.min(i,3)*65+'ms');observer.observe(el);
       el.addEventListener('focusin',()=>el.classList.add('seen'),{once:true});
     });
   });
 }
 still.addEventListener('change',setup);setup();
})();

const ticker=document.querySelector('.topics');
if (ticker) {
  const button=ticker.querySelector('button');
  button.hidden=false;
  button.addEventListener('click',()=>{
    const paused=ticker.classList.toggle('paused');
    button.setAttribute('aria-label',paused?'Laufband fortsetzen':'Laufband anhalten');
  });
}

// Draw a single trail across the Main and bring the guide illustrations to life.
(()=>{
 const svgNS='http://www.w3.org/2000/svg';
 const river=document.querySelector('.river');
 if(river){
   const lights=Array.from({length:35},(_,i)=>'<circle cx="'+(22+i*30)+'" cy="428" r="1.8" style="animation-delay:'+(0.68+i*.061)+'s"/>').join('');
   river.innerHTML='<svg class="main-trace" viewBox="0 0 1050 550" aria-hidden="true" fill="#ffdf93"><path pathLength="1" stroke="#ffda8b" stroke-width="2.3" fill="none" d="M0 432H1050"/>'+lights+'<path pathLength="1" stroke="#ffe0a2" stroke-width="1.7" fill="none" d="M691 429l174-61 174 61"/></svg>';
 }
 if(!window.IntersectionObserver)return;
 const watch=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(entry.isIntersecting)entry.target.classList.add('in-view');
     else if(entry.intersectionRatio===0)entry.target.classList.remove('in-view');
   }
 },{rootMargin:'0px 0px -15% 0px',threshold:[0,.55]});
 for(const art of document.querySelectorAll('.tile .art')){
   const svg=art.querySelector('svg');
   if(!svg)continue;
   const paths=[...svg.children];
   const group=(a,b,name)=>{
     const g=document.createElementNS(svgNS,'g');
     g.setAttribute('class',name);
     svg.insertBefore(g,paths[a]);
     g.append(...paths.slice(a,b));
   };
   if(art.closest('a').pathname.endsWith('/koscher-einkaufen')&&paths.length===8){
     group(0,1,'pack');group(1,3,'loaf');group(3,5,'fruit');
   }else if(art.closest('a').pathname.endsWith('/berachot')&&paths.length===6){
     paths[1].classList.add('wine');
     svg.insertAdjacentHTML('beforeend','<g class="steam" stroke="#ffe6ad" stroke-width="1.7"><path d="M21 25c-9-9 7-10 0-19"/><path d="M34 22c-9-9 7-10 0-19"/><path d="M47 24c-9-9 7-10 0-19"/></g>');
   }else if(art.closest('a').pathname.endsWith('/obst-und-gemuese')&&paths.length===6){
     paths[1].classList.add('leaf');paths[3].classList.add('greens');
     svg.insertAdjacentHTML('beforeend','<g class="water" fill="#b9edef" stroke="none">'+[15,42,90].map(x=>'<path transform="translate('+x+' 0)" d="M0 0Q-8 12 0 12Q8 12 0 0"/>').join('')+'</g>');
   }else continue;
   watch.observe(art);
 }
})();
if(window.IntersectionObserver){
 const revealMotifs=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(entry.isIntersecting){
       entry.target.classList.add('playing');
       revealMotifs.unobserve(entry.target);
     }
   }
 },{rootMargin:'0px 0px -24% 0px',threshold:.7});
 document.querySelectorAll('.motif').forEach(el=>revealMotifs.observe(el));
}
