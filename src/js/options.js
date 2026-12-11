/* Options et masquage automatique de la barre. */
'use strict';
/* options */
$('optPause').checked = !!set.autoPause; $('optHide').checked = !!set.autoHide; applyPad();
$('optPause').onchange = e=>{ set.autoPause=e.target.checked; saveSet(); applyPanel(); };
$('optHide').onchange = e=>{ set.autoHide=e.target.checked; saveSet(); wake(); };
$('optPad').onchange = e=>{ set.pad=e.target.checked; saveSet(); applyPad(); layout(); };
/* Mode performance : supprime les flous */
function applyPerf(){ document.body.classList.toggle('perf', !!set.perf); }
function applyFpsUI(){ const b=$('fpsBadge'); if(!b) return; b.classList.toggle('on', !!set.fps); }
$('optPerf').checked=!!set.perf; $('optPerf').onchange=e=>{ set.perf=e.target.checked; saveSet(); applyPerf(); };
$('optFps').checked=!!set.fps; $('optFps').onchange=e=>{ set.fps=e.target.checked; saveSet(); applyFpsUI(); };
applyPerf(); applyFpsUI();
/* barre masquée en jouant */
let idleT=0;
function wake(){ wrap.classList.remove('idle'); clearTimeout(idleT); if(set.autoHide && booted && !paused && panelEl.hidden && !set.min && qm.hidden && fm.hidden) idleT=setTimeout(()=>{ if(set.autoHide && booted && !paused && panelEl.hidden && qm.hidden) wrap.classList.add('idle'); },3500); }
let lx=0,ly=0; stageEl.addEventListener('pointermove', e=>{ if(Math.abs(e.clientX-lx)+Math.abs(e.clientY-ly)>3){ lx=e.clientX; ly=e.clientY; wake(); } });
stageEl.addEventListener('pointerdown', wake); setInterval(()=>{ if(!wrap.classList.contains('idle')&&!idleT) wake(); },4000);
