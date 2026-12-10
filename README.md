# DSX Web

Interface moderne pour jouer à des jeux Nintendo DS **dans le navigateur**, sans rien installer.
Le moteur d'émulation est DeSmuME (compilé en WebAssembly par EmulatorJS). Tout le reste (interface, sauvegardes, rendu, fond d'écran) est écrit pour DSX.

C'est la version en ligne de l'app locale DSX (PySide6). Même idée, même design, autre techno.

## Ce qu'il y a dedans

```
dsx_web/
├── src/
│   ├── index.html        Gabarit : balises <link>/<script> et <!-- @include … -->
│   ├── partials/         Morceaux de balisage (en-tête, accueil, panneaux, aide…)
│   ├── css/              Styles par rôle (tokens, rail, panneaux, aide…)
│   └── js/               Scripts par rôle (voir ci-dessous)
├── public/               Servi tel quel
│   ├── core/             Core DeSmuME (EmulatorJS 4.2.3) : .js + .wasm (≈ 6 Mo)
│   └── demo.txt          ROM de démo (base64)
├── build_site.py         Assemble src/ + public/ dans dist/ (site statique)
├── archive/              Anciennes versions (monolithe d'avant le découpage)
└── README.md
```

**Scripts** (classiques, même portée globale, chargés dans cet ordre) :
`state` (réglages, toast) → `storage` (IndexedDB, gzip) → `rom-info` → `emulator` (core, démarrage, arrêt) → `library` (jeux, accueil, glisser-déposer) → `playback` (carte, pause, chrono) → `panels` (panneaux, sous-onglets, aide) → `controls` (menu de slots, vitesse) → `theme` (palettes, clair/sombre) → `input` (clavier, tactile) → `options` → `render` (écrans, mise en page) → `audio` → `settings` → `files` (téléchargement) → `states` (slots, export) → `perf` → `main` (démarrage).

**Styles** : `tokens` → `base` → `layout` → `volume` → `header` → `rail` → `stage` → `welcome` → `components` → `panels` → `overlays` → `help` → `pad` → `responsive`. L'ordre compte (cascade).

`python3 build_site.py` fabrique `dist/`. Pour ajouter un fichier JS ou CSS, crée-le dans `src/` et ajoute sa balise dans `src/index.html`.

## Utilisation

