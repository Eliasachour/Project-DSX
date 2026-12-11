/* Chronomètre de speedrun : temps au millième, tours, écart au record du jeu. */
'use strict';
const CH = {run:false, acc:0, last:0, laps:[], autoEnd:false, armed:0, ref:undefined};  // ref : record du jeu au départ de la course (les écarts ne se comparent pas à la course en cours)
const chPad = (n,l=2) => String(n).padStart(l,'0');
const chFmt = ms => { ms=Math.max(0,Math.round(ms)); const h=Math.floor(ms/3600000), m=Math.floor(ms/60000)%60, s=Math.floor(ms/1000)%60, x=ms%1000; return (h?h+':':'')+chPad(m)+':'+chPad(s)+'.'+chPad(x,3); };
const chDelta = ms => { const sg=ms<0?'−':'+', a=Math.abs(Math.round(ms)); return sg+(a<60000? (a/1000).toFixed(3) : chFmt(a)); };
const pbAll = () => { try{ return JSON.parse(localStorage.getItem('dsx.pb')||'{}'); }catch(e){ return {}; } };
const pbGet = () => pbAll()[romKey||'none'] || null;
const pbSet = (v) => { try{ const a=pbAll(); a[romKey||'none']=v; localStorage.setItem('dsx.pb', JSON.stringify(a)); }catch(e){} };
function chTick(){ if(!CH.run) return CH.acc; const n=performance.now(), d=n-CH.last; CH.last=n; if(!(set.chFollow && (!booted||paused))) CH.acc+=d; return CH.acc; }
function chOpen(v){
  const w=$('chrono'), b=$('chrb'), rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(v){ b.classList.add('gone'); $('chrmini').hidden=true; w.classList.remove('closing'); w.hidden=false; layout(); requestAnimationFrame(()=>{ chPlace(); chList(); }); }
  else if(!w.hidden){
    const fin=()=>{ w.hidden=true; w.classList.remove('closing'); layout(); chMiniUpdate(); };
    if(rm) fin(); else { w.classList.add('closing'); const h=e=>{ if(e.target!==w) return; w.removeEventListener('animationend',h); fin(); }; w.addEventListener('animationend',h); } }
  set.chr=v; saveSet(); chRender(); }
/* Place la fenêtre : colonne à droite (vertical) alignée en haut avec l'écran, ou bandeau en dessous (côte à côte). L'émulateur est décalé par la réserve posée dans layout(). */
function chPlace(){
  const w=$('chrono'); if(!w||w.hidden) return;
  if(matchMedia('(max-width:860px)').matches){ ['left','right','top','bottom','width','height'].forEach(p=>w.style[p]=''); w.classList.remove('below'); return; }
  const st=stageEl.getBoundingClientRect(), sc=$('screens').getBoundingClientRect();
  const sp=Math.max(0,Math.min(120,+set.chSpace||0)), cw=Math.max(220,Math.min(460,+set.chSize||320)), fs=stageEl.classList.contains('fs');
  const B=8; // liseré des écrans : aligne le cadre de la fenêtre sur le cadre de l'émulateur
  if(set.layout==='side'){
    w.classList.add('below');
    w.style.left=Math.round(sc.left-st.left-B)+'px'; w.style.width=Math.round(sc.width+B*2)+'px'; w.style.right='auto';
    w.style.top=Math.round(sc.bottom-st.top+B+sp)+'px'; w.style.height=cw+'px'; w.style.bottom='auto';
  } else {
    w.classList.remove('below');
    w.style.left='auto'; w.style.right=(fs?13:12)+'px'; w.style.width=cw+'px'; w.style.height='';
    w.style.top=Math.round(sc.top-st.top-B)+'px'; w.style.bottom=(fs?72:64)+'px';
  } }
function chGo(){
  if(!CH.run){ if(CH.autoEnd){ CH.laps.pop(); CH.autoEnd=false; } if(!CH.acc&&!CH.laps.length) CH.ref=pbGet(); CH.run=true; CH.last=performance.now(); }
  else { chTick(); CH.run=false;
    const lastCum = CH.laps.length ? CH.laps[CH.laps.length-1] : 0;
    if(CH.laps.length && CH.acc-lastCum>=30){ CH.laps.push(CH.acc); CH.autoEnd=true; }
    if(CH.laps.length) chFinish(); }
  chRender(true); }
