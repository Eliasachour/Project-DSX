/* Manette : lecture de la Gamepad API et réglage des boutons (Paramètres > Touches). */
'use strict';
const DEF_GP = {up:12,down:13,left:14,right:15,a:1,b:0,x:3,y:2,l:4,r:5,start:9,select:8};
const GP_NAMES = ['Bas','Droite','Gauche','Haut','L1','R1','L2','R2','Select','Start','L3','R3','↑','↓','←','→','Accueil'];
set.gp = Object.assign({}, DEF_GP, (set.gp && typeof set.gp==='object') ? set.gp : {});
let gpRebind=null, gpPrev={}, gpHeld={}, gpIdx=null;
const gpName = i => (i>=12&&i<=15 ? 'Croix '+GP_NAMES[i] : GP_NAMES[i]!==undefined ? (i<4?'Bouton '+GP_NAMES[i]:GP_NAMES[i]) : 'Bouton '+i);
const gpPads = () => { try{ return [...navigator.getGamepads()].filter(Boolean); }catch(e){ return []; } };
function drawGp(){
  const el=$('gpKeys'); if(!el) return; el.innerHTML='';
  const pads=gpPads(); $('gpStat').textContent = pads.length ? pads[0].id.replace(/\(.*?\)/g,'').slice(0,46).trim() : 'Aucune manette détectée : appuie sur un bouton.';
  for(const k of Object.keys(PAD).sort((a,b)=>Object.keys(LABEL).indexOf(a)-Object.keys(LABEL).indexOf(b))){
    const s=document.createElement('span'); s.textContent=LABEL[k]; const b=document.createElement('button'); b.className='btn'+(gpRebind===k?' wait':'');
    b.textContent = gpRebind===k ? 'Appuie…' : gpName(set.gp[k]); b.onclick=()=>{ gpRebind=gpRebind===k?null:k; gpPrev={}; drawGp(); }; el.append(s,b); } }
function gpSend(k,v){ if(gpHeld[k]===v) return; gpHeld[k]=v; if(booted) Module._simulate_input(0,PAD[k],v); }
function gpPoll(){
  requestAnimationFrame(gpPoll);
  const pads=gpPads(); if(!pads.length){ if(gpIdx!==null){ gpIdx=null; if(booted) for(const k in gpHeld) gpSend(k,0); drawGp(); } return; }
  if(gpIdx===null){ gpIdx=pads[0].index; drawGp(); }
  const g=pads.find(p=>p.index===gpIdx)||pads[0]; const pressed=i=>{ const b=g.buttons[i]; return !!b&&(b.pressed||b.value>.5); };
  if(gpRebind){ for(let i=0;i<g.buttons.length;i++){ const on=pressed(i); if(on&&!gpPrev[i]){ set.gp[gpRebind]=i; saveSet(); gpRebind=null; gpPrev={}; drawGp(); return; } gpPrev[i]=on; } return; }
  const ax=g.axes||[], dz=.5, sx=ax[0]||0, sy=ax[1]||0;
  for(const k in PAD){ let on=pressed(set.gp[k]);
    if(k==='left') on=on||sx<-dz; if(k==='right') on=on||sx>dz; if(k==='up') on=on||sy<-dz; if(k==='down') on=on||sy>dz;
    gpSend(k,on?1:0); } }
addEventListener('gamepadconnected', drawGp); addEventListener('gamepaddisconnected', ()=>{ gpIdx=null; drawGp(); });
$('gpReset').onclick = () => { set.gp={...DEF_GP}; saveSet(); gpRebind=null; drawGp(); };
addEventListener('keydown', e=>{ if(e.code==='Escape' && gpRebind){ gpRebind=null; drawGp(); } });
drawGp(); requestAnimationFrame(gpPoll);
