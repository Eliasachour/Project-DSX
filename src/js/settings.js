/* Réglages : fond, apparence, touches. */
'use strict';
let hasWall=false;
function wprev(u){ const e=$('wprev'); e.style.backgroundImage = u?`url(${u})`:''; e.textContent = u?'':'Aucune image'; }
function fx(){ const c = set.pal==='custom' ? set.custom : (PRESETS[set.pal]||PRESETS.aurore), r=document.documentElement.style;
  r.setProperty('--glowp', (set.glow*0.55)+'%'); r.setProperty('--tintp', (set.tint*0.32)+'%');
  r.setProperty('--bez', set.frame ? `color-mix(in srgb,${c[2]} 45%,#0a0a0d)` : '#0a0a0d'); r.setProperty('--bez2', set.frame ? `color-mix(in srgb,${c[1]} 70%,transparent)` : 'rgba(255,255,255,.08)'); }
function bg(){ fx(); $('wall').style.filter = `blur(${set.blur/100*24}px)`; $('dim').style.opacity = hasWall ? set.darken/100 : 0; }
async function loadWall(){ const w = await kget('wall'); if(w){ $('wall').style.backgroundImage = `url(${w})`; hasWall=true; bg(); wprev(w); } }

/* ---------- Panneau ---------- */
function seg(id,key){ const el=$(id); const mark=()=>el.querySelectorAll('.btn').forEach(b=>b.classList.toggle('on', b.dataset.v===String(set[key]))); mark();
  el.onclick = e=>{ const b=e.target.closest('.btn'); if(!b) return; set[key]=b.dataset.v; saveSet(); mark(); layout(); }; }
seg('segLayout','layout'); seg('segFilter','filter');
function range(id,key,fmt){ const el=$(id), o=$(id+'O'); el.value=set[key]; const upd=()=>o.textContent=fmt(set[key]); upd();
  el.oninput = ()=>{ set[key]=+el.value; upd(); saveSet(); layout(); bg(); }; }
range('glow','glow',v=>v+' %'); range('tint','tint',v=>v+' %'); $('optFrame').checked=!!set.frame; $('optFrame').onchange=e=>{ set.frame=e.target.checked; saveSet(); fx(); };
range('size','size',v=>v+' %'); range('gap','gap',v=>v+' %'); range('blur','blur',v=>v); range('darken','darken',v=>v+' %'); range('chSize','chSize',v=>v+' px'); range('chSpace','chSpace',v=>v+' px');
$('addRom').onclick = () => $('rom').click();
$('wallPick').onclick = ()=>$('wallFile').click();
$('wallFile').onchange = async e=>{ const f=e.target.files[0]; e.target.value=''; if(!f) return;
  const bmp = await createImageBitmap(f); const k=Math.min(1,1920/Math.max(bmp.width,bmp.height)); const c=document.createElement('canvas'); c.width=bmp.width*k; c.height=bmp.height*k; c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
  const url=c.toDataURL('image/jpeg',.88); await kset('wall',url); $('wall').style.backgroundImage=`url(${url})`; hasWall=true; bg(); wprev(url); };
$('wallClear').onclick = ()=>{ kdel('wall'); $('wall').style.backgroundImage=''; hasWall=false; bg(); wprev(''); };
let rebinding=null;
function drawKeys(){ const el=$('keys'); el.innerHTML='';
  for(const k of Object.keys(PAD).sort((a,b)=>Object.keys(LABEL).indexOf(a)-Object.keys(LABEL).indexOf(b))){
    const s=document.createElement('span'); s.textContent=LABEL[k]; const b=document.createElement('button'); b.className='btn'+(rebinding===k?' wait':''); b.textContent = rebinding===k?'Appuie…':keys[k].replace('Key','').replace('Arrow','↔ ').replace('Arrow','');
    b.textContent = rebinding===k?'Appuie…':({ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→'}[keys[k]]||keys[k].replace(/^Key/,''));
    b.onclick=()=>{ rebinding=rebinding===k?null:k; drawKeys(); }; el.append(s,b); } }
$('keysReset').onclick=()=>{ keys={...DEF_KEYS}; saveSet(); drawKeys(); };
function chLabels(){ const l=$('chSizeLbl'); if(!l) return; const t = set.layout==='side' ? 'Hauteur du chrono' : 'Largeur du chrono'; if(l.dataset.k!==t){ l.dataset.k=t; l.textContent=t; } }
chLabels();
