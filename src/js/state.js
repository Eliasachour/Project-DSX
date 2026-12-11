/* État : constantes, réglages persistés, toast. */
'use strict';
const $ = (id) => document.getElementById(id);
const PAD = {b:0,y:1,select:2,start:3,up:4,down:5,left:6,right:7,a:8,x:9,l:10,r:11};
const LABEL = {up:'Haut',down:'Bas',left:'Gauche',right:'Droite',a:'A',b:'B',x:'X',y:'Y',l:'L',r:'R',start:'Start',select:'Select'};
const DEF_KEYS = {up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',a:'KeyX',b:'KeyC',x:'KeyS',y:'KeyD',l:'KeyA',r:'KeyZ',start:'Enter',select:'Backspace'};
const DEF_SET = {pal:'aurore',custom:['#FF9A3D','#F03E78','#7A5CFA'],customName:'',layout:'vertical',filter:'sharp',size:100,gap:14,blur:0,darken:35,vol:100,mute:false,glow:60,tint:60,frame:true,panel:'',lastSlot:0,autoPause:true,autoHide:true,pad:null,bar:'rail',min:false,sub:{lib:'states',settings:'screens'},theme:'system',chSpace:20,chSize:320,perf:false,fps:false};
let set = {...DEF_SET}, keys = {...DEF_KEYS};
try { const raw = localStorage.getItem('dsx.set'); if(!raw && matchMedia('(max-width:860px)').matches) set.panel=''; Object.assign(set, JSON.parse(raw||'{}')); Object.assign(keys, JSON.parse(localStorage.getItem('dsx.keys')||'{}')); } catch(e){}
if(set.pad===null){ try{ set.pad = matchMedia('(pointer:coarse)').matches; }catch(e){ set.pad=false; } }
const migrate = () => { if(set.compact){ set.bar='dock'; delete set.compact; } if(!set.sub||typeof set.sub!=='object') set.sub={}; if(!['states','lib'].includes(set.sub.lib)) set.sub.lib='states'; if(!['screens','style','wall','keys','adv'].includes(set.sub.settings)) set.sub.settings='screens'; if(!['lib','settings'].includes(set.panel)) set.panel=''; };
migrate();
const saveSet = () => { try { localStorage.setItem('dsx.set', JSON.stringify(set)); localStorage.setItem('dsx.keys', JSON.stringify(keys)); } catch(e){} };
let toastT; const toast = (m, img) => { const t=$('toast'); t.textContent=''; if(img){ const im=document.createElement('img'); im.src=img; im.alt=''; im.style.cssText='width:34px;height:50px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:10px'; t.append(im); } t.append(m); (document.fullscreenElement||document.body).appendChild(t); t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>t.hidden=true,3200); };
let unexported = false;   // des états ont été sauvés depuis le chargement de la page et aucun n'a été téléchargé
let allowUnload = false;  // rechargement voulu par l'app (changement de jeu) : pas d'alerte