function chLap(){ if(!CH.run) return; const t=chTick(); const last=CH.laps.length?CH.laps[CH.laps.length-1]:0; if(t-last<1) return; CH.laps.push(t); CH.autoEnd=false; chRender(true); }
function chFinish(){ const total=CH.acc, pb=pbGet();
  if(!pb || total<pb.total){ pbSet({total, splits:CH.laps.slice(), at:Date.now()}); if(pb) toast('Nouveau record : '+chFmt(total)); } }
function chReset(force){
  if(!force && CH.run && CH.laps.length){ if(!CH.armed){ CH.armed=setTimeout(()=>{ CH.armed=0; chRender(); },2500); toast('Appuie encore pour remettre le chrono à zéro.'); chRender(); return; } }
  clearTimeout(CH.armed); CH.armed=0; CH.run=false; CH.acc=0; CH.laps=[]; CH.autoEnd=false; CH.ref=undefined; chRender(true); }
function chRows(){ const pb=CH.ref!==undefined?CH.ref:pbGet(); return CH.laps.map((c,i)=>{ const seg=c-(i?CH.laps[i-1]:0); return {n:i+1, seg, cum:c, d: pb&&pb.splits[i]!==undefined ? c-pb.splits[i] : null}; }); }
function chList(){ const rows=chRows(), segs=rows.map(r=>r.seg), best=Math.min(...segs), worst=Math.max(...segs), ol=$('chrl'); ol.innerHTML='';
  for(const r of rows){ const li=document.createElement('li');
    const cls = rows.length>2 ? (r.seg===best?'best':r.seg===worst?'worst':'') : '';
    const dc = r.d===null?'':(Math.abs(r.d)<1?'dl-0':r.d<0?'dl-m':'dl-p');
    li.innerHTML = `<span class="n">${r.n}</span><span class="${cls}">${chFmt(r.seg)}</span><span>${chFmt(r.cum)}</span><span class="${dc}">${r.d===null?'—':chDelta(r.d)}</span>`; ol.append(li); }
  // cases vides restantes, qui se rempliront au fil des tours ; hauteur de ligne mesurée pour ne pas couper la dernière
  const probe=document.createElement('li'); probe.className='e'; probe.innerHTML='<span class="n">0</span><span>—</span><span>—</span><span>—</span>'; ol.append(probe);
  const rowH=probe.offsetHeight||30; ol.removeChild(probe);
  const cap = Math.max(0, Math.floor(((ol.clientHeight||0)-2)/rowH));
  for(let i=rows.length;i<cap;i++){ const li=document.createElement('li'); li.className='e';
    li.innerHTML = `<span class="n">${i+1}</span><span>—</span><span>—</span><span>—</span>`; ol.append(li); }
  if(CH.run) ol.scrollTop=ol.scrollHeight; }
function chRender(full){ const ch=$('chrono'), has=CH.acc>0||CH.laps.length;
  $('chrt').textContent=chFmt(CH.run?chTick():CH.acc); ch.classList.toggle('run',CH.run); $('chrb').classList.toggle('run',CH.run);
  if(full!==false && (full||true)){ $('chrgol').textContent = CH.run?'Pause':(CH.acc>0?'Reprendre':'Démarrer');
    $('chrlap').disabled=!CH.run; $('chrrst').disabled=!has; $('chrcopy').disabled=$('chrcsv').disabled=!CH.laps.length;
    $('chrrst').textContent = CH.armed?'Sûr ?':'Reset'; $('chrrst').classList.toggle('arm',!!CH.armed);
    const pb=pbGet(); $('chrpb').textContent = pb? 'PB '+chFmt(pb.total) : ''; $('chrfol').checked=!!set.chFollow; }
  chMiniUpdate(); if(full===true) chList(); }
