/* Démarrage de l'application. */
'use strict';
/* ---------- Démarrage ---------- */
applyPal(); applyVol(); applyPanel(); place(); themeUI(); drawKeys(); bg(); loadWall(); layout(); refreshSlots(); requestAnimationFrame(frame);
addEventListener('unhandledrejection', e=>{ e.preventDefault(); });
function revealApp(){ const bt=$('boot'); if(bt && !bt.classList.contains('gone')){ bt.classList.add('gone'); setTimeout(()=>{ bt.remove(); },500); } }
setTimeout(revealApp, 6000);
(async () => {
  // Rechargement auto (changement/ouverture de ROM) : on garde l'accueil caché jusqu'au démarrage du jeu, pour éviter qu'il clignote.
  let auto=false; try{ auto = sessionStorage.getItem('dsx.auto')==='1'; sessionStorage.removeItem('dsx.auto'); }catch(e){}
  if(auto) $('welcome').hidden = true;
  try { await initCore(); $('bootnote').textContent = 'Core prêt.'; }
  catch(e){ $('bootnote').textContent = 'Le core n\'a pas démarré : '+(e&&e.message||e); $('welcome').hidden=false; revealApp(); return; }
  const lid = await kget('lastId'), m = lid && await kget('libmeta:'+lid);
  if (auto && m) await playGame(lid);
  if (!booted) $('welcome').hidden = false;   // rien n'a démarré : on montre l'accueil
  revealApp();
  refreshLib();
})();
window.dsx = {romInfo, get info(){return info}, get module(){return Module}, get booted(){return booted}, bootRom, slotSave, slotLoad};
/* Après un changement de langue : redessine ce qui dépend de la langue (dates, libellés générés). */
langHooks.push(chLabels, drawGp, ()=>chRender(true), applyVol, npUI, setPauseUI, themeUI, place, drawKeys, refreshSlots, refreshLib, ()=>setSpeed(speed), ()=>{ if(!$('help').hidden) showHelp(true); });
