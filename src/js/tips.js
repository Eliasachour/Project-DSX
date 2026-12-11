/* Infobulle en capsule pour tous les éléments à title/data-tip. */
'use strict';
(function(){
  const tip = document.createElement('div');
  tip.className = 'tip'; tip.hidden = true; document.body.appendChild(tip);
  let showT=0, cur=null;
  function place(el){
    tip.hidden=false; tip.classList.remove('up');
    const r = el.getBoundingClientRect(); const tr = tip.getBoundingClientRect();
    let top = r.bottom + 8;
    if(top + tr.height > innerHeight - 8){ top = r.top - tr.height - 8; tip.classList.add('up'); }
    let left = r.left + r.width/2 - tr.width/2;
    left = Math.max(8, Math.min(innerWidth - tr.width - 8, left));
    tip.style.left = left+'px'; tip.style.top = top+'px';
  }
  function show(el){
    const text = (el.dataset.tip||'').trim(); if(!text){ hide(); return; }
    cur = el; tip.textContent = text; place(el);
    requestAnimationFrame(()=>{ place(el); tip.classList.add('on'); });
  }
  function hide(){ cur=null; tip.classList.remove('on'); clearTimeout(showT); setTimeout(()=>{ if(!cur) tip.hidden=true; }, 160); }
  function maybeMove(el){
    if(el.hasAttribute('title')){ const t=el.getAttribute('title'); if(t){ el.dataset.tip=t; el.removeAttribute('title'); } }
  }
  document.addEventListener('pointerover', e=>{
    const el = e.target.closest('[title],[data-tip]'); if(!el || el===cur) return;
    maybeMove(el); if(!el.dataset.tip) return;
    clearTimeout(showT); showT=setTimeout(()=>show(el), 240);
  });
  document.addEventListener('pointerout', e=>{
    const el = e.target.closest('[data-tip]'); if(!el) return;
    if(!el.contains(e.relatedTarget)){ clearTimeout(showT); if(cur===el) hide(); }
  });
  document.addEventListener('focusin', e=>{
    const el = e.target.closest('[title],[data-tip]'); if(!el) return; maybeMove(el);
    if(el.dataset.tip){ clearTimeout(showT); show(el); }
  });
  document.addEventListener('focusout', e=>{
    const el = e.target.closest('[data-tip]'); if(el && cur===el) hide();
  });
  addEventListener('scroll', hide, true);
  addEventListener('resize', hide);
  document.addEventListener('click', hide, true);
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') hide(); });
})();
