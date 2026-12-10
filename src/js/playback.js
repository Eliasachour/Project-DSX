/* Carte « En cours », chrono, pause, reset, arrêt, plein écran. */
'use strict';
const ico = (id,name,label)=>{ const b=$(id); b.querySelector('use').setAttribute('href','#i-'+name); const sp=b.querySelector('span'); if(label&&sp) sp.textContent=label; };
let playMs=0, lastTick=performance.now();
const fmt = ms => { const s=Math.floor(ms/1000), h=Math.floor(s/3600), m=Math.floor(s%3600/60), r=s%60, p=n=>String(n).padStart(2,'0'); return h? `${h}:${p(m)}:${p(r)}` : `${p(m)}:${p(r)}`; };
let lastSaveAt=0;
const ago = (t)=>{ const m=Math.floor((Date.now()-t)/60000); return m<1?'sauvé à l\'instant': m<60?`sauvé il y a ${m} min`:`sauvé il y a ${Math.floor(m/60)} h`; };
function npUI(){ const st = !booted?'idle':paused?'paused':'playing'; $('np').dataset.state=st;
  $('npLabel').textContent = {idle:'En attente',paused:'En pause',playing:'En cours'}[st] + (booted&&lastSaveAt?' · '+ago(lastSaveAt):'');
  $('npTitle').textContent = booted? info.title : 'Aucune ROM chargée'; $('npTime').textContent = fmt(playMs);
  const mini = booted && !!set.npMini; $('np').classList.toggle('mini', mini); $('npx').hidden = !booted; { const cv=$('cover'); if(cv){ cv.classList.toggle('live', booted); $('gstate').textContent={idle:'En attente',paused:'En pause',playing:'En cours'}[st]; $('gtime').textContent=fmt(playMs); if(!booted){ $('gname').textContent='Aucune ROM chargée'; } } } $('np').title = mini ? 'Agrandir la carte' : 'Jeux et états sauvegardés'; }
$('np').onclick = () => { if(booted && set.npMini){ set.npMini=false; saveSet(); npUI(); return; } togglePanel('lib'); };
$('npx').onclick = e => { e.stopPropagation(); set.npMini=true; saveSet(); npUI(); };
$('np').addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); $('np').click(); } });
setInterval(()=>{ const t=performance.now(), d=t-lastTick; lastTick=t; if(booted&&!paused&&!document.hidden){ playMs+=Math.min(d,2000); pend+=Math.min(d,2000); } npUI(); },1000);
function setPauseUI(){ npUI(); $('pbadge').hidden = !(booted&&paused); $('pbadge').textContent = autoPaused?'En pause · panneau ouvert':'En pause'; ico('pause', paused?'play':'pause', paused?'Reprise':'Pause'); $('pause').title = paused?'Reprendre':'Pause'; }
let autoPaused=false;
function setPaused(p){ if(!booted||paused===p) return; paused=p; Module._toggleMainLoop(p?0:1); setPauseUI(); }
$('pause').onclick = () => { autoPaused=false; setPaused(!paused); };
$('reset').onclick = () => { if(booted){ playMs=0; npUI(); Module._system_restart(); if(paused) $('pause').click(); } };
let stopT=0;
$('stop').onclick = () => { if(!booted) return;
  if(!stopT){ stopT=setTimeout(()=>{ stopT=0; $('stop').classList.remove('arm'); ico('stop','stop','Arrêter'); },3000); $('stop').classList.add('arm'); ico('stop','stop','Sûr ?'); toast('Appuie encore sur Arrêter pour fermer le jeu.'); return; }
  clearTimeout(stopT); stopT=0; flushPlayed().finally(softStop); };
$('full').onclick = () => { const s=$('stage'); (document.fullscreenElement? document.exitFullscreen() : (s.requestFullscreen? s.requestFullscreen() : Promise.reject())).catch(()=>toast('Plein écran indisponible ici.')); };
