/* Palettes et thème clair / sombre. */
'use strict';
/* palette */
const PRESETS = {aurore:['#FF9A3D','#F03E78','#7A5CFA'], ocean:['#2DD4BF','#3B82F6','#6366F1'], foret:['#A3E635','#22C55E','#0D9488'], braise:['#FACC15','#F97316','#DC2626'], mono:['#A1A1AA','#71717A','#3F3F46']};
const PNAMES = {aurore:'Aurore',ocean:'Océan',foret:'Forêt',braise:'Braise',mono:'Mono'};
function applyPal(){
  if(set.pal!=='custom' && !PRESETS[set.pal]) set.pal='aurore';
  const c = set.pal==='custom' ? set.custom : (PRESETS[set.pal]||PRESETS.aurore), r=document.documentElement.style;
  ['a1','a2','a3'].forEach((k,i)=>r.setProperty('--'+k, c[i]));
  document.querySelectorAll('#gr stop, #grLogo stop').forEach((st,i)=>st.setAttribute('stop-color', c[i%3]));
  document.querySelectorAll('#pals .pal').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.v===set.pal)));
  const pc=document.querySelector('#pals .pal[data-v=custom]');
  if(pc){ pc.style.setProperty('--grad2',`linear-gradient(45deg,${set.custom.join(',')})`); pc.textContent = (set.customName||'').trim() || 'Perso'; }
  $('cust').hidden = set.pal!=='custom';
  ['c1','c2','c3'].forEach((id,i)=>$(id).value = c[i]);
  const nm=$('cname'); if(nm && document.activeElement!==nm) nm.value = set.customName||'';
  if(typeof fx==='function') fx(); }
(function(){ const el=$('pals'); for(const k in PRESETS){ const b=document.createElement('button'); b.className='pal'; b.dataset.v=k; b.textContent=PNAMES[k]; b.style.setProperty('--grad2',`linear-gradient(45deg,${PRESETS[k].join(',')})`); b.onclick=()=>{ set.pal=k; saveSet(); applyPal(); }; el.append(b); }
  { const b=document.createElement('button'); b.className='pal'; b.dataset.v='custom'; b.textContent=(set.customName||'').trim()||'Perso'; b.onclick=()=>{ if(set.pal!=='custom'){ set.custom=[...(PRESETS[set.pal]||PRESETS.aurore)]; set.pal='custom'; saveSet(); applyPal(); } }; el.append(b); }
  ['c1','c2','c3'].forEach((id,i)=>$(id).oninput=e=>{ if(set.pal!=='custom') set.custom=[...(PRESETS[set.pal]||PRESETS.aurore)]; set.custom[i]=e.target.value; set.pal='custom'; saveSet(); applyPal(); });
  const nm=$('cname'); if(nm){ nm.value=set.customName||''; nm.oninput=e=>{ set.customName=e.target.value; saveSet(); applyPal(); }; } })();
const cssColor = (v) => { const t=document.createElement('span'); t.style.color=`var(${v})`; document.body.append(t); const c=getComputedStyle(t).color; t.remove(); return c; };
/* thème clair / sombre */
const mq = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => { const a=document.documentElement.getAttribute('data-theme'); return a==='dark' ? true : a==='light' ? false : mq.matches; };
function themeUI(){ ico('theme', isDark()?'sun':'moon'); $('theme').title = isDark()?'Passer en mode clair':'Passer en mode sombre'; }
if(set.theme!=='system') document.documentElement.setAttribute('data-theme', set.theme);
$('theme').onclick = ()=>{ set.theme = isDark()?'light':'dark'; document.documentElement.setAttribute('data-theme', set.theme); saveSet(); themeUI(); };
mq.addEventListener && mq.addEventListener('change', themeUI);
