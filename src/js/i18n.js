/* Langue : l'interface est écrite en français ; l'anglais (langue par défaut) est appliqué par
   traduction du DOM, y compris des éléments créés plus tard. Une clé = le texte français exact. */
'use strict';
const EN = {
  'Jeux et états sauvegardés':'Games and saved states','Réduire la carte':'Collapse card','Agrandir la carte':'Expand card',
  'Paramètres':'Settings','Mode clair / sombre':'Light / dark mode','Passer en mode clair':'Switch to light mode','Passer en mode sombre':'Switch to dark mode',
  'Raccourcis (?)':'Shortcuts (?)','Raccourcis':'Shortcuts','Licence et crédits':'Licence and credits','DSX : licence et crédits':'DSX: licence and credits',
  'En attente':'Waiting','En pause':'Paused','En cours':'Playing','Aucune ROM chargée':'No ROM loaded','Charge une ROM pour commencer':'Load a ROM to start',
  'Couper ou rétablir le son':'Mute or unmute','Muet (M)':'Mute (M)','Volume':'Volume','Son coupé':'Muted','muet':'muted','Muet':'Mute','Raccourci : M':'Shortcut: M',
  'Fermer cette fiche':'Close this card','Fermer':'Close','Bienvenue sur':'Welcome to','Ta DS, directement dans ton navigateur.':'Your DS, right in your browser.',
  "Glisse un fichier .nds n'importe où sur la page, ou choisis-le ci-dessous pour lancer ta première partie.":'Drop an .nds file anywhere on the page, or pick one below to start your first game.',
  'Choisir un fichier':'Choose a file','Choisir une ROM':'Select a ROM','Lancer la démo':'Launch the demo','Reprendre':'Resume','Reprendre la partie':'Resume game','Récents':'Recent',
  'Chargement du core…':'Loading core…','Core prêt.':'Core ready.','Chargement…':'Loading…',
  'Jouer':'Play','États':'States','Jeux':'Games','Jeu':'Game','Vide':'Empty','Sauver':'Save','Charger':'Load','Sauver dans…':'Save to…',
  'Télécharger cet état':'Download this state','Supprimer cet état':'Delete this state','Retirer de la bibliothèque':'Remove from library',
  "Gardés dans ce navigateur, par jeu. F5 sauve dans le dernier slot utilisé, F8 le charge. Les icônes sur la vignette téléchargent ou suppriment l'état. « Importer » recharge un fichier .dsxstate.json du même jeu.":'Kept in this browser, per game. F5 saves to the last used slot, F8 loads it. The icons on a thumbnail download or delete the state. “Import” reloads a .dsxstate.json file from the same game.',
  'Ajouter une ROM':'Add a ROM','Les ROM sont rangées dans ce navigateur.':'ROMs are stored in this browser.',
  'Écrans':'Screens','Style':'Style','Fond':'Background','Touches':'Keys','Avancé':'Advanced',
  'Disposition':'Layout','Vertical':'Vertical','Côte à côte':'Side by side','Grand haut':'Big top','Filtre':'Filter','Net':'Sharp','Lissé':'Smooth',
  'Taille':'Size','Écart entre écrans':'Gap between screens','Palette':'Palette','Couleur de début':'Start color','Couleur du milieu':'Middle color','Couleur de fin':'End color',
  'Tes trois couleurs':'Your three colors','Aurore':'Aurora','Océan':'Ocean','Forêt':'Forest','Braise':'Ember','Perso':'Custom',
  'Ambiance':'Ambience','Halo autour des écrans':'Glow around the screens','Teinte du fond':'Background tint','Cadre coloré':'Colored frame',
  'Le contour des écrans reprend la palette.':'The screen outline follows the palette.',
  'Image':'Image','Aucune image':'No image','Choisir une image':'Choose an image','Retirer':'Remove','Réglages':'Adjustments','Flou':'Blur','Assombrir':'Darken',
  'Valeurs par défaut':'Reset to defaults',"Clique une touche puis appuie sur la nouvelle. L'écran du bas se joue au doigt ou à la souris.":'Click a key, then press the new one. The bottom screen is played with a finger or the mouse.',
  'Haut':'Up','Bas':'Down','Gauche':'Left','Droite':'Right','Appuie…':'Press…',
  'Son':'Sound',"Pause auto à l'ouverture du panneau":'Auto-pause when the panel opens','Le jeu reprend à la fermeture.':'The game resumes when it closes.',
  'Performances':'Performance','Activer le mode performance':'Enable performance mode','Supprime les flous pour soulager les machines modestes.':'Removes blur effects to ease the load on modest machines.','Afficher les FPS':'Show FPS','Compteur à côté du bouton paramètres.':'Counter next to the settings button.','Confort':'Comfort',
  'Masquer la barre en jouant':'Hide the bar while playing','Elle revient au moindre mouvement de souris.':'It comes back at the slightest mouse movement.',
  'Touches tactiles':'Touch controls','Croix, A B X Y, L R, Start, Select.':'D-pad, A B X Y, L R, Start, Select.',
  'Images par seconde':'Frames per second','Détails':'Details','Images / s':'Frames / s','Images émises':'Frames emitted','Sortie du core':'Core output','Taille ROM':'ROM size','Affichage':'Display',
  'Core DeSmuME (EmulatorJS 4.2.3, GPL-2.0) en WebAssembly. Rendu natif 256×192, sans upscale interne.':'DeSmuME core (EmulatorJS 4.2.3, GPL-2.0) in WebAssembly. Native 256×192 rendering, no internal upscaling.',
  'En pause · panneau ouvert':'Paused · panel open','Annuler':'Cancel','Supprimer':'Delete','Licence':'Licence','Licence indisponible hors ligne.':'Licence unavailable offline.',
  'Cet état sera effacé de ce navigateur. Impossible de revenir en arrière.':'This state will be erased from this browser. This cannot be undone.',
  'Aide':'Help',"Fermer l'aide":'Close help','Manette':'Controller','Émulateur':'Emulator','Bon à savoir':'Good to know',
  'Haut, Bas, Gauche, Droite':'Up, Down, Left, Right','Flèches directionnelles':'Arrow keys','Entrée':'Enter','Retour':'Backspace','Espace':'Space','Échap':'Esc',
  'Pause / reprise':'Pause / resume','Sauvegarde rapide (dernier slot)':'Quick save (last slot)','Charger le dernier slot':'Load last slot','Plein écran':'Fullscreen',
  'Masquer la barre':'Hide the bar','Fermer un panneau':'Close a panel','Cette aide':'This help','Écran tactile (bas)':'Touch screen (bottom)','clic ou doigt':'click or tap',
  'Choisir un slot de sauvegarde':'Pick a save slot','appui long sur':'long-press','Touches réglables dans':'Keys can be changed in','Paramètres > Touches':'Settings > Keys',
  'Plein écran (F)':'Fullscreen (F)','Quitter le plein écran':'Exit fullscreen','Afficher la barre':'Show the bar','Commandes':'Controls','Ouvrir une ROM':'Open a ROM',
  'Pause (P)':'Pause (P)','Pause':'Pause','Reprise':'Resume','Vitesse du jeu':'Game speed','Vitesse':'Speed','Redémarrer le jeu':'Restart the game',
  'Sauvegarde rapide : appui court = dernier slot, appui long = choisir':'Quick save: short press = last slot, long press = choose','Sauvegarde rapide':'Quick save',
  'Arrêter le jeu':'Stop the game','Arrêter':'Stop','Sûr ?':'Sure?','Fermer le panneau':'Close panel',
  'ROM introuvable dans la bibliothèque.':'ROM not found in the library.','Fichier trop petit pour une ROM DS.':'File too small to be a DS ROM.',
  'Appuie encore pour retirer ce jeu et ses états.':'Press again to remove this game and its states.','Démo introuvable.':'Demo not found.','Dépose un fichier .nds.':'Drop an .nds file.',
  'Appuie encore sur Arrêter pour fermer le jeu.':'Press Stop again to close the game.','Plein écran indisponible ici.':'Fullscreen is not available here.',
  "Le core n'a pas pu figer l'état.":'The core could not freeze the state.','Sauvegarde impossible.':'Could not save.','Ce slot est vide.':'This slot is empty.',
  'Chargement impossible.':'Could not load.','Export impossible.':'Could not export.','Stockage du navigateur indisponible.':'Browser storage is unavailable.',
  "Aucun jeu pour l'instant. Ouvre une ROM pour la ranger ici.":'No games yet. Open a ROM to store it here.',
  "sauvé à l'instant":'saved just now','jamais lancé':'never played',"moins d'1 min":'under 1 min',
  'Chronomètre':'Stopwatch','Démarrer':'Start','Tour':'Lap','Écart':'Delta','Pause avec le jeu':'Pause with the game','Chrono en pause avec le jeu':'Stopwatch pauses with the game','Espace autour du chrono':'Space around the stopwatch','Largeur du chrono':'Stopwatch width','Hauteur du chrono':'Stopwatch height',"Le chronomètre s'arrête quand le jeu est en pause.":'The stopwatch stops while the game is paused.','Copier':'Copy','Exporter':'Export','Remise à zéro':'Reset','Démarrer / arrêter':'Start / stop',
  "Capture d'écran":'Screenshot','Importer un état':'Import a state','Aucune manette détectée : appuie sur un bouton.':'No controller detected: press a button.','Accueil':'Home','Écraser':'Overwrite',
  'Branche une manette et appuie sur un bouton. Clique une commande, puis appuie sur le bouton voulu. Le stick gauche sert de croix.':'Plug in a controller and press a button. Click a control, then press the button you want. The left stick works as a D-pad.',
  'Appuie encore pour remettre le chrono à zéro.':'Press again to reset the stopwatch.','Tours copiés.':'Laps copied.','Copie impossible ici.':'Copy is not possible here.','Tours exportés.':'Laps exported.',
  'Aucun jeu en cours.':'No game running.','Capture impossible.':'Could not take the screenshot.','Capture enregistrée.':'Screenshot saved.',"Lance d'abord le jeu correspondant.":'Start the matching game first.',
  "Fichier d'état invalide.":'Invalid state file.',"Tous les slots sont pleins : l'état importé remplacera celui-ci.":'All slots are full: the imported state will replace this one.','Import impossible.':'Could not import.',
};
const PATTERNS = [
  [/^Nouveau record : (.+)$/,'New record: $1'],[/^Cet état est celui de « (.*) » : lance ce jeu d'abord\.$/,'This state belongs to “$1”: start that game first.'],
  [/^Écraser le slot (\d+) \?$/,'Overwrite slot $1?'],[/^État importé dans le slot (\d+)\.$/,'State imported in slot $1.'],
  [/^Bouton (.+)$/,(m,a)=>'Button '+trs(a)],[/^Croix (.+)$/,(m,a)=>'D-pad '+a],
  [/^Slot (\d+) libre$/,'Slot $1 empty'],[/^Écraser le slot (\d+)$/,'Overwrite slot $1'],[/^Slot (\d+) chargé\.$/,'Slot $1 loaded.'],
  [/^Slot (\d+) supprimé\.$/,'Slot $1 deleted.'],[/^Slot (\d+) téléchargé\.$/,'Slot $1 downloaded.'],[/^État sauvé dans le slot (\d+)\.$/,'State saved in slot $1.'],
  [/^Supprimer le slot (\d+) \?$/,'Delete slot $1?'],[/^Télécharger l'état du slot (\d+)$/,'Download the state of slot $1'],[/^Supprimer l'état du slot (\d+)$/,'Delete the state of slot $1'],
  [/^sauvé il y a (\d+) (min|h)$/,'saved $1 $2 ago'],[/^Vitesse du jeu : (.+)$/,'Game speed: $1'],[/^(.+) de jeu$/,(m,a)=>trs(a)+' played'],
  [/^(\d[\d.,]*) Mo$/,'$1 MB'],[/^Le core n'a pas démarré : (.*)$/,'The core failed to start: $1'],
];
const trs = (s) => {
  if(EN[s]) return EN[s];
  for(const [re,to] of PATTERNS) if(re.test(s)) return s.replace(re,to);
  if(s.includes(' · ')) return s.split(' · ').map(trs).join(' · ');
  return s; };
const ATTRS = ['title','aria-label','placeholder','alt'];
const LOC = () => set.lang==='fr' ? 'fr-FR' : 'en-GB';
const langHooks = [];
const trText = (n) => { if(n.__fr!==undefined && n.nodeValue!==n.__en) n.__fr=undefined; const s=n.nodeValue; if(!s||!s.trim()) return;
  const core=s.trim(), r=trs(core); if(r===core) return; const v=s.replace(core,r); n.__fr=s; n.__en=n.nodeValue=v; };
const trAttr = (el,a) => { const s=el.getAttribute(a); if(!s) return; const r=trs(s); if(r===s) return; (el.__fa||(el.__fa={}))[a]=[s,r]; el.setAttribute(a,r); };
const SKIP = /^(SCRIPT|STYLE|PRE)$/;
function walkTr(root){
  if(root.nodeType===3){ if(!SKIP.test(root.parentNode&&root.parentNode.nodeName||'')) trText(root); return; }
  if(root.nodeType!==1) return;
  const els=[root,...root.querySelectorAll('[title],[aria-label],[placeholder],[alt]')]; for(const el of els) for(const a of ATTRS) if(el.hasAttribute&&el.hasAttribute(a)) trAttr(el,a);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>SKIP.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}); let n; while((n=w.nextNode())) trText(n); }