/* Mini-chrono : visible quand le chrono a tourné (en cours OU en pause avec un temps non nul) et que la fenêtre est fermée. */
const chFmtMini = ms => { ms=Math.max(0,Math.round(ms)); const h=Math.floor(ms/3600000), m=Math.floor(ms/60000)%60, s=Math.floor(ms/1000)%60, cs=Math.floor((ms%1000)/10); return (h?h+':'+chPad(m):m)+':'+chPad(s)+'.'+chPad(cs); };
function chMiniUpdate(){ const m=$('chrmini'), b=$('chrb'), open=!$('chrono').hidden;
  const hasTime = CH.acc>0 || CH.laps.length>0, show = (CH.run || hasTime) && !open;
  const wasHidden = m.hidden; m.hidden = !show; b.classList.toggle('gone', open || show); m.classList.toggle('run', CH.run);
  if(show){
    if(wasHidden){ m.style.animation='none'; void m.offsetWidth; m.style.animation=''; } // relance l'animation d'élargissement
    chMiniPlace();
    const last = CH.laps.length ? CH.laps[CH.laps.length-1] : null;
    const ml=$('chrml');
    if(last!==null){ ml.hidden=false; const prev=CH.laps.length>=2?CH.laps[CH.laps.length-2]:0; $('chrmlnum').textContent=CH.laps.length; $('chrmln').textContent=chFmtMini(last-prev); }
    else ml.hidden=true;
    $('chrmt').textContent=chFmtMini(CH.run?chTick():CH.acc); } }
function chMiniPlace(){ const m=$('chrmini'); if(!m||m.hidden) return;
  if(matchMedia('(max-width:860px)').matches){ m.style.width=''; m.style.right=''; return; }
  const sb=$('settb')?.getBoundingClientRect(), hb=$('helpb')?.getBoundingClientRect(), st=stageEl.getBoundingClientRect();
  if(!sb||!hb||!st.width) return;
  m.style.width = Math.round(hb.right - sb.left) + 'px';
  m.style.right = Math.max(0, Math.round(st.right - hb.right)) + 'px'; }
function chLoop(){ requestAnimationFrame(chLoop); if(!CH.run) return; const t=chTick(); $('chrt').textContent=chFmt(t); if(!$('chrmini').hidden) $('chrmt').textContent=chFmtMini(t); }
$('chrmini').onclick = () => chOpen(true);
requestAnimationFrame(chLoop);
const chText = () => chRows().map(r=>`${r.n}\t${chFmt(r.seg)}\t${chFmt(r.cum)}${r.d===null?'':'\t'+chDelta(r.d)}`).join('\n');
$('chrb').onclick = () => chOpen($('chrono').hidden);
$('chrx').onclick = () => chOpen(false);
for(const [id,fn] of [['chrgo',chGo],['chrlap',chLap],['chrrst',()=>chReset(false)]]) $(id).onclick = e => { fn(); e.currentTarget.blur(); };
$('chrfol').onchange = e => { set.chFollow=e.target.checked; saveSet(); };
$('chrcopy').onclick = async e => { e.currentTarget.blur(); try{ await navigator.clipboard.writeText(chText()); toast('Tours copiés.'); }catch(_){ toast('Copie impossible ici.'); } };
$('chrcsv').onclick = async e => { e.currentTarget.blur(); const pb=chRows(); const csv='lap,split,total,delta_vs_pb\n'+pb.map(r=>[r.n,chFmt(r.seg),chFmt(r.cum),r.d===null?'':chDelta(r.d)].join(',')).join('\n')+'\n';
  const d=new Date(), st=`${d.getFullYear()}${chPad(d.getMonth()+1)}${chPad(d.getDate())}-${chPad(d.getHours())}${chPad(d.getMinutes())}${chPad(d.getSeconds())}`;
  if(await saveFile(`${slug(booted&&info?info.title:'run')}-run-${st}.csv`, new Blob([csv],{type:'text/csv'}))) toast('Tours exportés.'); };
if(set.chr) chOpen(true); else chRender(true);
addEventListener('resize',()=>{ if(!$('chrono').hidden){ chPlace(); chList(); } chMiniPlace(); });
