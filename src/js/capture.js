/* Capture d'écran : les deux écrans de la DS dans une image PNG, disposés comme à l'écran. */
'use strict';
async function shot(){
  if(!booted){ toast('Aucun jeu en cours.'); return; }
  const w=cT.width, h=cT.height, L=set.layout, bw=L==='bigtop'?0.6:1;
  const c=document.createElement('canvas'), x=c.getContext('2d'); x.imageSmoothingEnabled=false;
  if(L==='side'){ c.width=w*2; c.height=h; x.drawImage(cT,0,0); x.drawImage(cB,w,0); }
  else { c.width=w; c.height=Math.round(h+h*bw); x.drawImage(cT,0,0); x.drawImage(cB,Math.round(w*(1-bw)/2),h,Math.round(w*bw),Math.round(h*bw)); }
  const blob = await new Promise(r=>c.toBlob(r,'image/png')); if(!blob){ toast('Capture impossible.'); return; }
  try{ $('screens').animate([{filter:'brightness(2.2)'},{filter:'none'}],{duration:220,easing:'ease-out'}); }catch(_){}
  const d=new Date(), p=n=>String(n).padStart(2,'0'), st=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  if(await saveFile(`${slug(info.title)}-${st}.png`, blob)) toast('Capture enregistrée.', c.toDataURL('image/jpeg',.5)); }