function restoreFr(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())) if(n.__fr!==undefined){ if(n.nodeValue===n.__en) n.nodeValue=n.__fr; n.__fr=undefined; }
  document.querySelectorAll('*').forEach(el=>{ if(!el.__fa) return; for(const a in el.__fa){ const [fr,en]=el.__fa[a]; if(el.getAttribute(a)===en) el.setAttribute(a,fr); } el.__fa=undefined; }); }
const mo = new MutationObserver(ms=>{ if(set.lang!=='en') return;
  for(const m of ms){ if(m.type==='characterData') walkTr(m.target); else if(m.type==='attributes') trAttr(m.target,m.attributeName); else m.addedNodes.forEach(walkTr); }
  mo.takeRecords(); });
mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
function langUI(){ const b=$('lang'); if(!b) return; $('langc').textContent=set.lang.toUpperCase();
  b.title = set.lang==='en' ? 'Language: English (click for Français)' : 'Langue : Français (cliquer pour English)'; b.setAttribute('aria-label', b.title); }
function applyLang(){
  document.documentElement.lang=set.lang;
  if(set.lang==='en') walkTr(document.body); else restoreFr();
  langUI(); for(const h of langHooks){ try{ h(); }catch(e){} } }
if(!['en','fr'].includes(set.lang)) set.lang='en';
$('lang').onclick = () => { set.lang = set.lang==='en' ? 'fr' : 'en'; saveSet(); applyLang(); };
applyLang();
