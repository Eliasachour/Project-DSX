/* Panneaux, sous-onglets, aide, fermetures. */
'use strict';
const nav=$('nav'), wrap=$('navwrap'), shell=$('shell'), topEl=document.querySelector('header.top'), panelEl=$('panel'), stageEl=$('stage');
const isFS = () => document.fullscreenElement === stageEl;
const TITLES = {lib:'Jeu', settings:'Paramètres'};
function place(){
  const fs = isFS(), min = !!set.min;
  wrap.classList.toggle('min', min); stageEl.classList.toggle('fs', fs);
  if(fs){ stageEl.append(topEl); topEl.classList.add('float'); } else { shell.insertBefore(topEl, stageEl); topEl.classList.remove('float'); }
  $('compact').setAttribute('aria-pressed', String(min));
  const mob = matchMedia('(max-width:860px)').matches; ico('compact', 'chev-r');
  $('compact').title = min ? 'Afficher la barre' : 'Masquer la barre';
  ico('full', fs?'min':'max'); $('full').title = fs?'Quitter le plein écran':'Plein écran';
  applyPad(); applyPanel(); layout(); }
let panelCloseT=0, tabT=0;
function applyPanel(){
  const t = set.panel; clearTimeout(panelCloseT); panelEl.classList.remove('out');
  if(t){ panelEl.hidden = false; panelEl.dataset.t = t; }
  else if(!panelEl.hidden && !matchMedia('(prefers-reduced-motion:reduce)').matches){ panelEl.classList.add('out'); panelCloseT=setTimeout(()=>{ panelEl.hidden=true; panelEl.classList.remove('out'); },200); }
  else panelEl.hidden = true;
  if(t) document.querySelectorAll('.pane').forEach(p=>p.hidden = p.dataset.p!==t);
  $('settb').setAttribute('aria-pressed', String(t==='settings'));
  if(t) $('ptitle').textContent = TITLES[t];
  applySubs();
  if(typeof chPlace==='function' && !$('chrono').hidden){ layout(); }
  const open = !!t;
  if(booted && set.autoPause){ if(open && !paused){ autoPaused=true; setPaused(true); } else if(!open && autoPaused){ autoPaused=false; setPaused(false); } }
  else if(!open && autoPaused){ autoPaused=false; setPaused(false); } }
function placeInds(){ document.querySelectorAll('.subtabs').forEach(st=>{ const b=st.querySelector('[aria-selected=true]');
    if(!b||!b.offsetWidth){ st.classList.remove('go'); return; }
    let ind=st.querySelector('.ind'); if(!ind){ ind=document.createElement('span'); ind.className='ind'; st.prepend(ind); }
    ind.style.width=b.offsetWidth+'px'; ind.style.translate=b.offsetLeft+'px 0';
    if(!st.classList.contains('go')) requestAnimationFrame(()=>requestAnimationFrame(()=>st.classList.add('go'))); }); }
addEventListener('resize', ()=>{ document.querySelectorAll('.subtabs').forEach(st=>st.classList.remove('go')); placeInds(); });
function applySubs(){
  document.querySelectorAll('.subtabs').forEach(st=>{ const k=st.dataset.for, cur=set.sub[k];
    st.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected', String(b.dataset.s===cur)));
    st.parentElement.querySelectorAll('.sub').forEach(x=>x.hidden = x.dataset.sub!==cur); });
  placeInds(); }
panelEl.addEventListener('click', e=>{ const b=e.target.closest('.subtabs button'); if(!b) return; const k=b.parentElement.dataset.for; if(set.sub[k]===b.dataset.s) return;
  const bs=[...b.parentElement.children], from=bs.findIndex(x=>x.getAttribute('aria-selected')==='true'), to=bs.indexOf(b);
  panelEl.style.setProperty('--sd', (to>from?16:-16)+'px'); panelEl.classList.remove('tabanim'); void panelEl.offsetWidth; panelEl.classList.add('tabanim');
  clearTimeout(tabT); tabT=setTimeout(()=>panelEl.classList.remove('tabanim'),350);
  set.sub[k]=b.dataset.s; saveSet(); applySubs(); });
const togglePanel = t => { set.panel = set.panel===t ? '' : t; saveSet(); applyPanel(); };
$('settb').onclick = ()=>togglePanel('settings');
const closePanel = ()=>{ if(set.panel){ set.panel=''; saveSet(); applyPanel(); } };
addEventListener('keydown', e=>{ if(e.code==='Escape' && !rebinding){ if(!fm.hidden){ fm.hidden=true; return; } closePanel(); } });
stageEl.addEventListener('pointerdown', e=>{
  if(!qm.hidden && !e.target.closest('.qmenu,#qsave')) qm.hidden=true;
  if(!fm.hidden && !e.target.closest('.fmenu,#ff')) fm.hidden=true;
  if(!panelEl.hidden && !e.target.closest('.panel,.navwrap,.scr.bottom,.welcome>div,header,.pad,.qmenu,.help,.confirm,.chrono,.chrb')) closePanel(); });
const kname = c => ({ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Enter:'Entrée',Backspace:'Retour',Space:'Espace'})[c] || c.replace(/^(Key|Digit)/,'');
const showHelp = (v)=>{ if(v){ const K=k=>`<kbd>${kname(keys[k])}</kbd>`; const arrows=['up','down','left','right'].every((k,i)=>keys[k]===['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'][i]);
  const row=(l,h)=>`<p><span>${l}</span><span class="hk">${h}</span></p>`;
  $('hpad').innerHTML = row('Haut, Bas, Gauche, Droite', arrows?'Flèches directionnelles':['up','down','left','right'].map(K).join(''))
    + row('A, B', K('a')+K('b')) + row('X, Y', K('x')+K('y')) + row('L, R', K('l')+K('r')) + row('Start, Select', K('start')+K('select')); }
  $('help').hidden=!v; };
$('helpb').onclick = ()=>showHelp(true); $('hclose').onclick = ()=>showHelp(false); $('help').addEventListener('pointerdown', e=>{ if(e.target===$('help')) showHelp(false); });
$('pclose').onclick = ()=>{ set.panel=''; saveSet(); applyPanel(); };
$('wclose').onclick = () => { $('welcome').hidden = true; };
