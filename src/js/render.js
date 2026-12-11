/* Rendu des écrans et mise en page. */
'use strict';
/* ---------- Rendu ---------- */
const cT=$('cTop'), cB=$('cBot'), xT=cT.getContext('2d'), xB=cB.getContext('2d');
function frame(){
  requestAnimationFrame(frame);
  if(!booted) return;
  const w=glc.width, h=glc.height>>1; if(!w||!h) return;
  if(cT.width!==w||cT.height!==h){ cT.width=cB.width=w; cT.height=cB.height=h; }
  xT.drawImage(glc,0,0,w,h,0,0,w,h); xB.drawImage(glc,0,h,w,h,0,0,w,h);
}
function layout(){
  const st=$('stage');
  // réserve d'espace pour le chrono : à droite (vertical/bigtop) ou en dessous (côte à côte).
  // Les écrans sont recentrés HORIZONTALEMENT dans la zone restante mais ne bougent PAS verticalement
  // (ancrage en haut appliqué par la classe chron-* : voir stage.css).
  const chOpen = !$('chrono').hidden && !matchMedia('(max-width:860px)').matches;
  const csp = Math.max(0, Math.min(120, +set.chSpace||0));
  const cw=Math.max(220,Math.min(460,+set.chSize||320));
  const prT=(chOpen && set.layout!=='side')?(cw+12+csp)+'px':'', pbT=(chOpen && set.layout==='side')?(cw+12+csp)+'px':'';
  if(st.style.paddingRight!==prT) st.style.paddingRight=prT;
  if(st.style.paddingBottom!==pbT) st.style.paddingBottom=pbT;
  st.classList.toggle('chron-v', chOpen && set.layout!=='side');
  st.classList.toggle('chron-h', chOpen && set.layout==='side');
  st.classList.toggle('lay-vertical', set.layout==='vertical');
  st.classList.toggle('lay-bigtop', set.layout==='bigtop');
  st.classList.toggle('lay-side', set.layout==='side');
  const pc=getComputedStyle(st); const aw=st.clientWidth-parseFloat(pc.paddingLeft)-parseFloat(pc.paddingRight)-18, ah=st.clientHeight-parseFloat(pc.paddingTop)-parseFloat(pc.paddingBottom)-18;
  const gap=+set.gap, L=set.layout; const bw = L==='bigtop'?0.6:1;
  const W = L==='side'? 2+gap/100 : 1, Hh = (L==='side'? 0.75 : 0.75*(1+bw)+gap/100);
  // unités : 1 = largeur de l'écran haut ; l'écart est exprimé en fraction de cette largeur
  const base = Math.max(120, Math.min(aw/W, ah/Hh));
  const sw = base*set.size/100, g = gap/100*sw;
  const sc=$('screens'); sc.style.flexDirection = L==='side'?'row':'column'; sc.style.gap = g+'px';
  const t=$('scrTop'), b=$('scrBot');
  t.style.width = sw+'px'; t.style.height = sw*.75+'px';
  b.style.width = sw*bw+'px'; b.style.height = sw*.75*bw+'px';
  for(const s of [t,b]){ s.dataset.filter=set.filter; s.classList.toggle('px', set.filter!=='smooth'); }
  if(typeof chLabels==='function') chLabels();
  if(typeof sizeVol==='function') sizeVol();
  if(typeof chPlace==='function' && !$('chrono').hidden) chPlace();
  if(typeof chMiniPlace==='function') chMiniPlace();
}
new ResizeObserver(layout).observe($('stage')); addEventListener('resize', layout);
new ResizeObserver(()=>{ if(typeof chPlace==='function' && !$('chrono').hidden) chPlace(); }).observe($('screens'));
