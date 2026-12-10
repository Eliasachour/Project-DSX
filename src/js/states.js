/* États de jeu : slots, sauvegarde, chargement. */
'use strict';
/* ---------- États ---------- */
const NSLOT=6;
async function refreshSlots(){ const el=$('slots'); el.innerHTML=''; let newest=0;
  for(let i=0;i<NSLOT;i++){
    const d = booted ? await kget(`save:${romKey}:${i}`) : null; if(d&&d.at>newest) newest=d.at;
    const s=document.createElement('div'); s.className='slot'+(d?' full':'');
    s.innerHTML = `<div class="th">${d?'':'Vide'}</div><div class="meta"><b>Slot ${i+1}</b><span>${d? new Date(d.at).toLocaleString(LOC(),{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : '—'}</span></div><div class="acts"><button class="btn sm" data-a="s">Sauver</button><button class="btn sm" data-a="l" ${d?'':'disabled'}>Charger</button></div>`;
    if(d&&d.thumb) s.querySelector('.th').style.backgroundImage=`url(${d.thumb})`;
    if(d){ const b=document.createElement('button'); b.className='dl'; b.title='Télécharger cet état'; b.setAttribute('aria-label',`Télécharger l'état du slot ${i+1}`);
      b.innerHTML='<svg class="i"><use href="#i-download"/></svg>'; b.onclick=e=>{ e.stopPropagation(); slotExport(i); }; s.querySelector('.th').append(b);
      const r=document.createElement('button'); r.className='dl rm'; r.title='Supprimer cet état'; r.setAttribute('aria-label',`Supprimer l'état du slot ${i+1}`);
      r.innerHTML='<svg class="i"><use href="#i-trash"/></svg>'; r.onclick=e=>{ e.stopPropagation(); slotDelete(i); }; s.querySelector('.th').append(r); }
    s.querySelector('[data-a=s]').onclick=()=>slotSave(i); s.querySelector('[data-a=l]').onclick=()=>slotLoad(i);
    s.querySelector('[data-a=s]').disabled=!booted; if(i===set.lastSlot) s.querySelector('.meta b').textContent+=' ★'; el.append(s); }
  lastSaveAt=newest; npUI(); }
async function slotSave(i){
  if(!booted) return;
  try {
    const p = Module.UTF8ToString(Module._save_state_info()).split('|'); const size=+p[0], ptr=+p[1];
    if(p[2]!=='1'||!size) throw new Error('Le core n\'a pas pu figer l\'état.');
    const raw = heap().slice(ptr, ptr+size);
    const th=document.createElement('canvas'); th.width=128; th.height=192; const x=th.getContext('2d'); x.drawImage(cT,0,0,128,96); x.drawImage(cB,0,96,128,96); // approx : haut puis bas
    x.clearRect(0,0,128,192); x.drawImage(cT,0,0,cT.width,cT.height,0,0,128,96); x.drawImage(cB,0,0,cB.width,cB.height,0,96,128,96);
    await kset(`save:${romKey}:${i}`, {at:Date.now(), size, data: await gz(raw), thumb: th.toDataURL('image/jpeg',.7)});
    set.lastSlot=i; saveSet(); lastSaveAt=Date.now(); unexported=true; npUI();
    toast(`État sauvé dans le slot ${i+1}.`, th.toDataURL('image/jpeg',.6)); refreshSlots();
  } catch(e){ toast(e.message||'Sauvegarde impossible.'); }
}
async function slotLoad(i){
  if(!booted) return;
  try {
    const d = await kget(`save:${romKey}:${i}`); if(!d){ toast('Ce slot est vide.'); return; }
    FS.writeFile('/current.state', await gunz(d.data));
    const bytes = new TextEncoder().encode('/current.state\0'), ptr = Module._malloc(bytes.length); heap().set(bytes, ptr);
    Module._load_state(ptr, 0); Module._free(ptr);
    toast(`Slot ${i+1} chargé.`);
  } catch(e){ toast(e.message||'Chargement impossible.'); }
}
/* Export : un fichier JSON .dsxstate.json (état compressé en base64 + infos du jeu), prêt pour un futur import. */
async function slotExport(i){
  try {
    const d = await kget(`save:${romKey}:${i}`); if(!d){ toast('Ce slot est vide.'); return; }
    const doc = {format:'dsx-state', version:1, game:{id:romKey, title:info.title, code:info.code}, slot:i+1, at:d.at, size:d.size, compression:'gzip', thumb:d.thumb||null, data:toB64(d.data)};
    const name = `${slug(info.title)}-slot${i+1}.dsxstate.json`;
    if(await saveFile(name, new Blob([JSON.stringify(doc)],{type:'application/json'}))){ unexported=false; toast(`Slot ${i+1} téléchargé.`); }
  } catch(e){ toast(e.message||'Export impossible.'); }
}
/* Fermer l'onglet avec des états sauvés mais jamais téléchargés : le navigateur demande confirmation. */
addEventListener('beforeunload', e=>{ if(allowUnload||!unexported) return; e.preventDefault(); e.returnValue=''; });
async function slotDelete(i){
  if(!booted) return;
  if(!await askConfirm({title:`Supprimer le slot ${i+1} ?`, text:'Cet état sera effacé de ce navigateur. Impossible de revenir en arrière.'})) return;
  await kdel(`save:${romKey}:${i}`); toast(`Slot ${i+1} supprimé.`); refreshSlots();
}

/* Import : relit un fichier .dsxstate.json exporté pour le même jeu, dans le premier slot libre (ou le dernier utilisé après confirmation). */
const fromB64 = b => { const s=atob(b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return u; };
async function slotImport(file){
  if(!booted){ toast('Lance d\'abord le jeu correspondant.'); return; }
  try {
    let doc; try{ doc=JSON.parse(await file.text()); }catch(_){ throw new Error('Fichier d\'état invalide.'); }
    if(!doc||doc.format!=='dsx-state'||typeof doc.data!=='string') throw new Error('Fichier d\'état invalide.');
    if(doc.game&&doc.game.id&&doc.game.id!==romKey) throw new Error(`Cet état est celui de « ${doc.game.title||'un autre jeu'} » : lance ce jeu d'abord.`);
    const data=fromB64(doc.data); let raw; try{ raw=await gunz(data); }catch(_){ throw new Error('Fichier d\'état invalide.'); }
    if(doc.size&&raw.length!==doc.size) throw new Error('Fichier d\'état invalide.');
    let slot=-1; for(let i=0;i<NSLOT;i++) if(!await kget(`save:${romKey}:${i}`)){ slot=i; break; }
    if(slot<0){ slot=set.lastSlot; if(!await askConfirm({title:`Écraser le slot ${slot+1} ?`, text:'Tous les slots sont pleins : l\'état importé remplacera celui-ci.', ok:'Écraser'})) return; }
    await kset(`save:${romKey}:${slot}`, {at:doc.at||Date.now(), size:raw.length, data, thumb:doc.thumb||''});
    set.lastSlot=slot; saveSet(); toast(`État importé dans le slot ${slot+1}.`, doc.thumb||undefined); refreshSlots();
  } catch(e){ toast(e.message||'Import impossible.'); }
}
$('stateImp').onclick = () => $('stateFile').click();
$('stateFile').onchange = e => { const f=e.target.files[0]; e.target.value=''; if(f) slotImport(f); };
