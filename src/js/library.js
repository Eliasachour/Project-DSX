/* Bibliothèque de jeux, accueil, glisser-déposer. */
'use strict';
const hm = ms => { const m=Math.round(ms/60000); return m<1?'moins d\'1 min': m<60? m+' min' : Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'); };
function renderWelcome(list){
  const rc=$('resumeCard'), rec=$('recent'); rec.innerHTML='';
  $('wlib').hidden=!list.length; $('recL').hidden=list.length<2; if(!list.length) return;
  const g=list[0]; $('resTitle').textContent=g.title||g.name; $('resMeta').textContent=(g.played?hm(g.played)+' de jeu':'jamais lancé'); if(g.icon) $('resImg').src=g.icon;
  rc.onclick=()=>playGame(g.id);
  for(const o of list.slice(1,5)){ const b=document.createElement('button'); b.title=o.title||o.name; b.innerHTML='<img alt=""><span></span>'; if(o.icon) b.querySelector('img').src=o.icon; b.querySelector('span').textContent=o.title||o.name; b.onclick=()=>playGame(o.id); rec.append(b); } }
async function refreshLib(){
  const el=$('lib'); const list=(await kall('libmeta:')).sort((a,b)=>b.at-a.at); el.innerHTML='';
  renderWelcome(list);
  if(!list.length){ el.innerHTML='<p class="note">Aucun jeu pour l\'instant. Ouvre une ROM pour la ranger ici.</p>'; return; }
  for(const g of list){
    const live = booted && g.id===curId; // « En cours » seulement si le jeu tourne vraiment
    const row=document.createElement('div'); row.className='game'+(live?' cur':'');
    row.innerHTML='<img alt=""><div class="gi"><b></b><small></small></div><button class="btn sm play"></button><button class="del" aria-label="Retirer de la bibliothèque"><svg class="i"><use href="#i-trash"/></svg></button>';
    if(g.icon) row.querySelector('img').src=g.icon; else row.querySelector('img').style.visibility='hidden';
    row.querySelector('b').textContent=g.title||g.name;
    row.querySelector('small').textContent=`${(g.size/1048576).toFixed(1)} Mo · ${g.played?hm(g.played):'jamais lancé'}`;
    const pb=row.querySelector('.play'); pb.textContent = live?'En cours':'Jouer'; pb.disabled = live; pb.onclick=()=>playGame(g.id);
    const db_=row.querySelector('.del'); let armT=0; db_.onclick=async()=>{
      if(!armT){ armT=setTimeout(()=>{armT=0;db_.classList.remove('arm');},3000); db_.classList.add('arm'); toast('Appuie encore pour retirer ce jeu et ses états.'); return; }
      await kdel('libmeta:'+g.id); await kdel('rom:'+g.id); for(let i=0;i<NSLOT;i++) await kdel(`save:${g.id}:${i}`); refreshLib(); };
    el.append(row); }
}
async function flushPlayed(){ if(!booted||!pend) return; const d=pend; pend=0; const m=await kget('libmeta:'+curId); if(m){ m.played=(m.played||0)+d; await kset('libmeta:'+curId,m); } }
setInterval(()=>flushPlayed().then(()=>{ if(!document.hidden && !$('panel').hidden) refreshLib(); }),30000);
addEventListener('pagehide', flushPlayed);
$('open').onclick = $('open2').onclick = () => $('rom').click();
$('rom').onchange = (e) => { const f=e.target.files[0]; e.target.value=''; if(f) openRom(f); };
$('demo').onclick = async () => { try { const r = await fetch('demo.txt'); const u8=Uint8Array.from(atob((await r.text()).trim()), c=>c.charCodeAt(0)); await openRom(new File([u8],'demo.nds')); } catch(e){ toast('Démo introuvable.'); } };
addEventListener('dragover', e=>{ e.preventDefault(); if(!booted) $('welcome').hidden=false; $('welcome').classList.add('drag'); });
addEventListener('dragleave', e=>{ if(!e.relatedTarget) $('welcome').classList.remove('drag'); });
addEventListener('drop', e=>{ e.preventDefault(); $('welcome').classList.remove('drag'); const f=[...(e.dataTransfer.files||[])].find(f=>/\.nds$/i.test(f.name)); if(f) openRom(f); else toast('Dépose un fichier .nds.'); });
