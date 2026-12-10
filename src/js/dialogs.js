/* Fenêtre de confirmation dans l'app (remplace confirm(), bloqué dans l'aperçu). */
'use strict';
function askConfirm({title, text, ok='Supprimer'}){
  return new Promise(res=>{
    const m=$('confirm'), yes=$('confirmYes'), no=$('confirmNo');
    $('confirmT').textContent=title; $('confirmP').textContent=text; yes.textContent=ok; m.hidden=false; no.focus();
    const key=e=>{ if(e.code==='Escape'){ e.preventDefault(); e.stopPropagation(); done(false); } };
    const done=v=>{ m.hidden=true; yes.onclick=no.onclick=m.onpointerdown=null; document.removeEventListener('keydown',key,true); res(v); };
    document.addEventListener('keydown',key,true);
    yes.onclick=()=>done(true); no.onclick=()=>done(false); m.onpointerdown=e=>{ if(e.target===m) done(false); };
  });
}
