/* Licence et crédits : s'ouvre depuis le logo ou depuis Paramètres > Avancé. */
'use strict';
let licLoaded = false;
async function openAbout(){
  const m=$('about'); m.hidden=false; $('aboutX').focus();
  if(!licLoaded){ try{ const r=await fetch('licenses/GPL-2.0.txt'); if(!r.ok) throw 0; $('licText').textContent=await r.text(); licLoaded=true; }
    catch(e){ $('licText').textContent='Licence indisponible hors ligne.'; } }
}
function closeAbout(){ $('about').hidden=true; }
$('logo').onclick = openAbout; $('aboutBtn').onclick = openAbout; $('aboutX').onclick = closeAbout;
$('about').addEventListener('pointerdown', e=>{ if(e.target===$('about')) closeAbout(); });
document.addEventListener('keydown', e=>{ if(e.code==='Escape' && !$('about').hidden){ e.preventDefault(); e.stopPropagation(); closeAbout(); } }, true);
