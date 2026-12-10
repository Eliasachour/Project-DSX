/* Core WebAssembly : démarrage, arrêt, reprise, ouverture de ROM. */
'use strict';
/* ---------- Core ---------- */
const glc = $('gl'); let Module=null, FS=null, running=false, paused=false, booted=false, info=null, romKey='', coreReady=false, romBytes=null;
let gl; try { gl = glc.getContext('webgl2',{preserveDrawingBuffer:true,alpha:false,antialias:false}); } catch(e){}
async function initCore(){
  if (!gl) throw new Error('WebGL2 indisponible dans ce navigateur.');
  Module = await EJS_Runtime({ canvas: glc, parent: $('ejs'), noInitialRun:true, locateFile:(p)=>'core/'+p, print:()=>{}, printErr:()=>{} });
  FS = Module.FS; coreReady = true;
}
const heap = () => Module.HEAPU8 || new Uint8Array((Module.wasmMemory||Module.asm&&Module.asm.memory).buffer);
const romId = (inf,u8) => (inf.header+inf.code+u8.length).replace(/\W/g,'_');
let curId='', pend=0, coreUsed=false;
function bootRom(u8, name){
  if (booted) return false;
  romBytes = u8; info = romInfo(u8); romKey = romId(info,u8); curId = romKey;
  FS.mkdirTree('/home/web_user/retroarch/userdata');
  FS.writeFile('/home/web_user/retroarch/userdata/retroarch.cfg','video_font_enable = false\nmenu_enable_widgets = false\nnotification_show_fast_forward = false\nvideo_message_pos_x = 3.0\nvideo_message_pos_y = 3.0\nvideo_font_size = 1\nnotification_show_refresh_rate = false\nnotification_show_when_menu_is_alive = false\naudio_enable = true\n');
  FS.writeFile('/rom.nds', u8);
  Module.callMain(['-c','/home/web_user/retroarch/userdata/retroarch.cfg','/rom.nds']);
  booted = running = coreUsed = true; paused = false; for(const t of [0,400,1500,4000]) setTimeout(()=>applyVol(),t);
  $('welcome').hidden = true;
  applyPad(); if(typeof layout==='function') layout();
  for (const id of ['pause','ff','reset','qsave']) $(id).disabled = false;
  setPauseUI();
  playMs = 0; lastTick = performance.now(); if(info.icon) $('npIcon').getContext('2d').putImageData(info.icon,0,0); npUI();
  coverUI();
  refreshSlots(); refreshLib(); layout(); $('stop').disabled=false;
  return true;
}
/* Carte du panneau Jeu : titre, code, taille et icône du jeu en cours (aussi après un arrêt puis une reprise). */
function coverUI(){ if(!info) return; $('gname').textContent = info.title; $('gmeta').textContent = `${info.code||'—'} · ${(romBytes.length/1048576).toFixed(1)} Mo`;
  for(const id of ['icon','npIcon']){ const c=$(id).getContext('2d'); c.clearRect(0,0,32,32); if(info.icon) c.putImageData(info.icon,0,0); } }
function iconURL(inf){ if(!inf.icon) return ''; const c=document.createElement('canvas'); c.width=c.height=32; c.getContext('2d').putImageData(inf.icon,0,0); return c.toDataURL('image/png'); }
async function libAdd(u8,name){
  const inf=romInfo(u8), id=romId(inf,u8); const old = await kget('libmeta:'+id);
  if(!old) await kset('rom:'+id, u8);
  await kset('libmeta:'+id, {id, name, title:inf.title, code:inf.code, size:u8.length, icon:iconURL(inf), at:Date.now(), played: old?old.played:0});
  await kset('lastId', id); return id;
}
function resumeSame(){
  try{ Module._system_restart(); Module._toggleMainLoop(1); }catch(e){}
  booted = running = true; paused = false; autoPaused = false;
  $('welcome').hidden = true; for (const id of ['pause','ff','reset','qsave','stop']) $(id).disabled = false;
  playMs = 0; lastTick = performance.now(); coverUI(); setPauseUI(); npUI(); applyPad(); layout(); wake(); }
function softStop(){
  try{ Module._toggleMainLoop(0); }catch(e){}
  booted = running = false; paused = false; autoPaused = false; playMs = 0; setSpeed(1);
  for(const x of [xT,xB]) x.clearRect(0,0,x.canvas.width,x.canvas.height);
  for(const id of ['npIcon','icon']) $(id).getContext('2d').clearRect(0,0,32,32);
  $('gmeta').textContent='Charge une ROM pour commencer';
  for (const id of ['pause','ff','reset','qsave','stop']) $(id).disabled = true;
  $('stop').classList.remove('arm'); ico('stop','stop','Arrêter');
  $('welcome').hidden = false; $('pbadge').hidden = true;
  setPauseUI(); npUI(); applyPad(); layout(); refreshLib(); wake(); }
async function playGame(id){
  if(coreUsed && !booted){ if(id===curId){ resumeSame(); return; } await kset('lastId', id); try{ sessionStorage.setItem('dsx.auto','1'); }catch(e){} allowUnload=true; location.reload(); return; }
  if(booted){ if(id===curId) return; await kset('lastId', id); try{ sessionStorage.setItem('dsx.auto','1'); }catch(e){} allowUnload=true; location.reload(); return; }
  const data = await kget('rom:'+id); if(!data){ toast('ROM introuvable dans la bibliothèque.'); return; }
  const m = await kget('libmeta:'+id); if(m){ m.at=Date.now(); kset('libmeta:'+id,m); } await kset('lastId', id); bootRom(data, m&&m.name||'rom.nds');
}
async function openRom(file){
  try {
    const u8 = new Uint8Array(await file.arrayBuffer());
    if (u8.length < 0x200) throw new Error('Fichier trop petit pour une ROM DS.');
    const id = await libAdd(u8, file.name);
    await playGame(id); refreshLib();
  } catch(e){ toast(e.message||String(e)); }
}
