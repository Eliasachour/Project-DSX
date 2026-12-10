/* Menu de slots, vitesse (fast-forward), réduction de la barre. */
'use strict';
const qm=$('qmenu'); let qT=0, qLong=false;
async function openQMenu(){
  qm.innerHTML='<h4>Sauver dans…</h4>'; 
  for(let i=0;i<NSLOT;i++){ const d=await kget(`save:${romKey}:${i}`); const b=document.createElement('button'); b.textContent=i+1; if(d) b.classList.add('full'); b.title = d? 'Écraser le slot '+(i+1) : 'Slot '+(i+1)+' libre'; b.onclick=()=>{ qm.hidden=true; slotSave(i); }; qm.append(b); }
  const r=$('qsave').getBoundingClientRect(), sr=stageEl.getBoundingClientRect(); const mob=matchMedia('(max-width:860px)').matches;
  qm.hidden=false;
  if(mob){ qm.style.left=Math.max(8,Math.min(sr.width-170,r.left-sr.left-60))+'px'; qm.style.top='auto'; qm.style.bottom=(sr.bottom-r.top+10)+'px'; }
  else { qm.style.left=(r.right-sr.left+10)+'px'; qm.style.bottom='auto'; qm.style.top=Math.max(8,Math.min(sr.height-130,r.top-sr.top-40))+'px'; } }
const fm=$('fmenu'); let speed=1;
function setSpeed(n){ speed=n; try{ if(Module){ Module._set_ff_ratio(n); Module._toggle_fastforward(n>1?1:0); } }catch(e){}
  $('ff').querySelector('.ffl').textContent='x'+n; $('ff').classList.toggle('ffon', n>1); $('ff').title='Vitesse du jeu : x'+n;
  fm.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(+b.dataset.v===n))); }
$('ff').onclick = ()=>{ if(!fm.hidden){ fm.hidden=true; return; } qm.hidden=true; setSpeed(speed);
  const r=$('ff').getBoundingClientRect(), sr=stageEl.getBoundingClientRect(); const mob=matchMedia('(max-width:860px)').matches; fm.hidden=false;
  if(mob){ fm.style.left=Math.max(8,Math.min(sr.width-170,r.left-sr.left-70))+'px'; fm.style.top='auto'; fm.style.bottom=(sr.bottom-r.top+10)+'px'; }
  else { fm.style.left=(r.right-sr.left+10)+'px'; fm.style.bottom='auto'; fm.style.top=Math.max(8,r.top-sr.top+(r.height-fm.offsetHeight)/2)+'px'; } };
fm.addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return; setSpeed(+b.dataset.v); fm.hidden=true; });
$('qsave').addEventListener('pointerdown', e=>{ if($('qsave').disabled) return; qLong=false; clearTimeout(qT); qT=setTimeout(()=>{ qLong=true; openQMenu(); },520); });
for(const ev of ['pointerup','pointerleave','pointercancel']) $('qsave').addEventListener(ev, ()=>clearTimeout(qT));
$('qsave').onclick = () => { if(qLong){ qLong=false; return; } slotSave(set.lastSlot); };
$('compact').onclick = ()=>{ set.min=!set.min; saveSet(); place(); };
document.addEventListener('fullscreenchange', place);
