/* Clavier, écran tactile, manette tactile. */
'use strict';
/* ---------- Entrées ---------- */
const byCode = () => Object.fromEntries(Object.entries(keys).map(([k,c])=>[c,k]));
const sendKey = (e, v) => { if(!booted||e.repeat&&v) return; const k = byCode()[e.code]; if(!k||e.target.tagName==='INPUT') return; Module._simulate_input(0,PAD[k],v); e.preventDefault(); };
addEventListener('keydown', e=>{
  if (rebinding){ e.preventDefault(); if(e.code!=='Escape'){ for(const k in keys) if(keys[k]===e.code) keys[k]=keys[rebinding]; keys[rebinding]=e.code; saveSet(); } rebinding=null; drawKeys(); return; }
  if (!e.ctrlKey && !e.metaKey && !e.altKey && !(byCode()[e.code]) && e.target.tagName!=='INPUT'){
    if (e.code==='KeyM'){ e.preventDefault(); $('volb').click(); return; }
    if (e.code==='KeyP'){ e.preventDefault(); $('pause').click(); return; }
    if (e.code==='KeyH'){ e.preventDefault(); $('compact').click(); return; }
    if (e.code==='KeyF'){ e.preventDefault(); $('full').click(); return; }
    if (!e.repeat){
      if (e.code==='KeyT' && !e.shiftKey){ e.preventDefault(); if($('chrono').hidden) chOpen(true); chGo(); return; }
      if (e.code==='KeyL'){ e.preventDefault(); chLap(); return; }
      if (e.code==='KeyR' && e.shiftKey){ e.preventDefault(); chReset(false); return; }
      if (e.code==='KeyI'){ e.preventDefault(); shot(); return; }
    }
    if (e.key==='?'){ e.preventDefault(); showHelp($('help').hidden); return; }
  }
  if (e.code==='Escape' && !$('help').hidden){ showHelp(false); return; }
  if (e.code==='F5'){ e.preventDefault(); if(booted) slotSave(set.lastSlot); return; }
  if (e.code==='F8'){ e.preventDefault(); if(booted) slotLoad(set.lastSlot); return; }
  sendKey(e,1);
});
addEventListener('keyup', e=>sendKey(e,0));
addEventListener('blur', ()=>{ if(booted) for(const k in PAD) Module._simulate_input(0,PAD[k],0); });
let touching=false;
const mouse = (t, ev) => { const r=glc.getBoundingClientRect(), b=$('cBot').getBoundingClientRect();
  const nx=Math.min(1,Math.max(0,(ev.clientX-b.left)/b.width)), ny=Math.min(1,Math.max(0,(ev.clientY-b.top)/b.height));
  glc.dispatchEvent(new MouseEvent(t,{clientX:r.left+nx*r.width,clientY:r.top+r.height/2+ny*r.height/2,bubbles:true,buttons:t==='mouseup'?0:1,view:window})); };
const bot = $('scrBot');
bot.addEventListener('pointerdown', e=>{ if(!booted) return; touching=true; bot.setPointerCapture(e.pointerId); mouse('mousemove',e); mouse('mousedown',e); e.preventDefault(); });
bot.addEventListener('pointermove', e=>{ if(touching) mouse('mousemove',e); });
const up = e=>{ if(touching){ touching=false; mouse('mouseup',e); } };
bot.addEventListener('pointerup', up); bot.addEventListener('pointercancel', up);

/* ---------- Touches tactiles ---------- */
(function(){
  const pad=$('pad'); const mk=(label,key,x,y,cls,icon)=>{ const b=document.createElement('button'); b.className='pb '+(cls||''); b.style.cssText=Object.entries({left:x[0],right:x[1],top:y[0],bottom:y[1]}).filter(e=>e[1]!=null).map(e=>e[0]+':'+e[1]).join(';'); b.setAttribute('aria-label',label);
    b.innerHTML = icon || label; const down=(e)=>{ e.preventDefault(); try{ b.setPointerCapture(e.pointerId); }catch(_){} if(!booted) return; Module._simulate_input(0,PAD[key],1); b.classList.add('on'); try{ navigator.vibrate&&navigator.vibrate(8); }catch(_){} };
    const up=()=>{ if(booted) Module._simulate_input(0,PAD[key],0); b.classList.remove('on'); };
    b.addEventListener('pointerdown',down); b.addEventListener('pointerup',up); b.addEventListener('pointercancel',up); b.addEventListener('lostpointercapture',up); b.addEventListener('contextmenu',e=>e.preventDefault()); pad.append(b); };
  const arrow=(d)=>`<svg class="i" style="transform:rotate(${d}deg)"><use href="#i-chev-u"/></svg>`;
  mk('Haut','up',['58px',null],['16px',null],'',arrow(0)); mk('Bas','down',['58px',null],[null,'6px'],'',arrow(180));
  mk('Gauche','left',['6px',null],['62px',null],'',arrow(-90)); mk('Droite','right',['110px',null],['62px',null],'',arrow(90));
  mk('X','x',[null,'58px'],['16px',null]); mk('B','b',[null,'58px'],[null,'6px']); mk('Y','y',[null,'110px'],['62px',null]); mk('A','a',[null,'6px'],['62px',null]);
  mk('L','l',['6px',null],['0px',null],'pill'); mk('R','r',[null,'6px'],['0px',null],'pill');
  mk('Select','select',['calc(50% - 64px)',null],['4px',null],'pill'); mk('Start','start',['calc(50% + 6px)',null],['4px',null],'pill');
})();
function applyPad(){ const want = !!set.pad, on = want && booted; $('pad').hidden = !on; stageEl.classList.toggle('padon', on); stageEl.style.setProperty('--padh', '176px'); $('padt').setAttribute('aria-pressed', String(want)); if($('optPad')) $('optPad').checked = want; }
$('padt').onclick = ()=>{ set.pad=!set.pad; saveSet(); applyPad(); layout(); };
