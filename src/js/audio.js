/* Volume et muet. */
'use strict';
function applyVol(){ const v = set.mute ? 0 : set.vol/100;
  try{ const c=Module&&Module.AL&&Module.AL.currentCtx; if(c&&c.gain) c.gain.gain.value=v; }catch(e){}
  const ic = (set.mute||set.vol===0)?'volx':set.vol<45?'vol1':'vol2'; ico('volb', ic); $('volw').classList.toggle('muted', !!set.mute||set.vol===0);
  $('vol').value=set.vol; $('volS').value=set.vol; $('volO').textContent=set.mute?'muet':set.vol+' %'; $('optMute').checked=!!set.mute; }
let voltT=0;
function showVolT(){ const t=$('volt'), r=$('vol'), muted=set.mute||set.vol===0;
  t.textContent = muted ? 'Son coupé' : set.vol+' %';
  const open=$('volw').matches(':hover')||$('volw').matches(':focus-within');
  t.style.left = (muted||!open ? 26 : r.offsetLeft+8+(r.offsetWidth-16)*set.vol/100)+'px';
  t.classList.add('show'); clearTimeout(voltT); voltT=setTimeout(()=>t.classList.remove("show"),450); }
const onVol = e=>{ set.vol=+e.target.value; if(set.vol>0) set.mute=false; saveSet(); applyVol(); if(e.target.id==='vol') showVolT(); };
$('vol').oninput=onVol; $('volS').oninput=onVol;
$('volb').onclick=()=>{ set.mute=!set.mute; if(!set.mute && set.vol===0) set.vol=50; saveSet(); applyVol(); showVolT(); };
$('optMute').onchange=e=>{ set.mute=e.target.checked; saveSet(); applyVol(); };
