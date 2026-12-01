/* معرفتي Motion Kit — navigation, FLIP, reveal and undo toast */
(()=>{'use strict';
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const $=(s,r=document)=>r.querySelector(s);
 const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 function toast(message,undo){
   const old=$('.mf-toast'); if(old)old.remove();
   const el=document.createElement('div');el.className='mf-toast';el.setAttribute('role','status');
   const msg=document.createElement('span');msg.textContent=message;el.append(msg);
   if(undo){const b=document.createElement('button');b.type='button';b.textContent='تراجع';b.addEventListener('click',()=>{undo();el.remove()},{once:true});el.append(b)}
   const close=document.createElement('button');close.type='button';close.className='mf-close';close.textContent='×';close.setAttribute('aria-label','إغلاق');close.onclick=()=>el.remove();el.append(close);
   document.body.append(el);requestAnimationFrame(()=>el.classList.add('mf-show'));
   window.setTimeout(()=>{el.classList.remove('mf-show');window.setTimeout(()=>el.remove(),300)},4200);
 }
 // Restore last page with a genuine undo action after an internal navigation.
 try{const previous=sessionStorage.getItem('mf:previous-page');if(previous){sessionStorage.removeItem('mf:previous-page');toast('تم الانتقال إلى الصفحة',()=>location.href=previous)}}catch(e){}
 // Page transitions for same-site links; preserve normal behavior for downloads, new tabs and hashes.
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   if(a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
   let u;try{u=new URL(a.href,location.href)}catch(_){return}
   if(u.origin!==location.origin||u.pathname===location.pathname&&u.search===location.search&&u.hash)return;
   e.preventDefault();try{sessionStorage.setItem('mf:previous-page',location.href)}catch(_){ }
   if(reduce){location.href=u.href;return}
   document.body.classList.add('mf-leaving');window.setTimeout(()=>location.href=u.href,170);
 },true);
 // Reveal meaningful content as it enters the viewport.
 const revealTargets='main section,main article,.project-card,.lesson,.card,.note,.q,.res,.fig,.vid';
 const reveal= $$(revealTargets).filter(el=>!el.closest('.mf-toast'));
 reveal.forEach(el=>el.classList.add('mf-reveal'));
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('mf-visible');io.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add('mf-visible'));
 // FLIP animation: animate position changes in card/list layouts after user-driven DOM updates.
 const layouts=$$('.cards,.grid,.lessons,.mt,.figs,.tri');
 layouts.forEach(host=>{
   host.classList.add('motion-layout');let before=new Map();
   const capture=()=>new Map(Array.from(host.children).map(el=>[el,{x:el.getBoundingClientRect().left,y:el.getBoundingClientRect().top}]));
   before=capture();
   const observer=new MutationObserver(()=>{
     const old=before;requestAnimationFrame(()=>{const now=capture();now.forEach((p,el)=>{const was=old.get(el);if(!was){el.classList.add('mf-enter');setTimeout(()=>el.classList.remove('mf-enter'),500);return}
       const dx=was.x-p.x,dy=was.y-p.y;if((dx||dy)&&!reduce){el.style.transition='none';el.style.transform=`translate(${dx}px,${dy}px)`;requestAnimationFrame(()=>{el.style.transition='';el.style.transform=''})}
     });before=now})
   });observer.observe(host,{childList:true,subtree:false});
 });
 // Sliding pill for existing tab bars/navs, without imposing a new navigation structure.
 const navHosts=$$('nav,[role="tablist"],.tabs,.tabbar,.nav-tabs,.top,.topbar');
 navHosts.forEach(host=>{
   const items=$$('a,button,[role="tab"]',host).filter(el=>!el.disabled&&el.offsetParent!==null);
   if(items.length<2)return;host.classList.add('mf-pill-host');
   const pill=document.createElement('span');pill.className='mf-nav-pill';pill.setAttribute('aria-hidden','true');host.prepend(pill);
   const active=()=>items.find(el=>el.getAttribute('aria-selected')==='true'||el.classList.contains('active')||el.classList.contains('on')||el.classList.contains('current'))||items.find(el=>{try{return new URL(el.href,location.href).pathname===location.pathname}catch(_){return false}})||items[0];
   const move=el=>{if(!el)return;const a=host.getBoundingClientRect(),b=el.getBoundingClientRect();pill.style.width=b.width+'px';pill.style.transform=`translate(${b.left-a.left}px,${b.top-a.top}px)`;pill.style.height=b.height+'px';pill.style.opacity='1';items.forEach(x=>x.classList.toggle('mf-active',x===el))};
   move(active());items.forEach(el=>el.addEventListener('click',()=>{move(el);if(el.matches('[role="tab"]')){items.forEach(x=>x.setAttribute('aria-selected',String(x===el)))}}));
   window.addEventListener('resize',()=>move(active()),{passive:true});
 });
 // Public helper for existing scripts to provide reversible feedback where needed.
 window.marifatiToast=(message,undo)=>toast(message,typeof undo==='function'?undo:null);
})();
