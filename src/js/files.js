/* Enregistrer un fichier généré par l'app (téléchargement). */
'use strict';
/* Utilise l'API de téléchargement de l'hôte quand elle existe (aperçu dans claude.ai),
   sinon un lien <a download> classique. Renvoie true si le fichier est parti. */
async function saveFile(filename, blob){
  try { const cl = window.claude, dl = cl && cl.use && await cl.use('downloads');
    if(dl){ await dl.save({filename, data: blob}); return true; } }
  catch(e){ if(e && e.code==='declined') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 4000); return true; }
const toB64 = u8 => { let s=''; for(let i=0;i<u8.length;i+=0x8000) s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000)); return btoa(s); };
const slug = s => (s||'jeu').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40) || 'jeu';
