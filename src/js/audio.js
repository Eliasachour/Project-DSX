/* Volume et muet. */
'use strict';
function applyVol(){ const v = set.mute ? 0 : set.vol/100;
  try{ const c=Module&&Module.AL&&Module.AL.currentCtx; if(c&&c.gain) c.gain.gain.value=v; }catch(e){}
  const ic = (set.mute||set.vol===0)?'volx':set.vol<45?'vol1':'vol2'; ico('volb', ic); $('volw').classList.toggle('muted', !!set.mute||set.vol===0);
  $('vol').value=set.vol; $('volS').value=set.vol; $('volO').textContent=set.mute?'muet':set.vol+' %'; $('optMute').checked=!!set.mute; }
let voltT=0;
function volPill(){ const t=$('volt'), muted=set.mute||set.vol===0;
  t.textContent = muted ? 'Son coupé' : set.vol+' %'; t.hidden=false; t.classList.add('show');
  clearTimeout(voltT); voltT=setTimeout(()=>{ t.classList.remove('show'); voltT=setTimeout(()=>{ t.hidden=true; },180); },700); }
const onVol = e=>{ set.vol=+e.target.value; if(set.vol>0) set.mute=false; saveSet(); applyVol(); volPill(); };
$('vol').oninput=onVol; $('volS').oninput=onVol;
$('volb').onclick=()=>{ set.mute=!set.mute; if(!set.mute && set.vol===0) set.vol=50; saveSet(); applyVol(); volPill(); };
$('optMute').onchange=e=>{ set.mute=e.target.checked; saveSet(); applyVol(); };
/* Plafonne la hauteur du curseur pour laisser un espace sous la navbar quand elle est proche. */
function sizeVol(){ const w=$('volw'); if(!w) return;
  const vb=$('volb').getBoundingClientRect(), nb=$('navwrap').getBoundingClientRect();
  const h=Math.max(0, Math.min(112, Math.round(vb.top - 12 - nb.bottom - 16)));
  w.style.setProperty('--volh', h+'px'); }