- **Ouvrir une ROM** : bouton en haut, ou glisse un fichier `.nds` sur la page. La ROM reste dans ton navigateur.
- **Démo** : bouton « Lancer la démo » pour vérifier que tout marche.
- **Jouer** : clavier (réglable) ; l'écran du bas se joue à la souris ou au doigt.
- **Barre latérale** flottante, translucide, collée en haut à gauche (en bas sur téléphone) : uniquement les commandes du jeu. Ouvrir, Pause, Vitesse (un clic ouvre un mini menu x1 / x2 / x3, le bouton affiche la vitesse en cours), Reset, Sauvegarde rapide, Arrêter. Au-dessus, deux bulles rondes : plein écran, puis réduction (flèche vers le bas = barre visible, vers la droite = barre rangée). Le rangement est animé : la barre se replie dans la bulle (≈ 0,55 s) et en ressort de la même façon. Elle se range toute seule après quelques secondes d'inactivité et revient au moindre mouvement.
- **Panneau** en verre, de taille fixe quel que soit l'onglet, en surimpression (Échap ou un clic sur la scène le ferme) : les écrans restent fixes et centrés, que le panneau soit ouvert ou non. Deux panneaux :
  - *Jeu* (clic sur la carte « En cours », s'ouvre à gauche, avec une carte de jeu dans le même style) : États (6 sauvegardes par jeu) et Jeux (bibliothèque : ROM déjà ouvertes, temps de jeu, ajout et retrait).
  - *Paramètres* (s'ouvre à droite ; engrenage en haut à droite, à côté du mode clair/sombre et de l'aide « ? ») : Écrans (disposition, filtre, taille, écart), Style (palette : 6 préréglages ou 3 couleurs perso, plus ambiance : halo, teinte du fond, cadre coloré), Fond (image, flou, assombrissement), Touches (clavier réglable), Avancé (options et performances).
- **Une seule vue** : l'interface remplit la fenêtre sans défilement, sur ordinateur comme sur téléphone.
- **Arrêter** (double appui) : le jeu se ferme sans quitter le plein écran ; rouvrir le même jeu le relance tout de suite, un autre jeu recharge la page.
- **En cours** : carte en haut à gauche avec l'icône du jeu, son nom, son état (en cours, en pause) et le temps de jeu de la session (sans jeu, elle reste sobre, sans chrono). En plein écran, l'en-tête complet (carte, logo, thème) passe en verre sur la scène. Un clic la réduit à l'icône et au chrono (et un second la rétablit). Une petite flèche à droite de la carte la réduit à l'icône et au chrono ; réduite, un clic la rouvre d'abord.
- **Thème et aide** : deux petites icônes en haut à droite. Le logo DSX est en bas à droite de la scène (en attendant un vrai logo ; masqué sur téléphone).
- **Sauvegarde rapide** : appui court = dernier slot utilisé (miniature dans la notification), appui long = choisir le slot. F5 / F8 sauvent et chargent ce même slot.
- **Pause auto** : ouvrir le panneau met le jeu en pause (badge « En pause »). Désactivable dans Jeu > Options, comme le rangement auto de la barre.
- **Raccourcis** : P pause, M muet, H masquer la barre, F plein écran, ? aide, Échap ferme. L'aide (bouton « ? ») liste la manette, les raccourcis de l'émulateur et deux astuces.
- **Volume** : bouton en bas à gauche de la scène (sur ordinateur) ; clic sur l'icône = muet, survol = curseur. Aussi dans Paramètres > Avancé (seul accès sur téléphone).
- **Tactile** : sur téléphone, une manette à l'écran (croix, A/B/X/Y, L/R, Start/Select) s'affiche ; activable aussi dans Options.
- **Accueil** : « Reprendre là où tu t'es arrêté » (dernier jeu, temps de jeu) et grille des jeux récents.

## Comment ça marche

1. `index.html` charge `core/desmume_libretro.js`, puis crée le core (`EJS_Runtime`) avec un canvas WebGL caché.
2. La ROM est écrite dans le système de fichiers virtuel du core, puis le core démarre (`callMain`).
3. À chaque image, la page recopie la moitié haute et la moitié basse du canvas WebGL dans deux canvas 2D : c'est ce qui permet de placer, redimensionner et filtrer les deux écrans librement.
4. Les touches sont envoyées au core par `_simulate_input` (même numérotation que RetroPad). Le toucher de l'écran du bas est converti en événements souris sur le canvas du core.
5. Les états sauvegardés : le core fige son état en mémoire (`_save_state_info`), la page le compresse en gzip et le range dans IndexedDB, avec une miniature. Charger fait l'inverse (`_load_state`).
6. Les réglages (dont la palette) vont dans `localStorage` ; le fond d'écran, la bibliothèque (ROM, icône, temps de jeu) et les états dans IndexedDB.

Le core ne supporte qu'un jeu par chargement de page. Ouvrir une autre ROM recharge donc la page automatiquement.

## Ce qui a été testé, et ce qui ne l'a pas été

Testé avec un vrai Chromium : démarrage du core, rendu, clavier, toucher (souris), sauvegarde et chargement d'état, pause, reset, plein écran avec menu, affichage mobile.
Les tests ont utilisé des petites ROM de test écrites pour l'occasion, pas de vrai jeu commercial.

Non vérifié : le **son**, les performances sur de gros jeux et sur téléphone, et la compatibilité jeu par jeu. Pas de upscale interne (le rendu reste en 256×192 par écran, les filtres sont visuels).

## L'héberger pour le partager

### 1. Préparer le site

```bash
python3 build_site.py
```

Ça crée `dist/` : un site statique complet (`index.html`, `css/`, `js/`, `core/`, `demo.txt`). Aucun serveur applicatif, aucune base de données.
Seul réglage serveur : le fichier `.wasm` doit être servi en `application/wasm` (c'est le cas partout sauf configurations exotiques).

Pour tester chez toi : `cd dist && python3 -m http.server 8000`, puis http://localhost:8000.

### 2. Choisir où le mettre

| Option | Gratuit | Privé | Remarques |
|---|---|---|---|
| **Cloudflare Pages** | oui | lien non listé, ou protégé par Cloudflare Access | glisser-déposer `dist/`, le plus simple |
| **Netlify** | oui | mot de passe sur plan payant | glisser-déposer `dist/` sur app.netlify.com/drop |
| **Vercel** | oui | protection par mot de passe sur plan payant | `vercel dist` |
| **GitHub Pages** | oui | site public même si le repo est privé, sauf plan payant | pousse `dist/` sur une branche `gh-pages` ou configure Pages sur `/docs` |
| **Ton propre serveur** | selon | à toi | nginx ou Caddy qui sert `dist/` |

Exemple GitHub Pages :

```bash
python3 build_site.py
git init -b main && git add . && git commit -m "DSX Web"
git remote add origin git@github.com:<toi>/dsx-web.git
git push -u origin main
# Settings > Pages > Source: branche main, dossier /dist (ou copie dist/ dans /docs)
```

### 3. Partager sans héberger

La version publiée comme artefact Claude se partage depuis son menu « Partager » : le lien reste privé tant que tu ne l'ouvres à personne.

## Bon à savoir

- **ROM** : n'héberge jamais de jeux commerciaux et ne les mets pas dans le dépôt. Chacun charge les siens depuis son ordinateur.
- **Licence** : le core DeSmuME et son wrapper EmulatorJS sont sous GPL-2.0. Si tu distribues le site avec `core/`, garde cette mention et indique où trouver les sources (DeSmuME : https://github.com/TASEmulators/desmume, EmulatorJS : https://github.com/EmulatorJS/EmulatorJS).
- **Polices** : Sora, DM Sans et JetBrains Mono viennent de Google Fonts. Sans connexion, le navigateur utilise ses polices système.
- **Sauvegardes** : elles vivent dans le navigateur de chaque personne. Vider les données du site les efface.

## États : export et alerte
- Chaque slot plein a une icône de téléchargement sur sa vignette. Le fichier est un JSON `.dsxstate.json` (état gzip en base64, infos du jeu, miniature), prévu pour un futur import.
- Si des états ont été sauvés depuis l'ouverture de la page et qu'aucun n'a été téléchargé, fermer l'onglet déclenche la confirmation du navigateur.

## Dernières retouches
- Volume : bulle ronde en bas à gauche, le curseur se déroule au survol.
- Carte « En cours » : même largeur que le panneau Jeu, effet de survol aux couleurs du thème.
- Ouverture des panneaux Jeu / Paramètres : petite animation sobre, sans rebond.
- Aide : fond plus sombre et flouté.

## Langue

L'interface est écrite en français ; l'anglais (langue par défaut) est appliqué par `src/js/i18n.js`, qui traduit le DOM à partir du dictionnaire `EN` (clé = texte français exact) et d'une liste de motifs pour les phrases avec variables. Le bouton globe en haut à gauche du panneau Paramètres bascule EN ↔ FR (réglage `lang` dans `dsx.set`). Pour ajouter un texte : l'écrire en français dans le HTML/JS et ajouter sa traduction dans `EN`.

## Mise en ligne (GitHub Pages)

1. Crée un dépôt GitHub, puis pousse le projet sur la branche `main`.
2. Dans **Settings > Pages**, choisis **Source : GitHub Actions**.
3. Chaque push sur `main` lance `.github/workflows/pages.yml` : il exécute `python3 build_site.py` et publie `dist/`.

Le site sort sur `https://<pseudo>.github.io/<repo>/`. Aucune ROM commerciale n'est fournie : chacun apporte les siennes.

## Licence

Le projet embarque le core DeSmuME (GPL v2) via EmulatorJS ; il est donc distribué sous **GPL v2** (voir `LICENSE`). Sources : https://github.com/TASEmulators/desmume et https://github.com/EmulatorJS/EmulatorJS.
