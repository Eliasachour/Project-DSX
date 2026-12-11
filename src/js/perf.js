/* Mesure des images par seconde. */
'use strict';
/* ---------- Perfs ---------- */
const hist=[]; let lastF=0, lastT=performance.now();
setInterval(()=>{
  if(!booted){ if(set.fps) $('fpsVal').textContent='—'; return; }
  const f=Module._get_current_frame_count(), t=performance.now(); const fps = paused?0:(f-lastF)*1000/(t-lastT); lastF=f; lastT=t;
  hist.push(fps); if(hist.length>120) hist.shift();
  if(set.fps){ const v=$('fpsVal'); if(v) v.textContent = paused?'—':Math.round(fps); }
  if(panelEl.hidden || set.panel!=='settings' || set.sub.settings!=='adv') return;
  const rows=[['Images / s',fps.toFixed(1)],['Images émises',f],['Image native',glc.width+'×'+glc.height>>0 ? (glc.width>>1<256?'256':'')+'' : ''],['Taille ROM',(romBytes.length/1048576).toFixed(1)+' Mo'],['Affichage',set.layout+' · '+set.filter]];
  rows[2]=['Sortie du core',glc.width+'×'+glc.height];
  $('kv').innerHTML = rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('');
  const c=$('spark'), x=c.getContext('2d'), cs=getComputedStyle(document.documentElement);
  x.clearRect(0,0,c.width,c.height); x.strokeStyle=cssColor('--border'); x.lineWidth=1; x.beginPath(); const y60=c.height-60/70*c.height; x.moveTo(0,y60); x.lineTo(c.width,y60); x.stroke();
  x.strokeStyle=cssColor('--acc'); x.lineWidth=2.5; x.beginPath(); hist.forEach((v,i)=>{ const X=i/119*c.width, Y=c.height-Math.min(70,v)/70*c.height; i?x.lineTo(X,Y):x.moveTo(X,Y); }); x.stroke();
},500);
