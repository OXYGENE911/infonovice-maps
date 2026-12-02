# Changelog — Infonovice Maps

Format : [semver] — date — résumé. Le détail vit dans les PR.

## [1.151.1] — 2026-12-02 — OUTILS-AUDIT

### Les outils de fabrication à jour (accord d'Armelin du 02/12/2026, « OK outils »)
- `npm audit` signalait 21 failles (1 critique, 3 hautes) dans les **outils** qui vérifient et fabriquent le site :
  cross-spawn, brace-expansion, source-map-js, vite, vitest, eslint et typescript-eslint, fast-uri, terser,
  serialize-javascript. **Aucune dans ce que reçoivent les visiteurs** : `npm audit --omit=dev` ne trouve rien.
- Correctif ciblé : seuls les paquets en faute sont montés, dans les bornes de `package.json`, qui ne change pas
  (`npm audit fix`, passé par npm 11 : celui de Node 22 s'arrête sur une erreur interne). vite 8.2.2 → 8.4.0,
  vitest 4.1.11 → 4.1.12, eslint 10.9.1 → 10.16.0, cross-spawn 7.0.6 → 7.1.2. Playwright ne bouge pas : la mise à
  jour générale le montait en 1.65, sous laquelle trois parcours de géolocalisation échouaient avec le Chrome local.
- Restent 4 alertes **modérées**, sous le seuil bloquant de la CI (« high ») : glob et minimatch, tirés par
  workbox-build 7.4.1 (le dernier), qui fabrique le mode hors ligne. npm ne les corrige qu'en descendant
  vite-plugin-pwa : écarté.
- Vérifié : lint et typage, 2 116 essais unitaires, construction, budget (192 649 octets gzippés, plafond 307 200),
  suite bout-en-bout complète (mêmes échecs que `main` dans le conteneur, plus trois parcours lents qui passent seuls,
  dont le hors-ligne).

## [1.151.0] — 2026-11-28 — ALLURE-PRO-2

### La version libre se dit, et mène à Maps Pro
- **Accord d'Armelin, 28/11/2026, 17 h 15** : « sans outils ni fonction avancée [...] afficher seulement le même contenu
  déjà présent de maps libre [...] Mais afficher des liens pour découvrir maps pro [...] un bandeau pour indiquer qu'il
  s'agit d'une version light et de démo [...] Il faut que les gens comprennent de suite que maps libre n'est pas maps
  pro. »
- **Un bandeau en tête de l'en-tête** : « **Version libre et allégée** : une démonstration de Maps Pro, sans ses outils
  · Découvrir Maps Pro ». Sur téléphone, la phrase du milieu se retire : « Version libre et allégée · Découvrir Maps
  Pro » tient sur deux lignes à 360 px. Il est lu le premier (`role="note"`, premier enfant de l'en-tête).
- **Le menu Outils est débranché** (mesure, météo de la ville, signal, partage, pages d'outil). À sa place, une carte
  « Découvrir Maps Pro — La version complète d'Infonovice Maps ». Les deux liens mènent à
  `https://maps-pro.infonovice.fr/?depuis=maps-libre`. Les modules restent dans le dépôt, sans être appelés ; leurs
  parcours (`outils`, `mesure`, `meteo-ville`, A11Y-MODALE-1) sont mis de côté avec la raison écrite. La recherche
  d'adresse, les lieux, leur dessin, l'itinéraire et les favoris ne changent pas.
- **Le bandeau ne pèse pas dans la largeur de l'en-tête** (`contain: inline-size`). Sans cela, sa base de 100 %
  étirait l'en-tête sur tout l'écran d'un ordinateur, et il recouvrait le Menu, en haut à droite. Mesuré : à 1 440 px,
  l'en-tête finit à 877 px, le Menu commence à 1 327 px ; à 360 px, 240 et 256 px.
- **Le parcours `tests-e2e/version-libre.spec.ts`** mesure le bandeau, ses liens et celui du menu vers Maps Pro, l'absence
  d'outils et, à 360 px, le lien dans l'écran, l'en-tête à l'écart du Menu, « Itinéraire » sous l'en-tête.
  `allure-pro.spec.ts` mesure désormais la rangée de la marque et de la recherche, plus toute la hauteur de l'en-tête,
  qui compte deux rangées. Contre-épreuve : le bandeau qui pèse de nouveau dans la largeur, le bandeau caché, ou le lien
  du menu détourné rougissent les parcours ; le témoin verdit.
- **À 400 px et moins, la recherche passe avant le nom** (01/12/2026). Sur la CI de GitHub, la police de Linux ne
  laissait que 75 px au champ de recherche à 360 px, à côté de « Infonovice Maps » : on n'y lisait plus ce qu'on tape.
  Le logo de Bélia reste à l'écran, le nom reste celui du lien pour les lecteurs d'écran, et le bandeau dit juste
  au-dessus ce qu'est cette carte ; le champ dispose désormais de plus de 140 px, ce que mesure `allure-pro.spec.ts`.
- **Un en-tête de deux rangées ne recouvre plus rien** (01/12/2026, CI de la PR #330). Plus haut d'une rangée, il
  recouvrait le haut d'une fiche ouverte près du bord (« Ajouter aux favoris » ne se pressait plus) et poussait
  l'entonnoir des filtres sous le cartouche d'une borne. Une fiche qui passerait sous l'en-tête fait désormais glisser la
  carte d'autant ; le cartouche ne monte plus au-delà de la colonne des contrôles du haut (l'en-tête est mesuré). À
  320 px, le parcours d'ergonomie admet les deux rangées voulues — le bandeau, puis la marque et la recherche — et
  aucune de plus.

## [1.150.0] — 2026-11-28 — ALLURE-PRO-1

### Le site gratuit prend l'allure de Maps Pro, sans aucune de ses fonctions
- **Demande d'Armelin, 28/11/2026** : « faire évoluer l'interface graphique de maps.infonovice.fr afin de la rendre
  aussi jolie que Maps Pro, mais en enlevant toutes les fonctionnalités premiums ». Le gel du 22/09 est levé pour
  l'interface seulement. Rien du code de Maps Pro n'entre dans ce dépôt : seules les valeurs visuelles de sa carte en
  ligne sont reprises (ombre, rayons, pilules, bleu, polices du système).
- **Une feuille à part, `src/styles/allure.css`**, lue après `carte.css` et importée par `main.ts`. Elle ne porte que
  l'apparence ; retirer son import rend l'ancien visage. Les couleurs passent par les jetons : le thème sombre suit.
- **L'en-tête** devient une carte blanche pleine, à ombre portée, avec Bélia au compas devant « Infonovice Maps »
  (`public/marque/belia-compas-34.png` et `-68.png`, tirés de `brand/mascotte-compas-1024.png`). Les visuels de
  Bélia appartiennent à Armelin Asimane et ne relèvent pas de l'AGPL : usage réservé aux produits Infonovice.
- **La recherche** devient une pilule grise avec sa loupe ; **« Itinéraire »** devient le bouton bleu plein ; le
  **Menu**, une pilule au texte bleu ; le **filtre**, **Me localiser** et la **boussole**, des disques blancs.
- **Sur téléphone**, l'en-tête garde sa rangée unique : il réserve 120 px au Menu, dont la largeur varie de quelques
  pixels selon la police du système. Mesuré à 360 px : champ de 88 px, au moins 4 px d'écart avec le Menu.
- **Aucune fonction ne change** : le menu Outils et les autres volets restent tels quels. Leur retrait éventuel
  (« sans aucun outil ») attend la décision d'Armelin.
- **Le parcours `tests-e2e/allure-pro.spec.ts`** mesure Bélia dans la marque, le bleu plein d'« Itinéraire » et, à
  360 px, l'en-tête sur une rangée sans recouvrir le Menu, avec un champ d'au moins 80 px. Contre-épreuve : sans l'import
  d'`allure.css`, les deux parcours rougissent.

## [1.149.0] — 2026-09-13 — SONDE-VRAIE-1

### La sonde ne mesurait pas ce qu'elle annonçait — et une assertion affaiblie est restaurée
- **UNE SECONDE ASSERTION NE POUVAIT PAS ROUGIR — corrigée.** Dans
  `tests-e2e/sonde-chrono.spec.ts`, l'exigence « le bouton reste utilisable AU MOINS 8 000 ms »
  lisait `toujoursOuverteApresMs`, c'est-à-dire `dernierRegard - porteOuverteA` — exactement la
  quantité que le `waitForFunction` précédent attend de voir franchir 10 000 ms : elle était vraie
  PAR CONSTRUCTION. Elle lit désormais la **tenue utilisable** du bouton (`dureeDeVieMs` quand la
  porte se referme, la fenêtre observée sinon) et passe AVANT le contrôle de non-fermeture.
  Contre-épreuve du 13/09, jeton d'abandon neutralisé dans le produit : **rouge sur cette
  ligne-là, « reçu 1 484 ms, attendu ≥ 8 000 »** ; produit restauré, les quatre parcours du
  fichier repassent au vert. Aucune barre n'a bougé : 8 000 reste 8 000.
- **L'ASSERTION AFFAIBLIE AU COMMIT `3f38cb3` EST RESTAURÉE.**
  `tests/garde-processus.test.ts` : `expect(c.node).toBeGreaterThanOrEqual(0)` redevient
  `toBeGreaterThanOrEqual(1)`, avec son titre d'origine. Elle avait été baissée parce que la
  CI Ubuntu comptait 0 processus `node` alors que node l'exécutait. **Baisser une barre parce
  qu'on ne la franchit pas retire à la garde ce qu'elle vérifiait.** Elle passe aujourd'hui
  parce que le compteur a été réparé, pas parce que la barre a été déplacée.
- **Le comptage de processus lit désormais la source du NOYAU**
  (`scripts/garde-processus.mjs`) : `/proc/<pid>/exe` sous Linux, le nom d'image `tasklist`
  sous Windows, `ps -o comm=` (chemin de l'exécutable) ailleurs. `ps -o comm=` lisait
  `/proc/<pid>/comm`, alimenté par `process.title` — et Vitest renomme ses processus, donc un
  processus qui se renomme échappait au comptage. Le relevé dit désormais **d'où** il lit
  (`source`) et **combien de pids il n'a pas pu résoudre** (`nonResolus`) : un compte de 12
  dont 40 non résolus ne se lit pas comme un compte de 12 tout court.
- **`--campagne` chronomètre le calcul d'itinéraire**, du geste qui le lance jusqu'au plan de
  recharge lisible — la définition mot pour mot de la feuille de relevé mobile, pour que le
  chiffre du poste et celui du téléphone se comparent. Il relevait jusqu'ici `performance.now()`
  après le chargement de la page : **étalonné avec un retard connu de 3 000 ms sur la CI Ubuntu
  du commit `a3732db` (run 34738395197, 13/09 05 h 07 UTC), l'ancien instrument aurait publié
  599 ms là où le vrai calcul en prend 5 456.** Les six chiffres qu'il aurait produits n'auraient
  rien dit du critère des 5 s. Ces nombres étalonnent l'INSTRUMENT sur une fixture, pas le
  produit.
- **Une valeur bornée par la fenêtre d'observation ne sort plus sous le nom d'une mesure.**
  Quand la porte de sortie ne se referme pas — c'est-à-dire quand le correctif de la PR #318
  fonctionne —, la sonde écrit `dureeDeVieMs: null` et `toujoursOuverteApresMs: <N>` au lieu
  d'un nombre qui grandissait avec la patience de l'observateur.
- **L'empreinte du bundle est contrôlée APRÈS le scénario**, donc après l'import dynamique du
  panneau d'itinéraire — mesuré : ce chunk n'est cité ni dans `dist/index.html` ni dans ses
  `modulepreload`, et le navigateur ne le demande que 1 141 ms après le DÉBUT de la navigation —
  donc bien après le retour de `load` (CI du 13/09, commit `a3732db`, run 34738395197 ; l'écart
  depuis la FIN du chargement, lui, n'est pas relevé par l'instrument). La
  sonde **exige** en plus de l'avoir vu (sortie en code 5) : un contrôle qui n'a jamais vu le
  fichier n'est pas un contrôle.
- **Découvert en mesurant :** le prédicat de la porte confondait « le bouton n'existe pas » et
  « le bouton est hors du champ visible ». À 1 280 × 720, « Réessayer » est à y = 732, sous la
  ligne de flottaison. Les deux faits sont désormais relevés séparément. Le bouton n'a pas été
  déplacé : le correctif de la porte est hors périmètre de cette passe.
- **Relevé pour le CEO, pas tranché :** le délai avant la première porte de sortie vaut
  **15 025 ms** mesurés, et pendant ces quinze secondes l'écran est immobile — « Calcul de
  l'itinéraire… » à 6 ms, la ligne de lenteur à 2 513 ms, rien d'autre. Deux valeurs et leurs
  coûts dans `docs/mesure-seuil-porte.md` §14.
- **Après la revue Codex (verdict initial « NE PAS FUSIONNER ») :** les zombies ne sont plus comptés
  comme des processus résidents ; la garde refuse aussi quand la borne pessimiste
  `total + nonResolus` dépasse le plafond (1 processus reconnu et 24 pids illisibles laissaient
  partir la campagne) ; le critère exige désormais un plan **lisible à l'écran** et non seulement
  écrit ; deux assertions E2E qui pouvaient rougir sans régression ont été retirées ou rendues
  déterministes. Au second passage, quatre trous de plus ont été fermés : l'étalonnage vérifie l'égalité `dureeCalculMs = planLisibleA − departA`, la fenêtre d'observation de la porte est déterministe et lue à l'horloge de l'observateur, et le contrôle de divergence n'est plus sauté en CI.
- Nouveaux fichiers : `scripts/chrono-sonde.mjs` (verdicts purs, éprouvés dans les deux sens),
  `scripts/serveur-dist.mjs` (le serveur de la sonde, extrait pour être essayé sans navigateur),
  `tests/chrono-sonde.test.ts`, `tests/sonde-bundle.test.ts`, `tests-e2e/sonde-chrono.spec.ts`.
- **Aucune campagne n'a tourné** : la garde refuse sur ce poste (37 processus résidents relevés
  le 13/09 pour un plafond de 20, sortie en code 2). Ce qui est éprouvé, et comment, est écrit
  au §15 de `docs/mesure-seuil-porte.md`.
- **UN RELEVÉ PUBLIÉ EST RETIRÉ, et deux commandes non rejouables sont corrigées** (finition du
  13/09, constats du vérificateur). `docs/mesure-seuil-porte.md` §13 annonçait « trois relevés,
  tous rejouables » puis en publiait cinq, dont le premier — 12 637 / 10 124 / 3 059 ms pour trois
  `compterProcessus()` — n'était produit par **aucune commande** et se trouve démenti d'un facteur
  ~28 par deux mesures indépendantes (454 / 443 / 424 ms et 420 / 418 / 430 ms). Il est retiré, et
  la dérivation « × 2,4 » qu'il portait avec lui : les délais de parcours 30 000 / 45 000 ms sont
  désormais annoncés pour ce qu'ils sont, des plafonds volontairement larges, et **ce qui détecte
  une dérive est le journal, pas le plafond**. §11 citait de son côté
  `--config=playwright.contre-epreuve.config.ts`, un fichier **jamais committé** : la
  contre-épreuve du seuil des 8 000 ms a été rejouée avec la configuration du dépôt et publie sa
  séquence exacte (rouge à `sonde-chrono.spec.ts:411`, « reçu 1 516 ms, attendu ≥ 8 000 » ;
  produit restauré → `4 passed`).
- **La troisième lecture réelle de `tests/garde-processus.test.ts` publie enfin son coût.** Le
  fichier affirmait que « chaque lecture réelle publie ce qu'elle a coûté » ; celle du parcours
  « ne confond pas chrome… » lisait la table en silence, sous le délai par défaut de 5 s de
  Vitest, à 469 ms mesurés — et jusqu'à 1 946 ms machine chargée. Trois lignes `[garde]` au
  journal au lieu de deux, plafond explicite sur le parcours.

## [1.148.0] — 2026-09-13 — SEUIL-1

### La porte de sortie reste ouverte, et une campagne de mesure se refuse elle-même
- **Le défaut repris d'ITI-LENT-1 était arithmétique, pas aléatoire.** Le seuil
  d'abandon ouvrait « Réessayer » à 15 000 ms ; le plafond dur de
  `calculerItineraire` (2 × 8 000 ms + 500 ms d'attente = 16 500 ms) faisait
  rejeter la promesse 1 500 ms plus tard, et le `catch` masquait alors le
  bandeau d'abandon. **Le bouton vivait une seconde et demie.** Personne ne
  clique un bouton qui vit une seconde et demie.
- **Correctif retenu : l'ACCORD des deux mécanismes, pas la baisse du seuil.**
  Quand la porte a été ouverte pour ce calcul, l'échec de la promesse ne la
  referme plus — il **écrit dedans**. L'usager garde le message ET le geste,
  jusqu'à ce qu'il s'en serve, relance un calcul, ou efface le trajet.
  *Pourquoi pas simplement baisser le seuil* : un seuil plus bas ne donne ses
  huit secondes que dans le seul cas où le service épuise ses deux essais ; si
  le service échoue de lui-même à 8,2 s, la soustraction redevient courte et le
  défaut revient, invisible. Ici la durée de vie du bouton n'est plus une
  soustraction entre deux constantes étrangères l'une à l'autre : elle est une
  propriété de l'écran. Le seuil d'abandon reste à 15 000 ms — le faire
  descendre est une question de produit (délai avant la première porte de
  sortie), distincte, et non tranchée ici.
- **La sonde de mesure refuse désormais de mesurer sur une machine chargée**
  (`scripts/garde-processus.mjs`, `scripts/sonde-porte-sortie.mjs`). Elle compte
  les processus `node` et `chrome` au début et à la fin, journalise les deux,
  signale une campagne dont le compte de fin dérive, et **sort en erreur
  (code 2) au-delà de 20 processus résidents**. Règle du CEO du 13/09,
  implantée dans l'outil plutôt que confiée à la mémoire.
- **⚠️ AUCUNE MESURE EN NAVIGATEUR N'A PU ÊTRE PRISE CE JOUR.** La garde a
  rejeté la campagne : **30 processus résidents pour un plafond de 20**, machine
  au repos, aucune autre mission en cours. L'application de bureau Codex en
  occupe **16 à elle seule**. **Le critère des 5 secondes n'est donc ni tenu ni
  non tenu : il n'est pas mesuré**, et la durée de vie du bouton n'est pas
  chronométrée — seulement rendue structurellement non bornée par le code, ce
  qui n'est pas la même chose. Tout est écrit dans `docs/mesure-seuil-porte.md`,
  §5 pour le refus et §7 pour ce que cela ne prouve pas.
- 27 tests (7 sur l'accord, contre-épreuve faite deux fois ; 20 sur la garde,
  éprouvée des DEUX côtés du seuil — refus à 21, acceptation à 20 pile).
  1 708 tests verts.
  Bundle : +0,04 Ko gzip (125,45 → 125,62 Ko / 40,57 → 40,61 Ko gzip, mesuré).
- **Revue Codex (BLOQUANT, corrigé)** : quatre constats, tous fondés. Le comptage
  de processus n'appelait que `tasklist`, absent de la CI Ubuntu — le test de
  comptage y aurait rougi à chaque exécution (corrigé, `ps` hors Windows) ; les
  sélecteurs de la sonde n'existaient pas dans le panneau (réécrits d'après le
  scénario E2E) ; une dérive incalculable était déclarée « tolérable »
  (`NaN > 3` vaut false — corrigé, elle est suspecte) ; et la contre-épreuve de
  régression dépendait de l'indentation (elle compte désormais les fermetures
  au lieu de les filtrer). **Second passage : BLOQUANT, corrigé aussi** — le
  comptage strict ratait tout le Chromium de Playwright (`chrome-headless`,
  `headless_shell`), donc 24 navigateurs se comptaient pour zéro ; et la
  contre-épreuve acceptait encore la fermeture placée APRÈS le bloc `else`.
  **Troisième passage : BLOQUANT, corrigé aussi** — sous Windows le comptage
  interrogeait `tasklist` par nom exact, donc `chrome-headless.exe` restait
  invisible ; et la reconnaissance par préfixe comptait `chromedriver` et
  `nodemon`. Le comptage lit désormais toute la table une fois et filtre sur
  une **liste explicite de noms exacts**, la même sur les deux systèmes.
  **Quatrième passage : un dernier constat** — la liste exacte ne voyait pas les
  processus auxiliaires du navigateur sous macOS (« Chromium Helper
  (Renderer) »), soit 24 processus par navigateur à 24 onglets ; le rôle entre
  parenthèses est désormais retiré avant comparaison. Aucune fuite de
  `#abandonAnnonce` trouvée aux quatre passages.
- **Deux chiffres faux corrigés** dans le CHANGELOG d'ITI-LENT-1 : le ratio
  « sept fois » (2 500 / 380 = 6,58, soit six fois et demie — corrigé aussi dans
  le commentaire du code et dans `docs/mesure-itineraire-lent.md`), et une
  taille de bundle périmée (125,34 Ko était la valeur d'AVANT le correctif de la
  revue Codex du 12/09).

## [1.147.0] — 2026-09-13 — STAGING-1

### Une URL de prévisualisation qui porte `staging`
- **Le motif, mot pour mot (CEO, 13/09)** : « Sans elle je ne peux pas tester
  en conditions réelles ni faire tester par les testeurs AFUVE. » Trois choses
  en dépendaient : la mesure sur téléphone réel, les quatre testeurs de
  l'AFUVE, et la répétition du stand du Mondial de l'Auto.
- **Un workflow `previsualisation.yml`** : chaque poussée sur `staging` relance
  lint, tests unitaires, construction en mode prévisualisation, puis envoie le
  `dist/` à un projet Cloudflare Pages (téléversement direct — Cloudflare ne
  construit rien) qui sert `maps-staging.pages.dev`. La **production ne
  bouge pas** : `deploiement.yml` et GitHub Pages sont inchangés.
- **La préversion se DIT.** Liseré ambre sur les quatre bords avec la mention
  « PRÉVISUALISATION — ce site n'est pas la production », titre d'onglet
  préfixé, application installée renommée « Maps préviz », attribut
  `data-environnement` sur `<html>`. Posé dans le HTML à la construction, donc
  visible avant le bundle et même sans lui ; `pointer-events: none`, donc
  jamais un clic intercepté. Un retour de testeur qui croit être en production
  est un retour perdu — c'est cela qu'on achète.
- **Pas d'indexation, par trois moyens et non par un** : `robots.txt` en
  `Disallow: /`, en-tête `X-Robots-Tag: noindex, nofollow, noarchive` via le
  fichier `_headers`, et balise `<meta name="robots">` dans chaque page. Le
  fichier seul ne suffit pas si un lien fuite ; l'en-tête couvre aussi les URL
  `*.pages.dev`. `CNAME` et `sitemap.xml` sortent du `dist/` de préversion.
- **Une porte avant le déploiement** (`scripts/verifier-previsualisation.mjs`)
  relit le dossier réellement construit et refuse de livrer s'il manque une
  seule marque sur une seule des huit pages. Contre-épreuve refaite après la
  fusion de `staging` : le même script rejette le `dist/` de production avec
  **85 griefs**, code 1 — 10 par page (8 pages) plus 5 sur les fichiers de
  socle. Le chiffre suit le nombre de pages : il ne se compare qu'à un relevé
  fait sur le MÊME dossier.
- **Deux revues Codex ont trouvé dix façons de franchir la porte.** Toutes de la
  même famille : elle cherchait des CHAÎNES là où il fallait lire une STRUCTURE.
  Un `X-Robots-Tag` en commentaire, sous `/prive/*`, sous le domaine d'un tiers,
  adressé au seul Bingbot, ou détaché plus bas par `! X-Robots-Tag`. Un
  `Disallow: /` réservé à un robot, ou annulé par un groupe `Googlebot: Allow: /`
  placé après. Un bandeau éteint par une seconde règle CSS ou par un
  `display : none` avec des espaces. Une page dans un sous-dossier. Un lien de
  feuille qui ne résout nulle part. La porte lit désormais les groupes, les
  blocs, toutes les règles d'un sélecteur, et suit les liens jusqu'au fichier.
  Cent-sept tests la mettent à l'épreuve (`tests/porte-previsualisation.test.ts`),
  et son témoin « conforme » est bâti avec les constantes de production, pas
  écrit à la main pour la circonstance.
- **LE SEUIL QUI SE CONTOURNAIT D'UN CARACTÈRE, FERMÉ** (vérificateur
  indépendant, 13/09). La porte refusait le ZÉRO : `border: 0`, `font-size: 0`.
  Un chiffre de plus la franchissait. Mesuré, pas supposé : sur le `dist/` de
  préversion réellement construit, augmenté de `border: 0.1px` et
  `font-size: 0.1px`, la porte d'avant sortait en **code 0** en imprimant
  « liseré de 0.1 px solid #ffb300, cadre inerte, pastille à 0.1 px » puis
  « Préversion conforme : peut être déployé ». C'est le défaut de la sonde
  d'origine, décalé d'un chiffre.
  **Le plancher n'est pas un nombre choisi** : ce sont les valeurs que la
  feuille de référence écrit (4 px de liseré, 13 px de pastille), et un test
  rougit si l'une des deux bouge sans l'autre — elles ne peuvent plus diverger
  en silence. Une épaisseur dans une unité que la porte ne sait pas convertir
  est refusée plutôt que comparée à tort (`0.5em` vaut 8 px, pas 0,5). Une
  boîte sous le pixel est traitée comme une boîte nulle. Sur la même sonde, la
  porte sort désormais en **code 1**, deux griefs chiffrés.
- **LA LISTE DES TROUS SE DISAIT EXHAUSTIVE ET NE L'ÉTAIT PAS** (vérificateur
  indépendant, 13/09). La porte nommait « les deux endroits où elle reste
  lâche » — `opacity`, `text-indent` — et donnait cette liste pour complète. Il
  en manquait un TROISIÈME de la même famille : **la mise à l'échelle n'était
  refusée qu'à zéro exact**, si bien que `transform: scale(0.0001)` franchissait
  la porte, qui imprimait alors « cadre visible et pastille visible ». C'est mot
  pour mot le défaut « un caractère de plus » que le liseré et la pastille
  venaient de payer, laissé intact une ligne plus bas. Une liste de trous qui se
  dit exhaustive sans l'être rend la porte décorative : on la croit sur parole.
  **La liste a donc été refaite par SONDE et non par lecture** — chaque façon
  d'éteindre le bandeau ajoutée à la feuille réellement servie, la porte
  relancée — **et deux fois plutôt qu'une**, parce que la première passe s'est
  trompée : elle refermait l'échelle sous `transform: scale` et sous `scale` en
  la laissant ouverte sous `zoom`, qui est la même chose sous un autre nom. Un
  trou refermé sous un nom et laissé ouvert sous un autre n'est pas refermé.
  Au total **dix-sept familles** de franchissement : douze refermées ici, cinq
  déclarées et tenues par des tests.
  **Refermées, chacune avec son test** : le plancher d'échelle — `transform:
  scale`, la propriété `scale` et `zoom` — et c'est l'identité, pas un nombre
  choisi, puisque la porte refuse déjà un marquage plus petit que la
  référence ; les transformations qu'elle ne sait pas évaluer (`matrix`,
  `rotateY`, `perspective`) et la propriété `rotate` hors du plan ;
  `display: contents`, qui ne fabrique aucune boîte et n'a donc aucun liseré à
  peindre ; les découpes, masques, filtres et `border-image` —
  `clip-path: inset(50%)`, `circle(0)`, `url(#vide)`, `mask`,
  `filter: opacity(0)` — désormais refusés en bloc plutôt qu'énumérés, parce que
  la porte lit du texte et ne saurait pas dire ce qu'il en reste de peint ;
  `all: unset`, qui efface les déclarations mêmes sur lesquelles elle s'appuie ;
  `-webkit-text-fill-color: transparent`, qui peint le glyphe à la place de
  `color` ; et un interligne qui rogne le texte de la pastille
  (`line-height: 0`), alors que la porte annonçait ses 13 px.
  **Ce qui reste lâche, et ce n'est pas deux mais CINQ** : une opacité presque
  nulle (`0.05`), un `text-indent` au-dessus de −1000 px, la géométrie de la
  boîte — déplacement hors écran et reflux (`translateX(-99999px)`, la propriété
  `translate`, `left: -9999px`, `top: 100vh`, `inset: 100%`, `position: static`,
  `contain`) —, l'empilement (`z-index: -1`, ou une autre feuille qui peindrait
  par-dessus), et une boîte entre le pixel et la référence (`width: 1px`). Les
  refermer demanderait de connaître la fenêtre du visiteur, de composer toutes
  les feuilles et de les peindre : la porte lit du texte. **Ce que ces
  déclarations font vraiment à l'écran n'a pas été mesuré** — la sonde dit
  seulement que la porte les laisse passer, et c'est déjà assez pour l'écrire.
  Ces cinq-là ne sont pas seulement écrits : **cinq tests affirment qu'ils
  passent**, et un sixième relit la liste en tête du script. Si quelqu'un en
  referme un sans mettre la liste à jour, la CI rougit et le lui demande — ce
  qui est arrivé pendant l'écriture de ce correctif, et a servi.
- **Deux trous de sécurité dans le workflow, fermés.** `workflow_dispatch`
  laissait publier **n'importe quelle branche** sous `--branch=staging` : une
  garde de branche est maintenant la toute première étape, avant le `checkout`.
  Et cette garde interpolait `github.ref` dans un script shell — une branche
  nommée `feat/";exit 0;#` la faisait réussir ; le nom passe désormais par une
  variable d'environnement, où il reste une donnée. Le jeton Cloudflare, lui,
  n'est plus posé au niveau du job : il n'entre que dans les deux étapes qui en
  ont besoin. Réduction d'exposition, pas isolation — c'est écrit tel quel dans
  le workflow.
- **Une limite, écrite plutôt que tue** : `Disallow: /` empêche un moteur de
  LIRE le `noindex` qu'on lui destine. Un lien fuité peut donc encore produire
  un résultat nu, sans titre. On garde les deux (c'est la consigne, et certains
  robots ignorent `robots.txt`), et `docs/DEPLOIEMENT.md` §3 dit pourquoi le
  seul verrou qui fermerait vraiment — une porte Cloudflare Access — n'est PAS
  posable sur un `*.pages.dev`, et à quelle condition il le redeviendrait.
- **La contrainte 2 du `CLAUDE.md` est complétée dans le même commit**, pas
  contournée : elle dit désormais ce qui vaut pour la production et ce qui est
  ouvert pour la seule prévisualisation, et ce que l'ouverture ne couvre pas.
  Une règle qu'on contourne en silence se retourne contre nous au premier agent
  qui la fait respecter correctement.
- **Ce qui reste à faire, et qui n'appartient pas aux agents** : créer le
  projet Cloudflare `maps-staging` avec `--production-branch=staging`, et
  déposer le jeton. **Deux gestes, plus trois** — le DNS a disparu avec le
  changement de cible. Ils sont écrits prêts à exécuter dans
  `docs/DEPLOIEMENT.md`, dans l'ordre, avec ce qui se passe si l'un manque.
  Tant qu'ils ne sont pas faits, le workflow construit, vérifie, et **reste
  vert** en disant qu'il n'a rien déployé.

### Correction de cible du 13/09 (même version, avant fusion)
- **La cible devient `maps-staging.pages.dev`.** Un certificat générique
  `*.infonovice.fr` couvre `maps.infonovice.fr` mais pas ce qui serait un cran
  plus bas : le sous-domaine de deuxième niveau visé d'abord était donc
  inatteignable en HTTPS sans certificat dédié, chez OVH comme dans le SSL
  universel de Cloudflare. Le projet Cloudflare s'appelle désormais
  `maps-staging` — **c'est le nom du projet qui fabrique l'adresse** — et sa
  **branche de production doit être `staging`**, faute de quoi chaque envoi
  devient une préversion Cloudflare et l'adresse reste figée. Le domaine
  personnalisé `maps-staging.infonovice.fr` est **reporté** : sa procédure est
  écrite au §4 bis de `docs/DEPLOIEMENT.md` et n'est pas active.
- **La porte lisait la présence d'une déclaration, pas sa valeur.** Un
  `border: 0 solid #FFB300` et un `font-size: 0` la faisaient sortir en code 0
  — et elle imprimait alors « cadre visible et pastille visible ». Le code
  livré était correct : c'est la garde qui mentait, et une garde qui affirme ce
  qu'elle n'a pas vérifié est pire qu'une absence de garde. Elle lit désormais
  des NOMBRES : épaisseur du liseré (raccourci `border` compris, `!important`
  compris, un seul côté à zéro suffit), `border-style: none|hidden`, liseré
  transparent, taille de police (y compris celle cachée dans le raccourci
  `font`), texte de la couleur du fond (`#FFB300` et `rgb(255,179,0)` sont
  comparés comme des couleurs, pas comme des chaînes), et huit autres façons de
  disparaître — `scale(0)`, boîte de taille nulle, `clip-path: inset(100%)`,
  `visibility: collapse`, `text-indent` hors champ… La sonde du vérificateur
  est devenue un test.
- **La préversion se disait production quand on partageait son lien.** Chaque
  page portait `<link rel="canonical">` et `og:url` vers
  `maps.infonovice.fr`, plus un bloc JSON-LD de production : un testeur AFUVE
  qui collait l'URL de préversion dans une messagerie produisait une vignette
  annonçant le site de production. La construction de préversion retire
  désormais le `canonical`, l'`og:url` et le JSON-LD, et préfixe `og:title` et
  `og:site_name`. La porte refuse un `dist/` où l'un d'eux subsisterait.
- **Le poids d'`index.html` est corrigé** : 9 171 octets en préversion contre
  10 169 en production (−998), mesuré par `wc -c`. Le rapport du cycle annonçait
  10 750 (+581) ; le chiffre juste avant le retrait des métadonnées était
  10 514 (+345).
## [1.146.0] — 2026-09-13 — WIKIMEDIA-0

### Wikimedia sort de Maps gratuit — Decision D3 du CEO (11/09), appliquée
- **Les trois hôtes sont sortis de la CSP d'`index.html`** :
  `upload.wikimedia.org` (`img-src`), `query.wikidata.org` et
  `commons.wikimedia.org` (`connect-src`). La `connect-src` passe de 19 à 17
  hôtes déclarés, l'`img-src` de 3 à 2. C'est le point qui manquait : la
  décision datait du 11/09 et les trois hôtes étaient encore en production le
  12/09 à 22 h 11 UTC.
- **Le code est parti avec** : `src/lib/photos-monuments.ts` supprimé,
  et dans `src/carte/fiche-lieu.ts` l'import, le champ `#photoEnCours`, la
  `<figure class="fb-photo">` et la méthode `#chargerPhoto`. Le crédit sous
  l'image (`figcaption.fb-photo-credit`, « auteur — licence · Wikimedia
  Commons ») disparaît avec elle, ainsi que le bloc `PHOTO-1` de
  `src/styles/carte.css`.
- **AUCUN EMPLACEMENT RÉSERVÉ NE RESTE.** Avant, une fiche sans photo portait
  quand même une `<figure hidden>` : un cadre qui attendait. Mesuré au
  viewport 1280×720, la boîte de la fiche est **identique au pixel** avant et
  après — cadre `.fb` 360 × 455,89 px, corps qui ne défile pas (403 / 403),
  gouttières inchangées (10 / 9,99 px), ordonnées des quatre blocs
  identiques. Ce qui change : un nœud de moins, et **zéro requête** vers
  Wikimedia contre une avant (`query.wikidata.org`).
- **La fiche illustrée débordait**, elle : 652 px de contenu pour 451 px de
  fenêtre, plafonnée à 504 px. Sans photo, la fiche tient entière.
- **Deux portes anti-retour** dans `tests/csp-connect-src.test.ts` : aucun
  hôte `wikimedia`/`wikidata`/`wikipedia` dans la CSP, aucun dans `src/`.
  Contre-épreuve faite — réintroduire `upload.wikimedia.org` dans `img-src`
  fait rougir le test.
- **Le parcours E2E `PHOTO-1` devient `PHOTO-0`** : il n'affirme plus que la
  photo arrive, il affirme que **rien ne part**. Il ÉCOUTE le réseau sans y
  répondre (`page.on('request')`), vérifie qu'aucun nœud `.fb-photo` n'existe,
  et mesure les trous entre blocs du corps de fiche.
- **PHOTO-0 écoute aussi les VIOLATIONS DE CSP** — défaut relevé par Codex le
  13/09 : un appel réintroduit vers un hôte absent de la CSP est bloqué par le
  navigateur AVANT d'être émis, donc `page.on('request')` ne voit rien et le
  test resterait vert. Contre-épreuve faite : un `fetch` vers
  `query.wikidata.org` glissé dans `ouvrir()` laisse le compteur réseau à zéro
  et fait échouer la nouvelle assertion (`tentatives bloquées par la CSP :
  https://query.wikidata.org/sparql?q=1`).
- **Ce que l'usager perd, et la phrase qui le dit** : la photographie en tête
  de la fiche d'un monument classé. Le reste ne bouge pas — titre, commune,
  siècle, statut, notice officielle `pop.culture.gouv.fr`, bouton
  d'itinéraire. La phrase pour le stand et les cinq conditions d'un retour par
  Panoramax (37 %, mesuré le 11/09/2026) sont dans `docs/apis.md`, §5.
- **Les DEUX variantes de la phrase du stand disent maintenant la même chose,
  et la même chose que la page servie.** La variante courte promettait encore
  « à une exception près… la météo », alors que
  `https://maps.infonovice.fr/a-propos.html`, telle qu'elle est servie le
  13/09/2026, porte `<h2>Première exception : la météo</h2>` **et**
  `<h2>Seconde exception : les photos des monuments</h2>` — `a-propos.html`
  l. 164, fichier identique sur `origin/main`, `origin/staging` et cette
  branche. Les deux variantes **nomment** désormais les deux exceptions au lieu
  d'en promettre une seule ; **la courte y ajoute le décompte** (**15 hôtes en
  `.fr` sur les 18 de la CSP servie**), la longue n'en porte aucun. Elle dit
  « déclare pouvoir appeler », et non « interroge » : la CSP autorise, elle
  ne prouve pas qu'une session les contacte tous. Documentation seule : aucun code, aucun test touché.
- **Non fait, et dit** : `a-propos.html` décrit encore la « seconde
  exception » Wikimedia (l. 166 et 171). Cette page fait l'objet d'une
  décision CEO ouverte et sort du périmètre de la tâche — la page annonce
  donc une fonction que l'application n'a plus.

## [1.145.0] — 2026-09-13 — TERRAIN-2

### Le panneau de guidage se lit : jamais d'identifiant brut, jamais plus de deux lignes
- **Le défaut vient d'un usager, pas d'un test.** Armelin, son téléphone en
  main le 11/09 : « un identifiant brut s'affiche à l'écran », et « un texte
  long déborde du cadre ».
- **(a) La règle de lisibilité est une fonction pure** — `src/lib/nom-lisible.ts`,
  et non une rustine dans le rendu : le cartouche a déjà déménagé deux fois
  depuis le 29/08, une rustine serait partie avec lui. Elle reconnaît ce
  qu'aucun nom de ville ni de rue ne prend pour forme : élément OSM
  (`way/123456789`, `n48219`), souligné des valeurs techniques
  (`motorway_junction`), clé en tête (`osm:name`, `ref=A4`), suite de cinq
  chiffres, code d'un seul tenant en capitales (`FR75056`), valeurs qui disent
  l'absence (`noname`, `FIXME`). **Elle penche du côté de l'affichage** :
  « CHU », « RN7 », « Marseille : port » restent lisibles — effacer un vrai
  nom par excès de prudence serait le défaut inverse.
- **Quand rien de lisible ne reste, la ligne secondaire ne paraît pas.**
  L'instruction et les numéros de route suffisent : mieux vaut moins
  d'information qu'une information illisible. C'est déjà la règle de SORTIE-1.
- **(b) Deux lignes au maximum** — `src/carte/tenir-en-lignes.ts`. Dans cet
  ordre, et l'ordre n'est pas un détail : **on réduit la police par paliers**
  (1 · 0,92 · 0,84 · 0,76 · 0,68 · 0,6), **puis seulement on coupe à
  l'ellipse**. Une instruction de navigation coupée est une instruction
  fausse ; une instruction plus petite reste juste. On ne descend pas sous
  60 % — en dessous, on ne lit plus au volant.
- **Des observateurs, pas un appel derrière chaque écriture** : le texte du
  cartouche s'écrit depuis quatre endroits du bandeau, et un cinquième
  viendra. La mutation observée est le TEXTE (pas les attributs) et le
  redimensionnement est filtré sur la LARGEUR du cadre : ni l'un ni l'autre
  ne peut boucler sur notre propre réglage.
- **La ligne secondaire n'est plus en `nowrap`** : elle perdait tout sauf son
  premier mot sur un panneau qui en portait deux lignes.
- **Mesuré, pas regardé.** Viewport 360 px, boîte englobante relevée dans le
  navigateur : « À l'embranchement, restez légèrement à droite vers A4/E54 »
  passe de **3 lignes** (avant) à **2 lignes** à 17,48 px, rendue
  ENTIÈREMENT — `scrollWidth` 286 = `clientWidth` 286, aucune ellipse.
- **Trois défauts relevés par la revue Codex, et corrigés** :
  1. la règle effaçait « Impasse des 10000 Martyrs Pinet » — une voie réelle
     d'Eyzin-Pinet (38). Un nom en PLUSIEURS MOTS est une phrase, pas un
     identifiant : on y tolère désormais les nombres qu'un nom de voie porte
     réellement (une date, un code postal) et l'on ne se méfie qu'au-delà de
     **sept** chiffres, longueur qu'aucun nom de lieu ne prend et que toute
     clé technique dépasse. Un mot SEUL reste jugé à cinq ;
  1bis. le seuil plus souple laissait alors passer « OSM way 482190 » — les
     motifs d'élément OSM étaient ancrés en début de chaîne. Un motif les
     reconnaît désormais AU MILIEU d'une phrase, à trois chiffres collés au
     mot : « Rue de la Relation » reste un nom, « OSM node 48219 » non ;
  2. les observateurs n'étaient jamais coupés au retrait du composant. Un
     `disconnectedCallback` les coupe, et `connectedCallback` les repose même
     lorsque le balisage existe déjà — sans quoi le texte cesserait de tenir
     en deux lignes après un déplacement dans le DOM.
- 51 tests unitaires pour la règle de détection et le comptage de lignes
  (nom lisible, identifiant brut, chaîne vide), 4 parcours à 360 px.

### Reprise du 13/09 — la CI était ROUGE, et le défaut du CEO toujours à l'écran

- **La CI de la PR #320 était rouge, et le rapport l'annonçait « pending ».**
  Trois exécutions échouées (34732882937, 34733355972, 34733581014), toutes sur
  le même parcours : « UNE LIGNE SECONDAIRE INTERMINABLE » mesurait **3 lignes**
  là où deux étaient promises.
- **La mesure comptait le CONTENU, pas la BOÎTE.** `mesurer()` divisait
  `scrollHeight` par l'interligne. Dès qu'un texte est coupé — ce que la règle
  prévoit en dernier recours — `scrollHeight` garde la hauteur du texte ENTIER :
  la boîte peinte tenait en deux lignes, la mesure en annonçait trois. Sur ce
  poste, la police est plus étroite, les paliers suffisaient, la coupe n'était
  jamais atteinte et le parcours était vert ; sur le runner Linux, non.
  Les DEUX hauteurs sont désormais relevées, et aucune n'est lâchée : la boîte
  peinte doit tenir en deux lignes, **et** tout écart entre les deux doit être
  une coupe VOULUE — jamais un débordement qu'on n'aurait pas vu.
- **Le dernier recours ne reposait sur rien de garanti.** `.texte-coupe` déclare
  `display:-webkit-box` pour obtenir `-webkit-line-clamp`, mais `.bg-destination`
  est un **item flex** de `.bg-cartouche` : le mode de boîte d'un item flex est
  blockifié. **Mesuré dans le navigateur le 13/09 : `display` calculé =
  `flow-root`**, jamais `-webkit-box`. Une règle CSS écrite n'est pas une règle
  CSS active. La garantie des deux lignes est donc posée en **pixels mesurés** —
  `tenir-en-lignes.ts` écrit `max-height = 2 × interligne` au moment où il pose la
  coupe (relevé : `22.50px` pour un interligne de `11.25px`). Elle ne dépend plus
  d'aucun mode de boîte ni d'aucun moteur. Le clamp reste pour les trois points.
- **`nomsLisibles()` n'était branché qu'à UN endroit** — `.bg-destination`.
  Trois autres chemins menaient le même champ jusqu'à l'usager, et le défaut
  qu'Armelin a vu passait par le premier :
  1. **`.bg-voie`**, la voie courante en bas du bandeau, recevait `e.etape.voie`
     sans filtre ;
  2. **la VOIX** — `phraseAnnonce` disait « vers … » avec l'identifiant. **Un
     identifiant prononcé est pire qu'affiché : on ne le masque pas d'un doigt.**
     Le filtre est posé DANS la formulation, pas chez l'appelant, pour qu'un
     appelant à venir ne puisse pas l'oublier ;
  3. **la feuille de route imprimable** (`panneau-itineraire.ts`) écrivait la
     même donnée noir sur blanc. Une feuille s'emporte : l'identifiant y vit plus
     longtemps qu'à l'écran.
- **Un numéro de route est un NOM** — `voieLisible()`. Filtrer le champ « voie »
  avec la règle des noms de LIEU aurait effacé « A6 », « N7 », « D606 » : on
  aurait réparé le défaut en supprimant l'information. La seconde règle garde les
  numéros à leur forme courte (une lettre de réseau, au plus quatre chiffres) et
  ferme au passage un trou que `classeRoute` seule laissait ouvert : « n48219 »,
  forme courte d'un nœud OSM, passait pour une nationale et s'affichait en
  cartouche rouge.
- **Trois constats de la revue Codex du 13/09, tous corrigés — le verdict était
  bloquant, et il avait raison** :
  1. *(bloquant)* le contrôle de débordement excusait la hauteur dès que la
     CLASSE `texte-coupe` était posée. **Une classe posée ne prouve pas que le
     navigateur cache quoi que ce soit** — c'est exactement l'erreur qu'on venait
     de réparer, commise une seconde fois. Le parcours lit désormais
     `overflow-y` CALCULÉ : sans écrêtage réel, le débordement est un défaut ;
  2. l'exception des numéros de route repêchée sur la seule FORME laissait
     repasser « n4821 » — forme courte d'un nœud OSM à QUATRE chiffres, la
     taille exacte d'un numéro de route. `motifIdentifiant()` nomme désormais la
     règle déclenchée, et l'exception ne lève que « ressemble à un code »,
     jamais « est un élément OpenStreetMap » ;
  3. le repli de la voie visée sur la voie COURANTE se déclenchait aussi quand
     la voie visée était ILLISIBLE : le panneau affichait alors l'écusson de la
     route qu'on QUITTE comme celui de la route à PRENDRE. Le repli ne vaut plus
     que pour un champ absent ; une voie visée illisible fait taire l'écusson.
- **Trois constats de plus à la seconde revue Codex, corrigés aussi** :
  1. *(bloquant)* le parcours du critère promettait « la phrase rendue
     ENTIÈREMENT », et ne vérifiait que le DOM. **Être dans le DOM n'est pas
     être à l'écran** : `.bg-instruction` hérite d'un `overflow:hidden`, une
     troisième ligne écrêtée aurait la même hauteur peinte qu'une phrase qui
     tient. La preuve est désormais l'ÉGALITÉ des deux hauteurs, et le même
     contrôle s'applique à la ligne secondaire hors coupe ;
  2. **la casse faisait passer une clé technique**. Le libellé de voie est
     capitalisé avant d'atteindre la règle — **mesuré : `versEtapes` rend
     « Osm:name » pour un champ `osm:name`** — et le motif, ancré sur une
     minuscule, ne le voyait plus. Il traversait alors les quatre sorties,
     voix comprise. Le motif ne dépend plus de la casse ;
  3. **absent n'est pas vide** : `versEtapes` rend toujours le champ `voie`,
     parfois à vide. Le repli sur la voie courante, resserré au premier tour,
     se déclenchait encore sur une chaîne vide — et affichait l'écusson de la
     route quittée pour une manœuvre vers une voie sans nom. Il ne vaut plus
     que pour un champ MANQUANT.
- **Troisième tour de revue Codex, trois constats de plus** :
  1. *(bloquant)* **compter des lignes ARRONDIES ne prouve pas qu'il ne manque
     rien.** Interligne 20 px, contenu 40, boîte 36 : deux lignes de chaque
     côté, et quatre pixels cachés. La preuve est désormais l'inégalité en
     PIXELS (`scrollHeight ≤ clientHeight + 1`), c'est-à-dire exactement
     l'assertion d'origine — restituée, et levée seulement quand un plafond
     est RÉELLEMENT posé : deux propriétés calculées, `max-height` ≠ `none`
     ET `overflow-y` écrêtant. Aucune PREUVE GÉOMÉTRIQUE ne s'appuie plus
     sur une classe — la classe ne sert qu'à dire que le mécanisme s'est
     déclenché, plus à dire qu'il a marché ;
  2. **la casse laissait encore passer un code** : le motif des codes d'un
     seul tenant était en capitales seules, et **mesuré, un champ « AB12 »
     rend « Ab12 »** après mise en forme du libellé — la voix disait
     « vers Ab12 ». Le motif ignore la casse ; les lettres accentuées en
     restent dehors, « Évry75 » est un nom mal saisi, pas un code ;
  3. **un arbitrage assumé, et épinglé par un test** : une lettre de réseau
     suivie de quatre chiffres SANS séparateur a deux lectures — « N1004 »,
     une nationale, et « n4821 », la forme courte d'un nœud OSM. La casse les
     distinguerait, mais elle est perdue en amont (mesuré : `libelleVoie`
     capitalise). **On choisit le silence sur cette forme** : afficher un
     identifiant est le défaut qu'Armelin a vu, taire un nom de route est une
     information en moins. Les formes non équivoques sont gardées — « N 1004 »,
     « RN1004 », « D1004 ». Ce test-là existe pour que l'arbitrage se renverse
     par une décision, pas par accident.
- **Aucune assertion n'a été affaiblie pour obtenir du vert** : neuf parcours à 360 px
  et quatre-vingts tests unitaires ajoutés, dont un parcours qui FORCE le
  dernier recours sur toute police (un texte qui ne tient sur aucune) et affirme,
  dans le navigateur, que le plafond est bien posé et que la boîte peinte tient.

### Finition du 13/09 — trois des quatre chemins n'avaient pas de garde capable de rougir

- **LA CONTRE-ÉPREUVE, REJOUÉE ICI, ET SON COMPTE ENFIN PUBLIÉ PARCOURS PAR
  PARCOURS.** Le récit précédent disait « 4 rouges sur 9, 5 verts » sans dire
  LESQUELS, et ce silence le rendait illisible : « cinq parcours restaient
  verts » et « trois des quatre chemins sans garde » semblaient se contredire.
  Ils ne se contredisent pas, et voici pourquoi. Les trois sources remises dans
  leur état d'avant (`bandeau-guidage.ts`, `panneau-itineraire.ts`,
  `annonces.ts`), `dist/` reconstruit, les NEUF parcours d'alors : **4 rouges,
  5 verts** — le compte est reproduit à l'identique. Et parmi les cinq verts,
  **trois sont des contre-épreuves dont le métier EST de rester vertes**
  (« un nom de voie LISIBLE s'affiche », « la voie courante lisible s'affiche »,
  « D606 reste affiché » : l'ancien code n'effaçait rien, il affichait trop),
  tandis que **deux étaient des gardes qui auraient dû rougir et ne le
  pouvaient pas** — `.bg-voie` et la voie visée illisible. Un seul des quatre
  chemins était donc réellement gardé. **Un test qui ne peut pas rougir ne
  protège rien**, et il fait croire au suivant que le défaut est couvert.
- **LA CAUSE, MESURÉE ET NON DÉDUITE : on affirmait sur la forme BRUTE, le
  navigateur peint la forme MISE EN FORME.** `libelleVoie` capitalise avant
  tout affichage : sondé le 13/09 sur le build d'avant, `.bg-voie` peignait
  `Tronrout0000000352788241` pendant que le parcours cherchait
  `TRONROUT0000000352788241` — et passait. Les assertions jugent désormais le
  texte PEINT, sans égard à la casse, et refusent en plus toute suite de cinq
  chiffres ou plus : aucun panneau de direction n'en porte.
- **Deux chemins sur quatre n'avaient AUCUN parcours** — ils n'étaient tenus
  que par des tests unitaires, qui ne disent rien de ce qui sort à l'écran :
  1. **la VOIX** : `voix.spec.ts` affirme qu'aucun identifiant ne part à la
     synthèse, **et** que la manœuvre elle-même est toujours dite — sans cette
     seconde moitié, on aurait tenu la première en coupant la voix ;
  2. **la feuille de route imprimable** : la liste imprimée ne porte plus
     d'identifiant, **et** nomme toujours les voies lisibles.
- **LES QUATRE CHEMINS SAVENT ROUGIR, ET LE COMPTE EST REFAIT SUR LA SUITE
  ENTIÈRE.** Mêmes sources d'avant, mais les 22 parcours d'aujourd'hui :
  **8 rouges, 14 verts.** Les quatre chemins y sont, chacun par son parcours —
  `.bg-destination` (`guidage-lisible.spec.ts:324`), `.bg-voie` (`:355`), la
  VOIX (`voix.spec.ts:285`), la feuille imprimable (`:488`) — et les quatre
  rougissent en citant le texte réellement peint ou dit
  (`Tournez à droite — Tronrout0000000352788241` sur la feuille,
  `Dans 400 mètres, tournez à droite, vers Tronrout0000000352788241` à la voix).
  Les 14 verts sont les trois contre-épreuves d'affichage et les onze AUTRES
  parcours de `voix.spec.ts`, que rien dans ces trois sources ne touche.
  Sources restaurées, `dist/` reconstruit : **22 parcours verts sur 22.**
- **ET LA GARDE DE LA MANŒUVRE ÉTAIT TAUTOLOGIQUE — elle ne pouvait pas
  rougir.** `voix.spec.ts` ATTENDAIT « tournez à droite », puis AFFIRMAIT
  « tournez à droite » : l'attente sondait le texte même que l'assertion
  vérifie. Rejoué ici avec la mutation exacte du vérificateur — `right:
  'tournez à droite'` remplacé par `'prenez la sortie de droite'` dans
  `src/lib/annonces.ts` — l'échec tombait sur le SONDAGE (« Timeout 10000ms
  exceeded while waiting on the predicate »), jamais sur l'assertion, qui
  n'était pas même atteinte. L'attente porte désormais sur la DISTANCE de
  l'annonce — « Dans 400 mètres, » vient de `distanceDite()`, pas de la table
  des manœuvres — et la même mutation fait maintenant rougir l'assertion
  elle-même, qui cite ce que la voix a réellement dit : « Guidage vocal
  activé… | Dans 400 mètres, prenez la sortie de droite ». **L'assertion n'a
  pas été touchée** : seule la façon d'attendre a changé, et ce qu'elle garantit
  est inchangé — la manœuvre doit être DITE, et dite avec les mots de la route.
  **Les deux moitiés savent rougir, et c'est mesuré.** Seconde mutation, la ligne
  `right:` RETIRÉE de `MOTS` — la phrase devient vide, donc silence : c'est
  l'attente qui rougit alors, en disant pourquoi (« aucune annonce de manœuvre
  à 400 m n'est partie »). Une garde qui sait rougir des deux côtés ne peut plus
  être tenue par accident.
- **La cause racine du 13/09 est rectifiée dans la description de la PR** :
  ce qui faisait rougir la CI, c'était **la mesure sur `scrollHeight`**, qui
  décrit le contenu et non la boîte peinte. Le `-webkit-box` blockifié d'un
  item flex est réel et relevé, mais il n'était pas le facteur limitant.
- **L'arbitrage « N1004 » est confirmé, et son coût est enfin CHIFFRÉ** —
  il ne l'avait jamais été. Relevé le 13/09 sur OpenStreetMap, emprise
  `ISO3166-1=FR` : **53 désignations de nationale** s'écrivent `N` + quatre
  chiffres (N1001, N1013, N1113, N2007, N9057…), portées par **1 172
  tronçons**. Sur les **278** désignations en `N` du pays, **223** restent
  affichées et **53 sont tues, soit 19 %** ; en tronçons, 1 172 sur 39 570,
  soit **3,0 %**. Les formes non équivoques restent affichées (« N 1004 »,
  « RN1004 », « D1004 »). **Ce que l'arbitrage protège** : un identifiant
  affiché est le défaut que le CEO a vu de ses yeux ; un nom de route tu est
  une information en moins. Le renversement le moins coûteux, si le CEO le
  décide, est de filtrer AVANT `libelleVoie` : la casse survit, et les deux
  lectures se séparent d'elles-mêmes.
- **`voix.spec.ts:243` a rougi chez le vérificateur : c'était un délai fixe,
  mesuré.** Sur 21 exécutions de ce poste, la phrase de trafic part entre
  **54 ms et 1 601 ms** après le retour de `suivre()` — l'attente écrite en dur
  valait 1 500 ms. Une fois sur vingt et une, elle expirait avant la phrase.
  **L'assertion n'a pas bougé** — la phrase de trafic DOIT partir ; c'est la
  façon d'attendre qui a changé. Contre-épreuve : sans événement de trafic, la
  garde rougit toujours (délai dépassé sur le prédicat).

## [1.144.0] — 2026-09-13 — TERRAIN-1

### La feuille des parkings se ferme comme tout le reste
- **Le défaut vient d'un usager, pas d'un test.** Armelin, son téléphone en
  main le 11/09 : le panneau des parkings « ne se ferme qu'au bouton ». Il
  n'était pas un `<details>` — un `<div hidden>` posé dans le bandeau de
  guidage — et passait donc à côté du mécanisme commun de `panneaux.ts`, qui
  porte depuis le 25/08 l'exclusion mutuelle, Échap et l'appui extérieur.
- **Aucun second mécanisme de fermeture n'a été écrit.** C'était la tentation,
  et c'était la prochaine régression : deux jeux d'écouteurs à tenir d'accord.
  `panneaux.ts` accueille désormais des **surfaces flottantes** qui ne sont
  pas des volets `<details>`, et qui s'y raccordent en se DÉCLARANT : classe
  `volet-flottant`, `hidden` pour état, `data-volet-bouton` pour nommer son
  interrupteur, et l'événement `volet-fermer` pour que la surface fasse son
  propre ménage — la feuille des parkings retire aussi ses pastilles P de la
  carte, et le module commun n'a pas à connaître les pastilles.
- **Le bouton P reste un interrupteur.** Il est explicitement exclu du « à
  côté » : le compter dedans aurait fermé la feuille à l'appui pour que le
  clic la rouvre aussitôt — le bouton aurait cessé de fermer. Il porte
  désormais `aria-expanded`, qui suit l'état réel.
- **Échap rend le focus au P** (même règle que A11Y-MODALE-1), et la surface
  flottante passe DEVANT les volets du rail : Échap ferme ce qui est au-dessus.
- **Un défaut relevé par la revue Codex, et corrigé** : le « P » s'efface dès
  qu'un fixe GPS tombe hors route, tandis que la feuille reste ouverte.
  `.focus()` sur un bouton masqué n'échoue pas — il ne fait RIEN, et le focus
  tombait sur le `<body>`. Le focus est désormais rendu à l'hôte du volet,
  rendu focalisable au programme seulement (`tabindex="-1"`, hors ordre de
  tabulation) quand le bouton ne répond pas.
- **Les parcours tapent AU DOIGT**, et ce n'est pas une coquetterie : la
  maison a déjà payé un cycle pour l'avoir oublié (FANTOME-1, 03/09). Trois
  parcours ajoutés à `tests-e2e/parking.spec.ts` — toucher hors panneau,
  toucher DANS le panneau (qui ne doit rien fermer), Échap + focus + le P qui
  rouvre et referme, plus le cas du bouton disparu. **Contre-épreuve faite** :
  sans le mécanisme, deux des trois premiers rougissent ; sans le repli de
  focus, le quatrième rougit.
## [1.143.0] — 2026-09-12 — ITI-LENT-1

### Le calcul d'itinéraire ne fait plus attendre en silence
- **Le vrai reste de « plafonner l'altimétrie » (C4).** La contre-mesure du
  12/09 l'a établi : le délai de garde posé au cycle précédent ne couvre que
  l'altimétrie (facultative). L'itinéraire, lui, ne peut PAS être sauté —
  sans lui il n'y a pas de trajet — donc pas de repli silencieux ici : deux
  seuils qui préviennent l'usager, sans jamais annuler ni relancer l'appel.
- **2 500 ms : « ça répond lentement, le calcul continue ».** Mesuré le
  12/09 : huit appels réels au service (data.geopf.fr/navigation,
  Paris→Lyon) répondent tous entre 246 et 380 ms — 2,5 s, c'est environ SIX
  FOIS ET DEMIE ce plafond observé (2 500 / 380 = 6,58), loin de la latence
  normale. *Corrigé le 13/09 : cette ligne annonçait « sept fois ».*
- **15 000 ms : l'écran arrête de tourner en silence**, un bouton
  « Réessayer » apparaît. `calculerItineraire` (deux essais, 8 s de timeout
  chacun, 500 ms entre les deux) ne peut jamais dépasser 16,5 s — 15 s tombe
  sous ce plafond dur : l'usager voit la porte de sortie avant que le
  mécanisme interne n'ait fini de renoncer tout seul.
- **Le mécanisme est différent de `delai-garde.ts` (ALTI-GARDE-1), et c'est
  volontaire** : `avecDelaiDeGarde` jette la valeur tardive et rend
  `undefined` — juste pour une donnée facultative. Ici (`lib/service-lent.ts`,
  `signalerLenteur`), la promesse d'origine n'est jamais abandonnée : elle
  continue de vivre, et sa résolution — même tardive, même après le bouton
  « Réessayer » affiché — sert normalement à l'appelant, protégée par le
  jeton de séquence déjà en place.
- **Aucun appel de plus.** « Réessayer » relance le même calcul comme le
  ferait n'importe quel geste de l'usager (changer une étape, cocher un
  évitement) — aucune relance automatique, aucun martèlement du service
  public. Bundle : +580 o gzip sur le morceau du planificateur (mesuré le 13/09 par
  deux `npm run build` sur le même poste, 123,62 → 125,45 Ko / 39,99 →
  40,57 Ko gzip). *Corrigé le 13/09 : cette ligne annonçait 125,34 Ko /
  40,56 Ko, la taille d'AVANT le correctif de la revue Codex — périmée dès
  le commit suivant.*
- 4 tests unitaires sur le mécanisme (`tests/service-lent.test.ts`, dont les
  deux scénarios du mandat : ralenti à 3 s, ralenti à 20 s) + 4 tests de
  cohérence (`tests/iti-lent-seuils.test.ts`). 1 681 tests verts.
- **Revue Codex (BLOQUANT, corrigé)** : « Effacer le trajet » (`#effacer`)
  n'aurait masqué ni le bandeau de lenteur ni celui d'abandon — le jeton de
  séquence change dans `#effacer`, donc le succès ou l'échec tardif de
  `#calculer` ne les nettoie jamais lui-même. Corrigé, verrouillé par un
  test dédié (contre-épreuve faite : le test rougit sans le correctif).
## [1.142.1] — 2026-09-13 — PERF-PARIS-LYON (recgTL2LqMYAZf0mB)

### 13/09/2026 (C10) — la régression que cette PR introduisait est corrigée ICI

- **`tests-e2e/recharge.spec.ts:778` (« AUCUN appel tant que la section est
  repliée ») redevient vert.** Le préchargement de l'index IRVE ci-dessous
  gardait sur « le véhicule n'est pas thermique ». Or `panneau-vehicule.ts`
  restaure au chargement de la page un véhicule électrique par défaut, même
  quand personne n'a jamais rien saisi (capacité à 0) : `vehicule-change`
  partait tout seul, « pas thermique » était vrai, et l'index national se
  téléchargeait **sans qu'aucun usager ne l'ait demandé** — la violation
  exacte de la règle « ne jamais marteler les API publiques sans demande »
  que ce préchargement est censé respecter. Le garde est désormais
  `#lireVehicule()`, le filtre qui décide RÉELLEMENT si un plan de recharge
  peut se calculer (batterie ET consommation renseignées) : précharger pour
  un profil que le planificateur rejetterait n'anticipe rien.
  L'optimisation, elle, reste entière.
- **Aucun test affaibli.** Le test qui tenait la régression est antérieur à
  cette PR (identique au blob près sur `origin/staging`) et n'a pas été
  touché. Contre-épreuve faite dans les deux sens le 13/09 : garde remis à
  `estThermique` → `expect(appels).toBe(0)` reçoit 1, test rouge ; garde
  restauré → vert. Les 35 parcours de `recharge.spec.ts` passent, et les
  1 705 tests unitaires aussi.
- **Cette correction vivait jusqu'ici dans la PR #315** (commit `5edacd1`).
  Elle rentre dans la PR qui a causé la régression : une PR ne laisse pas sa
  propre régression à corriger par une autre.

### 13/09/2026 — ce que valent les chiffres de performance ci-dessous

**Ils ont été pris sur le poste de développement, sur cette branche, et cette
branche n'a jamais atteint `staging`.** Vérifié le 13/09 : `src/lib/arrets.ts`
et `src/carte/panneau-itineraire.ts` sont identiques au blob près entre la
tête du 10/09 et `origin/staging` — le produit calcule aujourd'hui comme le
10 septembre. La seule mesure prise sur matériel neutre à ce jour est celle
de la CI sur la PR #306 (exécution `34744537962`, commit `bbb7a7d`, dont
`src/` est identique à `origin/staging`) : **5 251 ms, au-dessus du seuil de
5 s.** Elle mesure donc `staging`, pas cette optimisation. Le chiffre qui
tranchera est celui que la CI rendra sur CETTE branche, et il est cité dans
la description de la PR.


### Paris → Lyon, plan de recharge inclus, sous 5 secondes
- **Le calcul mesuré par le banc T3 (`docs/mesure-paris-lyon.md`) passait
  systématiquement le seuil de 5 s (p95 6 704 à 9 454 ms sur trois passages,
  banc corrigé, réseau réel) ; il tient désormais large (p95 1 410 à 3 494 ms
  sur les six passages mesurés après optimisation — trois avant la seconde
  correction Codex, trois après ; médiane 673 à 702 ms).**
- **Débounce de planification automatique, 1 200 ms → 300 ms**
  (`panneau-itineraire.ts`, `#minuteurPlanAuto` → `DEBOUNCE_PLAN_AUTO_MS`) :
  une taxe fixe et garantie sur CHAQUE calcul, mesurée à elle seule entre
  1 207 et 1 578 ms sur les 30 exécutions de référence. La règle « ne jamais
  marteler les API publiques » vise le réseau, pas ce minuteur local, et le
  nombre d'appels ne change pas pour les scénarios mesurés (banc T3, démo
  salon). Un cas plus étroit reste ouvert, signalé et assumé (revue Codex,
  remarque 5) : sur un itinéraire déjà calculé, deux modifications du
  véhicule espacées de 300 ms à 1 200 ms relancent chacune un relevé
  météo + altimétrie au lieu d'un seul — jamais l'IRVE ni l'itinéraire,
  jamais dans les parcours exercés ici. Détail dans le commentaire au-dessus
  de `DEBOUNCE_PLAN_AUTO_MS`.
- **Préchargement de l'index IRVE dès que le véhicule est renseigné**, pendant
  la saisie de la destination (`vehicule-change`), au lieu d'attendre le
  calcul : `indexNational` dédoublonne les appels réellement concurrents et
  sert le cache IndexedDB existant, donc précharger plus tôt le même appel
  unique n'en ajoute aucun. Le premier calcul d'une session payait jusqu'à
  plusieurs secondes de ce seul téléchargement (~700 Ko). **Le garde est
  `#lireVehicule()`** — batterie ET consommation renseignées — et non « pas
  thermique » : voir la correction du 13/09 en tête de cette entrée.
  **`indexNational` (`src/lib/index-bornes.ts`) garde
  aussi, depuis la revue Codex (remarque 2 du second passage), une mémoire de
  session en plus d'IndexedDB** : sans elle, un préchargement terminé AVANT
  le calcul (le cas courant) pouvait être suivi d'un second téléchargement si
  l'écriture IndexedDB avait échoué (quota, navigation privée) — l'appel
  réellement AJOUTÉ que la première version ne fermait pas complètement.
- **Filtrage des 14 133 stations contre le corridor, par grille de cellules**
  (`stationsDuTrajet`, `src/lib/le-long-du-trajet.ts`) : le pré-filtre par
  boîte englobante existait déjà, mais chaque candidat retenu était ensuite
  projeté sur TOUS les segments du trajet — un coût qui grandit avec la
  LONGUEUR du trajet (plusieurs milliers de segments sur Paris-Lyon), mesuré
  entre 2,1 et 3,9 s à lui seul. Une grille de cellules ramène cette
  recherche aux ~9 cellules qui entourent chaque candidat, sans changer le
  résultat (preuve dans le commentaire du code, contre-épreuve différentielle
  dans `tests/le-long-du-trajet.test.ts`) — **cellules dimensionnées par axe**
  (longitude ET latitude séparément, `mLonMinimal`), **latitude de référence
  élargie de la marge du pré-filtre** : deux passes de revue Codex ont trouvé
  deux variantes du même défaut — une cellule carrée en degrés, qui
  sous-couvrait l'axe est-ouest d'un facteur ~1,4-1,5 à latitude française
  (1ʳᵉ passe), puis une référence de latitude limitée aux seuls sommets du
  tracé, insuffisante pour une station légèrement plus proche du pôle que le
  tracé lui-même mais encore dans la marge du pré-filtre (2ᵉ passe) — les
  deux corrigées et verrouillées par des tests de régression différentiels
  (`tests/le-long-du-trajet.test.ts`, cas « CODEX #1 » et « CODEX #1bis »).
  Une égalité exacte départagée par l'ordre des cellules plutôt que l'ordre
  du trajet, et une grille disproportionnée à rayon nul, ont reçu le même
  traitement (cas « CODEX #2 » et « CODEX #6 ») — voir
  `handoffs/2026-09-11-2100-codex-optim.md`.
- **Altimétrie, météo et IRVE, déjà lancés en parallèle** (`Promise.all`,
  `#planifierRecharge`) : vérifié en tête de cette tâche, rien à changer —
  une cible de moins à optimiser n'est pas une cible ratée.
- Bundle (chunks JS, gzippé) : `panneau-itineraire` inchangé au Ko près,
  `index` +1,4 Ko brut / gzip stable (grille de cellules + mémoire de
  session). Aucune dépendance nouvelle, aucun appel réseau de plus dans les
  scénarios mesurés, « Pourquoi ce plan ? » inchangé.
- Revue Codex, deux passes : `handoffs/2026-09-11-2100-codex-optim.md` —
  VERDICT BLOQUANT sur la première (2 remarques bloquantes, 4 sérieuses) ;
  VERDICT BLOQUANT sur la deuxième également (1 remarque bloquante restante
  sur la grille, corrigée depuis et vérifiée par un nouveau test de
  régression, mais non revue une troisième fois faute de budget de temps sur
  cette tâche — signalé au chef de cabinet dans le compte rendu de mission).

### 2026-09-12 — ALTI-GARDE-1 (recu7iXoI2DPdP5Pr) — le vrai facteur limitant, plafonné
- **La contre-mesure indépendante du 12/09 (six sessions froides) a donné
  p95 = 5 376 ms, AU-DESSUS du seuil dur** — après l'optimisation ci-dessus,
  ce qui reste à dépasser 5 s n'est plus notre code : c'est l'altimétrie de
  la Géoplateforme (902 ms à ~7 s), attendue dans le `Promise.all` de
  `#chargerConditions` sans délai de garde ni repli.
- **Délai de garde de 2 000 ms sur l'altimétrie seule** (nouveau
  `src/lib/delai-garde.ts`, fonction `avecDelaiDeGarde`, générique et pure,
  testée à sec dans `tests/delai-garde.test.ts`) : au-delà, le plan se
  calcule sans le dénivelé — la promesse sous-jacente n'est NI annulée NI
  relancée, aucun appel supplémentaire. Justifié par neuf appels réels aux
  services (six à l'altimétrie — cinq entre 576 et 872 ms, un à 7 277 ms —
  et trois à la météo, 103-150 ms, aucun risque comparable trouvé sur la
  météo, d'où l'absence de délai de garde pour elle ; détail et limites de
  cette mesure dans `docs/mesure-paris-lyon.md`).
- **Jamais un silence** : quand le relief n'a pas pu être pris en compte
  (délai dépassé ou service en erreur), « Pourquoi ce plan ? » et la note de
  réserve du volet recharge le disent explicitement — avant cette tâche, un
  dénivelé manquant se traduisait par une ligne D+/D− simplement absente,
  sans un mot, quand d'autres conditions (température) avaient, elles,
  abouti.
- **Six sessions froides, relevés bruts publiés** dans
  `docs/mesure-paris-lyon.md` (build vérifié par hash du bundle servi) :
  2 364 / 494 / 6 642 / 3 924 / 4 291 / 3 202 ms. Médiane 3 563 ms (< 4 s,
  tenu) ; **p95 = 6 642 ms, au-dessus du seuil de 5 s — critère NON tenu**.
  Le relief a été compté dans les six sessions : l'altimétrie n'a jamais
  dépassé le budget de 2 s que le délai de garde lui impose. Ça ne prouve PAS
  qu'elle a répondu vite pour autant (un appel à 1 900 ms compte aussi comme
  « relief pris en compte ») : la cause exacte de la session lente
  (6 642 ms) reste NON VÉRIFIÉE — la sonde posée ici ne décompose pas le
  total par poste réseau. Dit en clair, avec ses limites, dans le document
  de mesure plutôt que résumé de façon trompeuse ici.
- Bundle : `panneau-itineraire` 123 654 o contre 123 658 o avant la tâche
  (−4 o après extraction de `noteReserveConditions` vers `lib/conditions.ts`),
  bien sous le budget de ±5 Ko. Aucune dépendance nouvelle. 1 691 tests
  unitaires verts (`npm test`), aucun test E2E touché (hors périmètre de
  cette tâche, mission B du même cycle).
- Revue Codex, deux passages : `handoffs/2026-09-12-1630-codex-altimetrie.md`
  — VERDICT BLOQUANT sur le premier (4 remarques sérieuses, 1 mineure : un
  vrai bug d'affichage sur la température d'arrivée seule, un test qui ne
  prouvait pas tout ce que le document affirmait, une erreur de comptage
  (« dix » au lieu de neuf appels de mesure) et une conclusion causale non
  soutenue par les chiffres — toutes corrigées dans un second commit, détail
  dans `docs/mesure-paris-lyon.md`).
## [Non publié] — 2026-09-11 — DEMO-SALON-E2E (rectlR6gVbiWQzUN4)

### Le garde-fou du stand : un test qui rejoue la démo contre les API réelles
- `tests-e2e/demo-salon.spec.ts` (`npm run e2e:demo`) rejoue les huit étapes du
  scénario du Mondial de l'Auto (`docs/demo-salon.md`, PR #304) dans l'ordre,
  **contre les vraies API** — IGN (itinéraire, altimétrie, tuiles WMTS),
  Open-Meteo, l'index national IRVE — sans aucune route simulée. Le calcul
  itinéraire + plan de recharge est chronométré (clic → résumé conclu, sondage
  `raf`, pas de texte transitoire) ; le test échoue au-delà de 5 s.
- **Deux `test()`**, comme le prescrit `docs/demo-salon.md` : les étapes 1 à 7,
  puis l'étape 8 (mode avion) dans son propre préambule — la route de contexte
  qui simulerait les tuiles du service worker casse le parcours hors réseau
  (mesuré le 09/09, `tests-e2e/tuiles-simulees.ts`), et cette suite ne simule
  de toute façon aucune tuile.
- **Résultat mesuré, pas corrigé (hors périmètre de la tâche T2)** : le calcul
  chronométré dépasse systématiquement les 5 s annoncés au stand — 6 391 ms
  puis 6 514 ms sur deux exécutions indépendantes, contre les vraies API
  publiques. Le couloir hors ligne (1 038 tuiles réelles pour Paris → Lyon) a
  aussi perdu une tuile sur 1 038 lors d'une exécution, absorbée par la
  reprise (`retries: 1`). Voir le rapport de la tâche T2 pour le détail et la
  recommandation (statut **Bloqué**).
- **L’étape 4 ne nomme plus aucun exploitant** (décision du 13/09/2026, et
  `docs/demo-salon.md` étape 4, tel que staging le porte depuis la PR #314).
  La rédaction d’origine exigeait une étiquette « Ionity » puis une étiquette
  « IZIVIA » : elle mesurait le fichier national IRVE du jour, pas le produit,
  et a tenu ce parcours rouge trois cycles. À la place le parcours exige que le
  dépliant annonce au moins un réseau, que le corps en montre exactement
  `min(N, 15)` — le plafond réel de `#majListeReseaux` —, que chaque étiquette
  soit de la forme `NOM (n)` avec n ≥ 1, qu’aucun réseau ne soit coché, et que
  le résumé des filtres appliqués vaille EXACTEMENT « Tout afficher — retirer :
  itinérance (badges) ». **Ce qu’il ne garantit plus** : qu’un exploitant NOMMÉ
  soit présent sur le couloir Paris → Lyon — ce fait appartient à la donnée
  publique, pas au code.

## [1.142.0] — 2026-09-11 — SALON-1

### La page du stand, `/salon.html` — jalon CEO du 18/09
- **Une huitième page vitrine**, à côté des sept existantes : même gabarit,
  même CSP (identique caractère pour caractère à `a-propos.html`), zéro
  JavaScript. Elle n'est liée depuis AUCUNE autre page — on y arrive par le
  QR du stand ou en tapant l'adresse (spec §1). **Péremption au 18/10/2026**,
  posée dans `docs/ROADMAP.md`.
- **Un QR code écrit à la main**, `scripts/generer-qr.mjs` — aucune
  dépendance nouvelle, dans l'esprit de `png.mjs`. Version 2 (25×25),
  niveau de correction M, mode octet : les 44 mots-code (28 données + 16
  correction Reed-Solomon) sont calculés hors ligne et posés en `<svg>`
  inline, en rectangles fusionnés par ligne. `tests/qr.test.ts` ne se
  contente PAS de comparer le SVG à lui-même : un décodeur écrit à part
  (`decoderMatrice`) rejoue l'algorithme dans l'autre sens et vérifie que
  la correction Reed-Solomon concorde — un bit posé au mauvais endroit fait
  rougir la CI. Vérifié en plus avec un décodeur indépendant (jsqr, hors
  dépôt) pendant le développement ; **reste à scanner avec deux téléphones
  réels au stand**, dit dans la description de PR.
- **Bloc vidéo en placeholder** (PR A) : une `<figure>` avec l'image
  d'attente seule, SANS balise `<video>` — la vidéo de démo est la PR B.
  L'image d'attente est un aplat géométrique généré par code
  (`scripts/generer-attente.mjs`, même famille que `generer-partage.mjs`) :
  **ce n'est PAS Bélia**, qui reste une tâche Visuels (GPT puis Nano
  Banana), cadencée pour la PR B.
- **Les deux portes de repli** (décisions CEO du 11/09) : liste d'attente en
  `mailto:contact@infonovice.fr` tant que Framaforms n'est pas approuvé ;
  bouton « Installer l'application Android » qui pointe sur l'ancre de la
  liste d'attente tant que la Play Console ne donne pas d'URL de test
  interne. Dans les deux cas, un `<a>`, jamais un `<form>` —
  `form-action 'none'` l'interdit, et le raisonnement est le même que sur
  `/offre-flottes.html`.
- **Budget de poids propre à la page** (`tests/salon-poids.test.ts`, seul
  garde-fou : le budget CI ne mesure que les `.js`, invisible à une page
  sans script) : `salon.html` 9 702 o (≤ 12 000), `qr-maps.svg` 2 470 o
  (≤ 3 000), `attente.png` 10 419 o (≤ 60 000).
- **Correction au passage, pas une décision nouvelle** : le manifeste PWA
  (`vite.config.ts`) portait encore le mot retiré du discours public le
  06/09 — c'était le seul texte public et non explicatif du dépôt à le
  porter encore, affiché par le navigateur À L'INSTALLATION. Aligné sur
  `index.html`. Signalé au CEO dans le compte rendu.

## [1.141.0] — 2026-09-10 — COURBES-1

### Les courbes de niveau IGN, en option d'affichage
- **Dernier des quatre emprunts à CoMaps et OsmAnd** listés le 5 septembre.
  Une entrée de la roadmap les disait tous livrés depuis le 8 ; c'était faux,
  et l'oubli n'a été vu qu'en relisant l'étude. Celle-ci en donnait la forme :
  « un calque WMTS de la Géoplateforme, pas un nouveau moteur ».
- Une case **« Courbes de niveau »** dans le sélecteur de fonds. Les courbes
  brunes cotées de l'IGN se posent sur le Plan **comme sur le satellite** —
  c'est là qu'elles servent le plus, une photographie aérienne ne cotant rien.
- **Mesuré avant d'écrire une ligne.** La couche répond sans clé, en PNG à
  fond **transparent** — d'où une vraie surcouche et non un fond de plus. Sur
  une tuile de Chamonix : 200 aux zooms 6 (28,7 Ko), 13 (44,7 Ko) et 18
  (3,8 Ko), et **404 au zoom 19**. Les bornes sont déclarées dans le style,
  pour ne pas demander au service des tuiles qui n'existent pas.
- **Rien ne part sans qu'on coche** : une surcouche allumée d'office coûterait
  des tuiles à un service public pour un usager qui n'a rien demandé. Le
  parcours le garde en lisant ce que la carte DÉCLARE — car depuis que la
  couche a sa réserve de cache, ses tuiles sont demandées par le service
  worker, et une route de page ne les voit plus. Ce qui part vraiment — l'URL,
  le format, les bornes de zoom — est pinné à sec, sans navigateur.
- Le choix survit au rechargement, et la case le dit — une carte qui
  dessinerait les courbes avec la case vide serait pire qu'un oubli.

### Un garde-fou du projet m'a repris, et il avait raison
- La CI a refusé la première version : un test exige que **toute couche du
  style déclare sa réserve de cache**, faute de quoi elle ne serait jamais
  gardée et le hors ligne mentirait sur ce fond-là. J'avais manqué l'échec en
  local en ne lisant que trois lignes de sortie.
- La réserve entière est bornée par les « environ 110 Mo » écrits dans
  « Vie privée », et les quatre couches d'avant en occupaient déjà 107. Plutôt
  que de relever un chiffre annoncé aux usagers — ce qui est une décision
  d'Armelin — **le garde-fou pèse désormais chaque couche à son poids mesuré**
  au lieu de les compter toutes à 58 Ko. Les courbes valent 45 Ko au pire de
  quatre relevés (28,7 au zoom 6, 44,7 à Chamonix au zoom 13, 6,8 sur Paris au
  zoom 15, 3,8 au zoom 18).
- Leur réserve tient donc en **soixante tuiles**, soit trois écrans. Ce n'est
  pas la bonne réponse, c'est la réponse honnête : une réserve digne de ce nom
  demanderait soit de revoir le chiffre public, soit de mesurer le poids réel
  des quatre autres couches — un relevé du 10/09 sur Paris donne 38 Ko pour le
  Plan, 15 pour le satellite, 16 pour les routes, 13 pour le cadastre, quand
  le garde-fou les compte toutes à 58. Une campagne à elle seule.

### Deux choses apprises sur le banc lui-même
- `ecrirePreference` part **sans être attendue** : un rechargement immédiat
  peut devancer l'écriture. Quelques millisecondes, mais la fenêtre existe
  aussi pour un usager qui cocherait puis fermerait aussitôt. J'ai d'abord cru
  à un défaut de restitution — six rechargements successifs ont montré qu'elle
  marchait toujours.
- Le chemin du menu vers le sélecteur de fonds reste instable, comme la
  configuration Playwright le notait déjà. Le parcours pose donc la préférence
  lui-même et ne juge que la restitution : la composition du style — courbes
  sur le Plan, sur le satellite, avec le cadastre, dans le bon ordre — est
  **pure**, et déjà prouvée à sec, sans navigateur ni réseau.

## [1.140.0] — 2026-09-10 — CORPUS-1

### Un corpus annoté de 348 requêtes, et le défaut qu'il a trouvé du premier coup
- Dernier point « Maps » de l'audit du 6 septembre : « corpus de 200–300
  requêtes annotées avec Top-1 / Top-5 / MRR mesurés ; le banc actuel n'en a
  que douze ».
- **348 requêtes sur 90 communes**, de Paris (2,1 M habitants) à Courties (46).
  Rien n'est écrit de mémoire : chaque réponse attendue est **obtenue d'une
  source publique**, puis son nom est dégradé pour en faire une requête — sans
  le code postal, sans les accents, avec une faute, réduit au nom seul. La
  vérité de terrain est la **coordonnée**, jamais le libellé, qui change d'une
  source à l'autre.
- Le banc **ne part pas avec `npm test`** : 900 appels réels sur cinq services
  publics n'ont rien à faire dans une suite qui tourne à chaque poussée. Il a
  sa propre configuration et se lance à la main.

### Ce que la mesure dit

| | Top-1 | Top-5 | MRR |
|---|---:|---:|---:|
| **Ensemble (348)** | 95,1 % | 98,6 % | 0,967 |
| Adresses — complète, sans code postal, sans accents | 100 % | 100 % | 1,000 |
| Communes seules (90) | 93,3 % | 97,8 % | 0,956 |
| Lieux nommés (138) | 92–98 % | 100 % | 0,96–0,98 |
| Écoles + commune (55) | 87,3 % | 94,5 % | 0,909 |

### Le défaut trouvé, et corrigé
- En tapant **« Félines »**, la recherche rendait d'abord une rue Félines à
  Carcassonne, une rue Felines à Bonnat, deux lieux-dits Félines ailleurs — et
  la commune en cinquième. **Quatorze communes sur quatre-vingt-dix** ne
  sortaient pas en tête. Le service n'a pas tort : ces objets portent bien ce
  nom. Mais celui qui écrit « Félines » tout court veut la commune.
- La commune remonte désormais quand la saisie **entière** est son nom, aux
  accents et à la casse près. « 12 rue de Paris » ne déclenche rien. **Aucun
  appel de plus** : on réordonne ce qui est déjà revenu.
- Mesuré : **84,4 % → 93,3 %** de Top-1 sur cette famille, MRR 0,905 → 0,956,
  et aucune autre famille ne bouge d'un point. C'est exactement ce que le MRR
  sert à voir — le Top-5 n'a pas changé, puisque rien de neuf n'a été trouvé :
  seul l'ordre a changé.

### Trois passes ont été nécessaires pour que le banc dise la vérité
- La première mesure annonçait 58 % de Top-1. Elle comptait **« Marseille »
  absente** alors que le service la rendait en tête : elle exigeait 200 m entre
  deux définitions du centre d'une ville de 238 km². Chaque entrée déclare
  maintenant **sa** tolérance — la taille de la commune pour une commune.
- La deuxième interrogeait des **raisons sociales** du registre des entreprises
  (« BOULANGERIES DESIGN IMPLANTATIONS MARSEILLE ») : personne ne tape cela, et
  ce n'est pas une tâche d'usager. Remplacées par des noms d'écoles — ceux
  qu'on dit vraiment, et le cas exact d'Armelin le 1er septembre.
- La troisième acceptait encore « Ecole primaire publique » et « Zone
  d'activité ou d'intérêt » comme des noms, et reprochait au service de ne pas
  deviner lequel on visait. Un nom n'est pas une catégorie : on retire ce qui
  dit le type, et l'on juge ce qui reste.
- Les tolérances sont **mesurées, pas rondes** : 500 m pour une école parce que
  deux annuaires officiels placent le collège Robert-Cellerier de
  Saint-Savinien **à 363 m de lui-même**.

### Ce qui reste ouvert
- Deux communes restent introuvables : **« Beaulieu »** n'a aucune commune dans
  quinze résultats de la Base Adresse Nationale. La corriger demanderait un
  appel supplémentaire à chaque frappe — cela touche au principe « ces quotas
  sont un bien commun », et la décision revient à Armelin.

## [1.139.0] — 2026-09-09 — A11Y-LECTEUR-1

### Ce qu'un lecteur d'écran entend sur les deux parcours d'avant la route
- Dernier volet de l'audit du 6 septembre. Le parcours clavier était vérifié
  (07/09), le texte agrandi aussi (08/09), et les annonces du suivi relues le
  08/09. Restaient les deux parcours qu'on fait **avant** de rouler : chercher
  une adresse, et planifier un trajet.
- **Deux défauts trouvés en lisant l'arbre d'accessibilité** — celui que lit
  vraiment un lecteur d'écran, et que Lighthouse ne regarde pas. La page est
  à 100 sur ce volet ; les deux étaient là quand même, comme les trois
  précédents.
- **La commune était dite deux fois sur chaque suggestion.** Chaque option
  s'annonçait « 1 Rue de Rivoli 75001 Paris **75001 Paris** 250 km » : le
  libellé de la Base Adresse Nationale finit déjà par le code postal et la
  commune, et l'on ajoutait les mêmes en dessous. À l'œil, deux lignes qui se
  répètent se pardonnent — on saute la seconde. À l'oreille, il faut les
  écouter toutes les deux, sur **chaque** suggestion, avant d'atteindre la
  suivante. Le contexte reste partout où il sert : sur un lieu nommé
  (« Boulangerie Martin ») il porte la seule commune qu'on ait, et c'est lui
  qui lève l'homonymie entre deux « Rue de la Paix ». On n'efface que la
  répétition.
- **La page n'avait aucun titre de niveau.** Or prendre la mesure d'une page
  en parcourant ses titres est l'un des deux ou trois gestes de base d'un
  lecteur d'écran ; ici, il ne rendait rien. Un `<h1>` nomme désormais
  l'application. Il est lu sans être vu, et c'est assumé : la marque en haut
  à gauche est un **lien vers Maps Pro**, et faire du titre de cette page un
  lien vers une autre page serait un contresens.
- **Une fausse piste, écartée par la vérification.** Le premier relevé
  accusait les boutons « PParkings » et « WCToilettes » — le « P » et le
  « WC » des pictogrammes collés au libellé. C'était mon outil de mesure qui
  lisait le texte du SVG : le vrai calcul de nom accessible honore
  `aria-hidden`, et les boutons s'annoncent bien « Parkings » et
  « Toilettes ». Les gardes lisent maintenant le nom accessible réel, pas le
  texte du DOM.
- Trois parcours gardent l'acquis, et chacun a été mis en échec en remettant
  le défaut qu'il surveille.

### Au passage : le couloir hors ligne, et deux hypothèses fausses avant la bonne
- Le parcours du couloir tombait par intermittence — une ou deux tuiles
  perdues sur cent quarante-neuf. J'ai d'abord ajouté une reprise, puis un
  délai avant cette reprise. **Les deux hypothèses étaient fausses**, et le
  parcours retombait.
- Une **sonde posée dans le téléchargement** a nommé la cause : les tuiles
  manquantes reviennent en **502 Bad Gateway** du service IGN, parfois en
  400. Or le code comptait tout refus comme définitif et ne le rejouait
  jamais — c'est-à-dire exactement l'inverse de ce qu'il fallait faire : un
  502 est une panne de passerelle, passagère par nature. La reprise ajoutée
  la veille ne servait à rien sur le seul cas qui se produisait vraiment.
- Se rejouent désormais : les pannes de serveur (5xx), l'attente expirée
  (408), le débit refusé (429). Ne se rejouent pas : les autres refus, où le
  service dit que la demande est mauvaise et le répétera ; ni une réponse
  valide au mauvais type, signature d'un portail captif.
- **Et la sonde a montré autre chose, plus gênant.** Ces 502 venaient du
  **vrai** service IGN : les tuiles demandées par le service worker
  échappaient à la simulation, posée sur la page et non sur le contexte. Cent
  quarante-neuf tuiles partaient donc sur data.geopf.fr à chaque exécution du
  parcours, en local comme en intégration continue. C'était une infraction à
  la règle du projet — « ne jamais marteler les API publiques : ces quotas
  sont un bien commun » — commise par les tests eux-mêmes, à chaque poussée.
  Corrigé : plus une seule requête ne sort.
- **Et la correction elle-même a demandé une mesure.** Intercepter au niveau
  du *contexte* attrape bien ce que demande le service worker — mais dérange
  le service worker au point que le parcours « sans réseau » ne reçoit plus
  sa page pré-cachée : trois échecs sur trois. L'interception large n'est
  donc posée que là où l'on télécharge à travers lui, c'est-à-dire dans le
  seul parcours du couloir.
- Le parcours attendait par ailleurs jusqu'à soixante secondes dans un budget
  de trente : son attente ne pouvait jamais aller à son terme.

## [1.138.0] — 2026-09-09 — FRAPPE-1

### La recherche dit quand aucune suggestion ne reprend ce qu'on a tapé
- Point ouvert depuis le 4 septembre, marqué « à mesurer avant de promettre » :
  « à un caractère près, l'adresse est introuvable ».
- **La mesure dit autre chose, et c'est elle qui a décidé du travail.**
  22 adresses réelles vérifiées auprès du service, 72 variantes d'une faute
  d'un caractère, dans le mode exact de la recherche : **94 % rendent la bonne
  adresse au premier rang**. L'insertion et l'inversion de deux lettres
  passent à 100 %, la suppression et la substitution à 89 %. Il n'y avait donc
  pas de correcteur à écrire — la Base Adresse Nationale fait déjà ce travail,
  et mieux que ce qu'on aurait posé par-dessus.
- **Ce qui blesse, ce sont les 6 % qui restent — parce qu'ils échouent en
  silence.** « Place Kléer » à Strasbourg rend cinq vraies rues de Strasbourg
  — Heckler, Geiler, Cuvier, Herder, Doller — dont aucune ne s'appelle Kléber,
  et rien ne le dit. On choisit la première, et l'on part ailleurs.
- La recherche **vérifie** donc désormais, au lieu de corriger : ce qui a été
  tapé se retrouve-t-il dans ce qui revient, à une faute près ? Quand aucune
  suggestion ne reprend la saisie, une ligne le dit, **au-dessus de la
  liste** — sous cinq suggestions, sur un téléphone, elle serait hors de
  l'écran au moment où l'on choisit.
- Les suggestions **restent** : c'est un avertissement, pas une censure. Et
  une seule suggestion juste suffit à faire taire la ligne — il n'y a alors
  rien à signaler, il n'y a qu'à la choisir.
- **Le score du service ne pouvait pas servir de signal**, et la mesure l'a
  montré : il sépare bien sur une adresse complète (fausses ≤ 0,61, justes
  ≥ 0,70), mais l'application interroge à chaque frappe et **13 % des saisies
  en cours passent sous ce seuil** — « 12 Place Be » vaut 0,49. Un
  avertissement accroché au score aurait crié pendant qu'on tape.
- **L'inversion de deux lettres compte pour une faute** (Damerau, pas
  Levenshtein), et ce n'est pas un raffinement d'école : « Carems » pour
  « Carmes » est la faute la plus banale qui soit. Comptée double, elle faisait
  accuser des réponses parfaitement justes — sur dix accusations à tort de la
  première version, **dix** étaient exactement cela.
- Mesuré sur les 92 cas relevés : la règle voit les 4 réponses à côté sur 4,
  n'accuse à tort aucune des 88 bonnes réponses, et reste muette sur les 7
  saisies en cours qui font trébucher le score.

## [1.137.0] — 2026-09-09 — CONTRAT-1

### Le tracé et la feuille de route se répondent, ou la feuille est écartée
- Dernier point « Maps » de l'audit du 6 septembre : « contrat de route commun
  (points raccordés, provenance) ». Le guidage vit de **deux appels séparés**
  au service d'itinéraire — l'un rend la géométrie et les totaux, l'autre les
  instructions — et rien ne vérifiait qu'ils décrivent la même route.
- **Mesuré avant d'écrire une ligne**, sur le service réel, quatre trajets.
  Dans une même réponse, la somme des longueurs d'étapes égale la distance
  annoncée à moins de 0,5 m sur 600 km : l'hypothèse écrite dans le code
  depuis l'origine était juste, elle n'était simplement jamais vérifiée. Mais
  entre deux réponses qui ne diffèrent que par l'optimisation, le même
  Paris–Lyon rend 465,6 km en 99 étapes ou 448,1 km en 439 étapes. Une feuille
  prise sur l'une et posée sur le tracé de l'autre décalerait l'instruction de
  dix-sept kilomètres, en silence, à cent trente à l'heure.
- **Un bug réel trouvé en cherchant la couture.** Après un « itinéraire bis »,
  le point latéral qui force le détour entrait dans la requête du tracé mais
  pas dans le cliché du calcul. La feuille de route, reconstruite depuis ce
  cliché, décrivait donc la route d'**avant** le détour — au suivi comme à
  l'impression. Rien ne pouvait le montrer : les deux paraissaient également
  plausibles. Le cliché porte désormais le via, sans le remettre dans la liste
  des étapes ni le faire survivre à un recalcul hors-route.
- **Et un second bug, de la même famille.** « Prendre ce trajet », qui adopte
  l'itinéraire plus direct proposé quand le service fait un détour, remplaçait
  le tracé sans toucher au cliché du calcul. Or le trajet direct vient d'une
  autre requête : sans les étapes de l'usager, en « plus court » ou par des
  relais que nous choisissons. La feuille de route repartait donc sur le
  détour de 492 km affiché sur un tracé de 318 — deux routes qui ne passent
  pas par les mêmes villes. Le trajet direct dit maintenant quelle requête l'a
  produit, et le cliché le suit.
- **Un second défaut, mesuré lui aussi.** Le service compte ses mètres en
  géodésique ; le guidage situe la voiture à la haversine, qui rend 0,028 % de
  moins — le même biais sur les quatre trajets. Deux règles différentes qu'on
  additionnait : 131 m de retard accumulés sur Paris–Lyon, la dernière
  instruction tombant cent trente mètres trop tôt. Les bornes d'étapes sont
  maintenant ramenées sur la règle du tracé, celle-là même qui situe la
  voiture.
- **Ce qui se passe quand ça ne concorde pas** : les instructions sont
  écartées, et le bandeau le dit. Sans feuille, le suivi reste entier — carte,
  distance restante, heure d'arrivée — et le cartouche se tait plutôt que
  d'annoncer une manœuvre prise sur une autre route. Une consigne fausse coûte
  plus cher qu'une consigne absente. L'avertissement a sa propre ligne : celle
  des alertes est réécrite à chaque fixe GPS et l'aurait effacé en une
  seconde.
- Les tolérances sont des multiples de ce qui a été mesuré, pas des chiffres
  ronds : cinquante mètres ou deux millièmes sur les étapes, soit cent fois le
  pire écart relevé.
- **Une reprise ajoutée au couloir hors ligne, au passage.** La CI a rendu
  « 147 tuiles emportées, 2 manquées » sans qu'aucune n'ait été refusée :
  deux coupures fortuites sur cent quarante-neuf requêtes. `emporterLesTuiles`
  n'avait aucune reprise, alors que la règle du projet en impose une partout
  ailleurs — et chaque tuile perdue fait un trou **définitif** dans la carte
  qu'on emporte, découvert une fois hors réseau, c'est-à-dire trop tard.
  Une seule reprise, et seulement sur une coupure : un refus franc ou un
  portail captif répondront la même chose, et « ces quotas sont un bien
  commun ».
- **Un contrôle a été retiré en cours de route, et cela vaut d'être dit.** Une
  première version comparait aussi la longueur mesurée du tracé à la distance
  annoncée. Vingt parcours l'ont mis en échec du premier coup, et ils avaient
  raison : la géométrie et la distance viennent de la **même** réponse, si
  bien que les confronter juge le service contre lui-même au lieu de tester le
  raccord entre les deux appels. Il n'aurait rien protégé non plus, la mise à
  l'échelle ramenant de toute façon les bornes sur la polyligne réelle. Son
  seul effet possible était d'écarter une feuille juste.

## [1.136.0] — 2026-09-09 — AIRE-VOIX-1

### La voix annonce l'aire — celle qu'on lui a demandée
- Armelin, en livrant les aires d'autoroute : « la voix pourrait dire "aire
  dans 2 km" **sur demande** ». Ces deux derniers mots portent tout le dessin.
  Une autoroute compte une aire tous les dix à vingt kilomètres : les annoncer
  toutes ferait de la voix un bavardage qu'on finit par couper — en perdant du
  même geste les manœuvres, qui sont une fonction de sécurité.
- Le panneau de l'aire gagne donc un bouton **« Me prévenir »**, à côté de
  « Y aller ». Il ne touche pas au trajet : il demande seulement qu'on rappelle
  cette aire-là, deux kilomètres avant. « Aire de Venoy-Chablis dans
  2 kilomètres », une fois, jamais deux.
- Le bouton dit son état — « Rappel demandé », `aria-pressed` — sans quoi on
  appuie deux fois et l'on annule sa propre demande. Sans guidage vocal, il
  s'éteint et dit pourquoi plutôt que d'accepter une demande qu'il ne pourrait
  pas tenir.
- Dans les blancs de la navigation, l'aire demandée passe DEVANT l'arrêt de
  recharge et le trafic : c'est la seule des trois que l'usager a réclamée, et
  la seule qui périme — deux kilomètres plus loin, la sortie est passée. La
  manœuvre, elle, garde la priorité sur tout.
- Les demandes valent pour le trajet en cours et s'effacent au suivant.

## [1.135.0] — 2026-09-08 — LOGO-1

### Le chien au volant signe les deux fenêtres
- Le point traînait depuis le 3 septembre : où poser la mascotte sans qu'un
  dessin en couleurs jure au milieu de pictogrammes monochromes. Armelin a
  tranché le 08/09 : « en haut à droite de la fenêtre itinéraire car il y a un
  espace vide », et « en haut à droite de la fenêtre Menu, à condition de
  réduire la taille du bouton Fonds ». Fait tel quel.
- ELLE NE COÛTE RIEN, et c'est ce que les parcours défendent. Dans le
  planificateur, une image de 36 px aurait porté l'en-tête de 43 à 59 px :
  seize pixels de carte en moins pour une signature. Elle déborde donc sur le
  rembourrage et l'en-tête ne bouge pas d'un pixel. Dans le menu, elle est
  posée en absolu : aucune rangée, et le budget de hauteur — 62 % de l'écran —
  reste tenu.
- Le bouton « Fonds » passe de 362 à 310 px sur un téléphone, ce qui lui donne
  la place. Mesuré.
- Sur une page interne du planificateur, la mascotte s'efface : la croix de
  fermeture revient et deux images dans un en-tête de quarante-trois pixels
  feraient un bandeau chargé.

## [1.134.0] — 2026-09-08 — COULOIR-1

### Emporter la carte du trajet avant de partir
- Une fois l'itinéraire calculé, « Partager ou exporter » propose **« Emporter
  la carte du trajet »** : les fonds de carte le long de la route, sur deux
  kilomètres de part et d'autre, gardés quatorze jours sur l'appareil. De quoi
  voir où l'on est dans un tunnel ou une vallée sans réseau.
- **LE COÛT EST ANNONCÉ AVANT** : « 947 tuiles, environ 55 Mo » pour
  Paris–Lyon, mesuré et non estimé au doigt mouillé. Une jauge suit
  l'avancement, un bouton arrête à tout moment, et ce qui est déjà emporté ne
  repart pas sur le réseau au prochain essai.
- Les zooms 8 à 13 : la vue d'ensemble pour se resituer, le niveau des routes
  pour se guider. Le 14 doublait le nombre de tuiles pour un détail utile
  surtout en ville — c'est-à-dire là où l'on a du réseau.
- Quatre requêtes à la fois, pas davantage : « ces quotas sont un bien
  commun », et un couloir en demande moins qu'un écran qu'on fait glisser.
- La réserve du fond de plan passe de 400 à 1 300 tuiles, sans quoi un couloir
  aurait chassé tout ce que l'usager avait consulté puis se serait chassé
  lui-même aux deux tiers. La page « Vie privée » dit ce que cela change :
  la réserve entière reste sous 110 Mo, et un test unitaire garde ce chiffre.
- La page « Vie privée » nomme aussi ce que le couloir a de particulier : ce
  n'est plus seulement une trace de ce qu'on a regardé, mais de la route qu'on
  comptait prendre. Elle ne quitte pas l'appareil.
- Dernier des quatre emprunts à CoMaps et OsmAnd listés le 05/09.

## [1.133.0] — 2026-09-08 — HIST-4

### Le trajet réellement parcouru s'exporte en GPX
- L'export du trajet CALCULÉ existait depuis longtemps ; celui du trajet
  PARCOURU, non. C'est pourtant celui-là qu'on veut relire ailleurs : il porte
  **l'altitude et l'heure de chaque point**. Garmin, OsmAnd et Strava
  recalculent le dénivelé et la vitesse à partir de ces deux champs ; un GPX
  qui en manque leur paraît vide.
- Un bouton « Exporter la trace (GPX) » dans l'historique, actif quand un seul
  parcours est coché. Les parcours enregistrés avant le 2 septembre n'ont pas
  gardé de positions : le bouton s'éteint et DIT pourquoi, plutôt que de
  livrer un fichier vide qu'on prendrait pour une panne.
- Le nom du fichier porte la date, pour que trois exports du même trajet ne
  s'écrasent pas.
- Zéro réseau : le parcours de test coupe la connexion avant de cliquer,
  plutôt que de compter des appels.
- Deuxième des quatre emprunts à CoMaps et OsmAnd listés le 05/09.

## [1.132.0] — 2026-09-08 — SANS-RESEAU-1

### Une page qui dit ce qui marche quand le réseau vous lâche
- Nouvelle page publique « Sans réseau », atteignable depuis la bulle « i »
  de la carte, le pied de page et — surtout — depuis le bandeau « Hors ligne »
  lui-même. Elle est pré-cachée par le service worker : une page qui explique
  le hors-ligne et qu'on ne pourrait pas ouvrir hors ligne serait une
  plaisanterie.
- CHAQUE LIGNE EST MESURÉE, réseau coupé pour de bon, pas simulé. Ce qui
  marche : l'application se relance, la carte déjà consultée s'affiche, les
  favoris, l'historique, le profil de véhicule et l'outil Mesurer répondent,
  et le planificateur s'ouvre sur le trajet déjà calculé. Ce qui attend le
  réseau : la recherche, le calcul d'itinéraire, les bornes et points
  d'intérêt, le trafic, les prix, la météo, les photos de rue.
- La page dit aussi POURQUOI le hors-ligne complet n'est pas promis : le
  graphe routier de la France pèse des gigaoctets et une page web sans serveur
  n'a nulle part où le mettre. Prétendre le contraire serait mentir sur la
  seule chose qui compte le jour où l'on est vraiment coupé du monde.
- Corrigé au passage : hors réseau, la recherche disait « momentanément
  indisponible, réessayez dans un instant ». Réessayer dans un tunnel n'a
  jamais ramené la 4G. Elle nomme désormais la cause et rappelle ce qui reste
  disponible.
- Tests : trois parcours qui coupent VRAIMENT le réseau et vérifient les
  promesses de la page une à une — une page qui énumère se démode en silence.

## [1.131.0] — 2026-09-08 — A11Y-MODALE-1

### Une page plein écran qui garde le focus, et le rend en partant
- Mesuré en tabulant l'application : la page des outils se déclare
  « fenêtre modale » — elle promet donc au lecteur d'écran que le reste
  n'existe plus — et la touche Tab en sortait aussitôt. **Dix arrêts derrière
  la fenêtre** (en-tête, champ de recherche, carte, rail, menu, commandes de
  la carte) avant d'y revenir. Une promesse tenue pour le lecteur d'écran et
  démentie par le clavier est pire que pas de promesse.
- En refermant, le focus tombait sur le corps du document : le parcours
  clavier repartait du haut de la page. Le code VOULAIT le rendre à la
  carte — mais `#carte` est un `div` sans `tabindex`, si bien que l'appel
  n'avait aucun effet et que rien ne le disait.
- Désormais : le fond devient inerte le temps de la page (ni tabulation, ni
  clic, ni lecture d'écran), le premier champ reçoit le focus à l'ouverture
  plutôt que la flèche de retour, et le focus revient en partant à la tuile
  d'où l'on venait — au bouton du menu si elle s'est refermée derrière, au
  canevas de la carte à défaut.
- Test : huit tabulations n'atteignent aucune commande du fond, et le focus
  rendu n'est jamais le corps du document.

## [1.130.0] — 2026-09-07 — FAVORIS-4

### Les favoris n’ont plus leur propre ascenseur
- Les amis d’Armelin, le 05/09 : « deux défilements ». Reproduit et mesuré le
  07/09 à 412 px, avec deux repères et huit favoris : le corps du menu
  défilait sur **1 214 px** et la liste des favoris sur **713 px** dans sa
  fenêtre de 220. Deux ascenseurs imbriqués font un piège au doigt : celui
  qu’on attrape dépend du pixel où l’on pose le pouce, et la liste avale le
  geste destiné à la page. La liste grandit désormais librement ; le corps du
  menu défile, lui seul, comme pour tous les autres volets.
- Les cartouches domicile et travail, eux, ne débordent plus : mesuré avec une
  adresse de quatre-vingts caractères, rien ne sort de l’écran.
- Test : le parcours ne lit pas la règle CSS, il mesure l’écran — tout
  `max-height` posé demain ailleurs dans ce volet le fera rougir aussi.

## [1.129.0] — 2026-09-07 — LOCALE-FR-2

### Une carte française qui ne dit plus « Map » ni « Close popup »
- Trouvé en tabulant l'application au clavier, comme le ferait un lecteur
  d'écran : le canevas de la carte se présentait comme **« Map »**, et la
  croix des fiches comme **« Close popup »**. MapLibre parle anglais par
  défaut.
- La cause tenait à trois traductions MORTES : `ScrollZoomBlocker.CtrlMessage`,
  `ScrollZoomBlocker.CmdMessage` et `TouchPanBlocker.Message` nommaient une
  API disparue de MapLibre 6. Elles n'avaient jamais servi, et rien ne le
  disait — une bibliothèque ne se plaint pas d'une clé qu'elle ne connaît
  pas, elle garde l'anglais. Table recopiée de la bibliothèque : neuf
  libellés ajoutés ou corrigés, dont la carte, les repères et les fiches.
- Tests : un test unitaire qui refuse toute clé inconnue de MapLibre (il
  aurait attrapé les trois mortes) et relit la table de `maplibre-gl` plutôt
  qu'une copie qui se périmerait ; un parcours qui relit TOUS les noms
  accessibles de la page et rougit sur le moindre libellé anglais.

## [1.128.0] — 2026-09-07 — PERF-4

### Le planificateur arrive au premier geste qui le demande
- Le plus gros module de l'application (40 Ko gzippés) quitte le morceau de
  démarrage : le rail porte le même volet « Itinéraire », et le module vient
  quand on l'ouvre — ou dès qu'un lien partagé porte un trajet, ou qu'une
  fiche dit « Y aller ». Le morceau de démarrage passe de **156 à 114 Ko
  gzippés** ; avec PERF-3 la veille, il aura maigri de 181 à 114.
- MESURÉ, PAS PROMIS (Lighthouse 13, mobile simulé, A/B croisé sur la même
  machine, sept passages contre sept, les deux paquets construits d'avance et
  mesurés en alternance) : note médiane 69 → 74 ; **premier affichage 2,6 s →
  2,4 s, à TOUS les passages** ; plus grand élément peint resserré de
  3,7–4,2 s à 3,6–3,8 s ; pire temps de blocage 1 030 → 680 ms.
- Ce que la suite a attrapé, et qu'aucun compilateur n'aurait vu : le
  cartouche d'une borne reçoit le planificateur par une interface dont deux
  méthodes sont OPTIONNELLES (`etatDansLePlan`, `basculerArret`). Les oublier
  ne fait rougir personne — sauf les deux parcours qui retirent et ajoutent un
  arrêt depuis la carte.
- Tests : une garde unitaire qui refuse un `import` statique du planificateur,
  et un parcours qui vérifie les deux sens du contrat — module absent au
  premier écran, volet présent et ouvrant du premier clic.

## [1.127.0] — 2026-09-07 — A11Y-CIBLE-1

### Le bouton d'installation n'écrase plus le champ de recherche
- Mesuré par Lighthouse (accessibilité), seul audit en échec : sur un écran
  de 412 px, le champ de recherche tombait à **22 px de large** — sous le
  minimum tactile de 24 — et le bouton « Installer l'application » le
  **recouvrait** (champ 123–145, bouton 131–271). La règle qui fait céder la
  marque « Infonovice Maps » quand l'en-tête se charge existait déjà, mais
  sous 400 px seulement : le défaut vivait juste au-dessus. Elle s'applique
  désormais jusqu'à 640 px. Le champ reprend 100 px, le bouton ne le touche
  plus, et l'en-tête reste sur UNE ligne — lui en donner une seconde coûtait
  40 px de carte (mesuré aussi).
- Accessibilité Lighthouse : 96 → **100**. Bonnes pratiques et référencement
  étaient déjà à 100.
- Test : à 412 px, le navigateur proposant l'installation, le champ fait au
  moins 24 px et les deux rectangles ne se touchent pas. Rouge sans le
  correctif (22 px), vert avec.

## [1.126.0] — 2026-09-07 — PERF-3

### Le bandeau de suivi quitte le morceau de démarrage
- Le bandeau de guidage ne sert jamais au premier écran. Il arrive désormais
  par `import()`, réclamé par le planificateur dès qu'un trajet existe. Le
  morceau de démarrage passe de 181 à 156 Ko gzippés.
- MESURÉ, PAS PROMIS (Lighthouse 13, mobile simulé, A/B croisé sur la même
  machine, six passages contre sept) : note médiane 66,5 → 70 ; **premier
  affichage 2,7 s → 2,6 s, à TOUS les passages** ; plus grand élément peint
  4,0–4,2 s → 3,7–4,1 s. Le gain est réel mais modeste : la note reste tenue
  par la quantité totale de JavaScript, dont le planificateur est l'autre
  moitié (PERF-2).
- Une première version préchargeait le bandeau au repos du navigateur : elle
  faisait TOMBER la note médiane à 60, le repos survenant dans la fenêtre de
  mesure. Retirée, et la raison écrite dans le code pour qu'on ne la remette
  pas.
- Tests : une garde unitaire qui dit l'intention (un `import` statique
  reviendrait en silence), et un parcours qui vérifie les deux sens du
  contrat — absent sans trajet, présent dès qu'un trajet existe.

## [1.125.0] — 2026-09-06 — AIRES-PICTOS-1

### Les aires d'autoroute : des pictogrammes dessinés, plus d'émojis
- Le panneau de l'aire à venir et sa pastille bleue portaient dix émojis
  (⛽ ⚡ 🍴 ☕ 🛒 🚻 🚿 🌳 🧸 🛏) : le dessin changeait d'un téléphone à
  l'autre, et un émoji absent laissait un carré vide. Dix pictos SVG au même
  trait que ceux des bornes (carburant, restauration, café et WC sont les
  mêmes dessins), en `currentColor` — le RESTE d'AIRES-1.
- Test : chaque signe du panneau est un SVG sans texte, la pastille aussi.

## [1.124.0] — 2026-09-06 — ZOOM-MOTS-2

### Le mot vivant du seuil : « carte éloignée, rapprochez encore »
- Sous les réglages des bornes, une ligne dit désormais de quel côté du seuil
  la carte est, avec la barre d'échelle telle qu'elle est écrite en bas à
  gauche : **« Carte éloignée (barre d'échelle : 50 km) : le réseau national
  en amas. Rapprochez encore pour voir toutes les bornes de la vue. »**, puis
  « Carte rapprochée (barre d'échelle : 500 m) : toutes les bornes de la vue
  sont interrogées. » — remise à jour à chaque déplacement. C'est le RESTE de
  ZOOM-MOTS-1 : les seuils étaient dits avec la barre d'échelle, l'écran ne
  disait pas encore où l'on en était.
- Test : la ligne cite la barre d'échelle réelle, change au zoom 13, revient
  au large.

## [1.123.0] — 2026-09-06 — SEARCH-1

### Deux commerces homonymes à deux cents mètres restent deux résultats
- Audit Codex (06/09) : le dédoublonnage de la recherche assimilait deux
  lieux de même nom dans un rectangle de trois cents mètres — deux
  « Carrefour City » à deux numéros de la même rue n'en faisaient plus qu'un.
  Quand les deux réponses portent un numéro de voie, c'est l'adresse qui
  tranche : deux numéros, ou deux noms de voie, sont deux établissements ; le
  même magasin vu par l'annuaire des entreprises (« 12 RUE DE RIVOLI 75001
  PARIS ») et par OpenStreetMap (« 12 Rue de Rivoli, 75001 Paris ») reste une
  ligne. Sans numéro, les trois cents mètres tranchent comme avant.
- Tests : le scénario de l'audit, même numéro autre voie, annuaire contre OSM,
  lecture des adresses (bis, 7B, boulevard abrégé, sans numéro).

## [1.122.0] — 2026-09-06 — FICHE-SOUS-ENTETE

### La fiche d'une adresse cherchée se pose sous l'en-tête, pas dessous
- Sur un écran bas (720 px), la fiche ouverte par une recherche montait
  depuis le point centré et son haut — la croix — passait sous l'en-tête
  flottant, que MapLibre ne connaît pas : mesuré à 36 px de haut de fiche
  pour 69 px de bas d'en-tête. Le vol de la recherche pose désormais le point
  plus bas, d'autant que l'en-tête est haut (mesuré à l'instant, parce qu'il
  s'enroule selon l'écran).
- Test : la carte ARRÊTÉE (un `poll` réussissait à mi-vol), haut de fiche
  sous le bas d'en-tête, et ce qui est sous le doigt à la croix est bien la
  croix.

## [1.121.0] — 2026-09-06 — PROCHAIN-PLEIN-1

### Le prochain plein, en vert, dans la barre dépliée
- La phrase verte de la barre du suivi (BARRE-2) annonçait la prochaine
  recharge ou étape ; un thermique n'y voyait rien. Elle dit désormais aussi
  le prochain plein du plan : **« Prochain arrêt — Plein : TotalEnergies,
  Auxerre — 1,720 €/L : dans 117 km · 1 h 48 »**. Une enseigne cochée en
  roulant refait le plan et pousse le nouveau prochain plein (et la réserve à
  l'arrivée) dans la barre, sans redémarrer le suivi.
- Tests : `pleinsAAnnoncer` (noms, prix, plan infaisable muet) ; le parcours
  thermique Paris–Lyon lit la phrase verte après avoir déplié la barre.

## [1.120.0] — 2026-09-06 — ZOOM-MOTS-1

### « Zoom 12 » ne veut rien dire : on parle avec la barre d'échelle
- Armelin : « il est indiqué que certaines informations seront visibles qu'à
  partir d'un zoom 12 ou zoom 15. Cela ne veut rien dire, il n'y a aucune
  indication du niveau de zoom sur la carte. » Les trois mentions parlent
  désormais de ce que l'usager voit : « carte rapprochée — barre d'échelle à
  1 km ou moins » pour les bornes, « à 100 m ou moins » pour les bâtiments
  en relief, « rapprochez la carte pour chercher un nom de station » dans
  le champ.

## [1.119.0] — 2026-09-06 — BARRE-2

### La barre du suivi telle qu'Armelin la décrit : pliée, trois chiffres ; dépliée, la suite
- « Menu plié, afficher seulement les kilomètres restants, la durée et
  l'heure d'arrivée sur une seule ligne. Menu déplié, afficher en plus
  l'autonomie restante à destination, puis les alertes Bison Futé en orange,
  puis une phrase en vert indiquant les kilomètres et la durée jusqu'à la
  prochaine étape ou arrêt de recharge planifié. » Fait tel quel : trois
  chiffres sur une ligne ; dépliée, une deuxième ligne pour la batterie ou la
  réserve à l'arrivée, le mode, l'alerte Bison Futé (orange), et **« Prochain
  arrêt — Recharge : Aire de Beaune : dans 42 km · 25 min »** en vert (ou
  « Étape 1 » pour une étape ajoutée). Les deux colonnes au téléphone de la
  1.116 sont retirées : elles répondaient à côté.
- Tests : trois chiffres sur une ligne et la batterie sur la deuxième ;
  prochain arrêt en vert (recharge, puis étape ajoutée à la loupe).

## [1.118.0] — 2026-09-06 — ATTENTE-1 · MODE-RETOUR-1

### Le chien au volant pendant les calculs, et le mode qui revient à la fin
- Armelin, trois fois : « on a l'impression que l'application a planté »
  — au recalcul à pied, au « Démarrer le suivi » d'un long trajet (3 à 8 s),
  au calcul automatique des arrêts de recharge. Un **chien au volant plein
  écran** avec une phrase dessous couvre désormais ces trois attentes
  (« Recalcul du trajet à pied… », « Préparation du suivi… », « Calcul des
  arrêts de recharge… », « Relevé des stations… ») et disparaît quand c'est
  prêt. Le calcul synchrone des arrêts laisse le navigateur peindre avant de
  commencer : le chien paraît vraiment, il n'attend pas la fin.
- **Le mode emprunté se rend** : « finir à pied » passait en piéton et y
  restait après l'arrêt du suivi. À la croix, le mode d'avant revient
  (voiture, moto, vélo), et la barre dépliée dit le mode courant
  (« Mode : À pied »).
- Tests : chien visible pendant une feuille de route simulée lente, caché au
  départ ; « À pied » dans la barre, « Voiture » coché après la croix.

## [1.117.0] — 2026-09-06 — AUDIT-1

### Premiers correctifs de l'audit Codex du 6 septembre (volet Maps)
- **Classement de la recherche** : la distance qui départage les résultats
  se mesure désormais en kilomètres équivalents, la longitude ramenée par le
  cosinus de la latitude. À 49° N, un lieu à 7,3 km vers l'est passait
  derrière un lieu à 8,9 km vers le nord. Test à sec ajouté.
- **Noms accessibles** : « Adresse de départ », « Adresse d'arrivée »,
  « Adresse de l'étape » — trois barres portaient le même nom que la
  recherche globale. Le nom de la carte ne parle plus de boutons Zoomer /
  Dézoomer en haut à droite (ils n'existent pas) : il dit où sont Me
  localiser, la boussole et le menu.
- Le P0 de l'audit (écran blanc) est corrigé en 1.116.0. Le reste du volet
  Maps est instruit à la feuille de route (dédoublonnage des commerces
  homonymes, corpus de requêtes annotées, contrat de route, fiche sous
  l'en-tête). Le volet Pro et Family est traité dans la conversation Maps Pro.

## [1.116.0] — 2026-09-06 — RETOURS-0609b

### L'écran blanc à la croix rouge : la vraie cause, trouvée par l'audit Codex
- Le nettoyage du marqueur d'arrivée retirait « le parent du div » — or
  MapLibre pose ce div DIRECTEMENT dans le conteneur de son canevas : c'est le
  canevas qu'on retirait. La carte restait blanche jusqu'au rechargement,
  seulement après une ARRIVÉE (avant l'arrivée, pas de marqueur, pas de
  défaut). Le correctif du matin (redimensionner la carte) traitait un autre
  effet et le dit désormais. Le guidage garde l'instance Marker et la libère
  par son API. Le parcours du bilan suit maintenant l'usager jusqu'au bout :
  canevas connecté et mesurable, carte qui bouge, second trajet sans
  rechargement — il échouait avant correction.
- **Le rectangle gris** à gauche des commandes : c'était le piéton de la
  barre (1.112), un bouton sans picto dimensionné. Il a son habit et son
  picto.
- **Les chiffres sur deux lignes au téléphone** : deux colonnes, deux
  rangées ; « moins d'une minute » devient « < 1 min » dans la barre. Le
  parcours téléphone vérifie qu'aucun chiffre n'est tronqué.

## [1.115.0] — 2026-09-06 — SOUVERAINETE-2

### Le mot « souverain » est retiré — et la page « À propos » dit pourquoi
- Armelin : « la notion de souveraineté n'a plus de sens : les certificats
  HTTPS sont fournis par Google Trust Services, le dépôt est hébergé sur
  GitHub et le site sur Cloudflare — des sociétés américaines soumises au
  Cloud Act. Le dialogue doit dire qu'on utilise une cartographie française
  et open source, et des API françaises ou européennes de préférence. »
- Fait : titre, description, balises de partage, données structurées et
  bandeau de l'accueil disent « cartographie française et open source » ;
  « À propos » gagne une section « Ce que l'hébergement ne permet pas de
  promettre » qui nomme GitHub, Cloudflare et Google Trust Services ; le
  README et la charte du projet (CLAUDE.md, contrainte 3) suivent. Les
  promesses tenues restent écrites : aucun traceur, aucun compte, aucun
  serveur à nous, données françaises ou européennes.

## [1.114.0] — 2026-09-06 — GRAPH-2

### Le chien au volant, en grand : dans le menu et sur le bilan du trajet
- Armelin : « le logo Infonovice avec le volant est tellement petit qu'on a du
  mal à le distinguer » — quarante pixels devant « Découvrir Maps Pro ».
- « La statistique du parcours s'affiche sur quatre lignes avec un grand vide
  au milieu […] ajouter l'image du chien avec le volant en gros à gauche des
  résultats » — fait : le chien à gauche, le titre et les chiffres à droite,
  les boutons sur toute la largeur. Deux icônes ajoutées (96 et 192 px)
  tirées du dessin original.
- Tests : taille du chien du menu mesurée ; sur le bilan, le chien est à
  gauche des chiffres et fait au moins 72 px.

## [1.113.0] — 2026-09-06 — RECHARGE-MODE-1

### Les arrêts de recharge et les pleins ne se planifient qu'en voiture
- Armelin : « en profil piéton avec une voiture électrique déclarée, un
  parcours d'arrêt aux bornes se calcule et s'affiche ; pareil à vélo ou à
  moto ». Le véhicule décrit ce qu'on possède, le mode ce qu'on fait
  aujourd'hui : à pied, à vélo ou à moto, plus de plan, plus de bornes du
  trajet sur la carte, plus de batterie à l'arrivée dans le résumé ni dans le
  suivi. La page « Arrêts de recharge » le dit et renvoie aux options.
- Test : plan en voiture, disparu à pied (page et résumé), revenu en voiture.

## [1.112.0] — 2026-09-06 — RETOURS-0609

### Retours d'Armelin du 6 septembre — le suivi, sur téléphone
- **Se garer** : en choisissant un parking, le trajet ÉTAIT recalculé vers
  lui — mais le nouveau tracé fait moins de 1,2 km, et la liste des parkings
  se rouvrait d'elle-même : « je revenais au menu de suggestions ». Le
  planificateur dit désormais que la destination est le parking, et la liste
  se tait.
- **Finir à pied, avant l'arrivée** : un bouton « Je me gare ici : finir à
  pied » dans la feuille des parkings, et un piéton dans la barre dépliée —
  pour qui se gare lui-même. La proposition à l'arrivée reste.
- **La loupe ne redemande plus la position** : le suivi la connaît, la
  recherche aussi.
- **À pied, pas de parking** : la proposition de se garer ne paraît plus en
  profil piéton.
- **L'écran blanc à la croix rouge** (Huawei Pura 70 Ultra, Chrome) : le
  canevas ne se redessinait pas quand l'en-tête et les rails revenaient ; la
  carte est redimensionnée et redessinée à l'arrêt du suivi, deux fois.
- **Trois chiffres au repos, quatre une fois la barre dépliée** : en portrait,
  la batterie ou la réserve à l'arrivée attend qu'on ouvre la barre.
- **La feuille des fonds à sa taille** en suivi : le choix des fonds était
  positionné en absolu et n'entrait pas dans la hauteur de la feuille — on
  défilait dans un timbre-poste.
- **Une étape ajoutée en roulant garde le plan** : le suivi repartait avant
  que le plan de recharge ne soit refait, et la frise perdait ses arrêts, la
  barre sa batterie à l'arrivée. Le planificateur pousse maintenant le plan
  refait dans le suivi, sans le redémarrer.
- Tests : parking (liste qui ne se rouvre pas ; « Je me gare ici »), recherche
  en suivi (pas d'invite), feuille des fonds mesurée, quatrième chiffre
  replié / déplié (recharge, véhicule), mesure des lignes par largeur.

## [1.111.0] — 2026-09-06 — JAUGE-SUIVI-1

### La réserve à l'arrivée pendant le suivi, pour un thermique aussi
- Le quatrième chiffre de la barre du suivi — « ~62 % à l'arrivée » pour un
  électrique — dit désormais, pour un thermique ou un hybride rechargeable,
  **« ~180 km à l'arrivée »** : l'autonomie carburant restante selon le plan
  des pleins. Le Copilote gagne une section « Carburant » qui le redit, en
  estimation, pas en relevé de jauge (le navigateur ne lit pas la voiture).
- Test : parcours E2E thermique — le chiffre est visible et en kilomètres.

## [1.110.0] — 2026-09-06 — PLEINS-CARTE-1

### Les pleins sur la carte, comme les recharges
- Les arrêts carburant du plan se posent sur la carte : les mêmes pastilles
  numérotées que les arrêts de recharge, avec **le prix du litre dans la
  pilule** à la place de la durée — c'est le chiffre qui décide d'un plein.
  Cocher ou décocher une enseigne redessine la carte avec le plan. Toucher
  une pastille ouvre une bulle : enseigne, adresse, prix, plein estimé en
  litres et en euros.
- Tests : pastilles pures (rang, prix, enseigne dans le nom) ; parcours E2E
  Paris–Lyon : trois pastilles « 1,720 / 1,650 / 1,800 €/L », une seule
  après le filtre TotalEnergies.

## [1.109.0] — 2026-09-06 — ENSEIGNES-1

### Les pleins par enseigne — Total, Leclerc, Shell… comme les réseaux de bornes
- Des amis d'Armelin : « filtrer les stations par enseigne (Total, Shell,
  BP, Avia…) comme les réseaux de bornes ». L'open data des prix n'a pas
  d'enseigne ; OpenStreetMap l'a. Une requête Overpass par plan (stations à
  3 km d'un tracé simplifié à 500 m), et chaque station de prix prend
  l'enseigne de sa voisine OSM à moins de 150 m — sans voisine, elle reste
  « inconnue », et le plan le dit.
- Sur la page des pleins : l'enseigne devant chaque arrêt, un volet
  « Enseignes préférées » avec les enseignes du trajet et leur nombre ;
  cochées, le plan se refait aussitôt, sans nouvel appel, en n'acceptant que
  celles-là (l'inconnue s'écarte : on a demandé Total). Le choix se garde
  d'un trajet à l'autre. Si OpenStreetMap ne répond pas, le plan reste et le
  dit.
- Tests : requête (une seule, tracé simplifié), lecture brand / operator /
  name et centre des chemins, appariement à 150 m, filtre du plan ; parcours
  E2E Paris–Lyon : TotalEnergies à Auxerre, E.Leclerc à Beaune, Mâcon
  inconnue ; cocher TotalEnergies ne garde qu'Auxerre.

## [1.108.0] — 2026-09-06 — MESURE-2

### Mesurer : les tronçons un à un, et la surface d'une figure fermée
- Armelin : « quand on ajoute plusieurs tronçons, afficher en dessous la
  distance entre chaque tronçon ; un bouton pour relier le premier point et
  le dernier afin de sceller une surface et afficher sa superficie et son
  périmètre ». Fait : la liste des tronçons sous le total (« 1 → 2 :
  1,11 km »), et **« Fermer la surface »** dès trois points — la figure se
  boucle, se teinte, et le relevé dit « surface 45 ha · périmètre 3,2 km »
  (m², hectares ou km² selon la taille) ; « Rouvrir le tracé » redit la
  longueur.
- L'aire est celle de la sphère (formule de Chamberlain & Duquette) : un
  carré d'un centième de degré fait 1,236 km², vérifié par le test.
- Tests : tronçons, aire (sens de parcours indifférent), périmètre,
  formats, bilan fermé / ouvert, polygone dessiné ; parcours E2E : trois
  points, tronçons listés, surface et périmètre, retour au tracé.

## [1.107.0] — 2026-09-06 — MENU-GRAPH-1

### Un menu moins « formulaire », et une corbeille pour les trajets habituels
- Armelin : « dans le menu, ça fait trop formulaire […] un logo de soleil
  jaune pour le jour et un logo jaune en forme de lune pour la nuit ; le
  logo du chien avec un volant à côté de Découvrir Maps Pro ». Fait : soleil
  et lune jaunes (et un demi-disque pour Auto) devant les mots du thème, le
  chien au volant devant le lien Maps Pro. Les mots restent : les pictos sont
  décoratifs, le libellé porte le sens.
- « Trajets habituels » : **une corbeille à côté de chaque trajet** l'oublie
  d'un geste, sans passer par « Tout oublier » ; l'oubli est écrit
  (IndexedDB) et le trajet ne revient qu'avec trois nouveaux calculs.
- Tests : couleur du soleil mesurée, chien présent ; corbeille qui oublie un
  seul trajet et tient au rechargement.

## [1.106.0] — 2026-09-06 — THERMIQUE-2

### Les pleins d'un thermique, planifiés comme les recharges d'un électrique
- Des amis d'Armelin : « pour un thermique, des arrêts stations-service
  seulement, toutes les deux heures, avec le prix à la pompe avant la
  station ». « Mon véhicule » a maintenant trois motorisations —
  **Électrique, Hybride rechargeable, Thermique** — et, pour les deux
  dernières, le carburant (gazole, SP95, SP98, E10, E85, GPLc), le
  réservoir, la consommation réelle et la jauge au départ. Le bilan dit
  l'autonomie carburant (« ~385 km : 50 L à 50 %, 6,5 L/100 km »).
- La page « Arrêts de recharge » planifie les **pleins** : stations à moins
  de 3 km de la route avec les **prix du jour** (open data prix-carburants),
  un arrêt avant la réserve de 40 km et à chaque pause de deux heures quand
  une station s'y prête, **la moins chère de chaque fenêtre**, le plein
  chiffré en litres et en euros, le total, l'autonomie à l'arrivée, et la
  station la moins chère du trajet. Sans station avant la limite : le plan
  le dit, il n'invente rien.
- **Hybride rechargeable** (question d'Armelin) : la batterie fait la ville,
  le réservoir fait la route — aucun arrêt de recharge n'est imposé, les
  pleins se planifient comme pour un thermique, et la batterie reste
  renseignable pour le rayon d'action.
- Dit en clair : l'open data des prix ne porte pas l'enseigne — le filtre
  par enseigne (Total, Shell…) viendra avec l'appariement aux stations
  OpenStreetMap. Pas de suivi de jauge pendant la navigation.
- Tests : plan pur (pause → la moins chère de la fenêtre, réserve, refus
  dit, pause sans station qui ne bloque rien), profil lu d'IndexedDB ;
  parcours E2E Paris–Lyon avec trois stations simulées : deux pleins,
  Auxerre puis Mâcon, Beaune la moins chère.

## [1.105.0] — 2026-09-06 — OUTILS-2

### Le volet « Outils » redessiné : une clé à molette, des tuiles, des pages plein écran
- Armelin, après essai de la 1.104 : « l'écran est complètement éclaté et je
  dois scroller sur ma droite pour voir la météo » ; « quand on clique sur
  Outils, tous les autres outils restent affichés, on doit scroller » ;
  « l'icône devrait être une clé à molette ; afficher uniquement des icônes
  — une règle, un soleil avec des nuages — et lancer la page en entier ».
  Fait : clé à molette, grille de quatre tuiles (Mesurer, Météo, Signal
  GPS, Ma position), et une page plein écran par outil — flèche de retour,
  Échap, aucun défilement latéral (mesuré par le parcours).
- **Météo** : le bulletin vit dans sa page — vingt-quatre heures en grille
  qui s'enroule, sept jours en lignes avec le temps en mots.
- **Signal GPS** (nouveau) : précision qualifiée (excellente / bonne /
  moyenne / faible), position, altitude, vitesse, cap, âge du relevé, nombre
  de relevés — mis à jour en direct, arrêté en refermant. Dit en clair : la
  liste des satellites n'est PAS accessible à une application web (l'API
  Geolocation ne l'expose pas) ; elle viendra avec l'application Android
  native. Armelin demandait « tous les satellites captés » : voilà ce que le
  web sait donner, et pourquoi pas plus.
- **Ma position** (nouveau) : un lien `#lieu=` vers l'endroit où l'on est,
  demandé au geste, nommé par la BAN, partagé par le téléphone ou copié.
  Rien ne part sans l'usager.
- Non retenu, à décider : la recherche vocale (micro). L'API Web Speech de
  Chrome envoie la voix aux serveurs de Google — interdit par la contrainte 3 ;
  Firefox ne la propose pas. Possible hors ligne dans l'application native.

## [1.104.0] — 2026-09-05 — METEO-VILLE-1

### La météo d'une ville, heure par heure puis sur sept jours
- Des amis d'Armelin (05/09) : « des outils dans le menu : la météo d'une
  ville au choix, heure par heure, et sur 7 jours ». Dans le volet
  « Outils » du menu, un champ (la même recherche que partout) ; la ville
  choisie pose son bulletin : vingt-quatre heures en frise (heure, symbole,
  température, pluie quand il y en a), sept jours en lignes (jour, symbole,
  min / max, pluie). Heures du LIEU, comme la météo d'arrivée. Source dite :
  Open-Meteo, la dérogation publique du 22/08.
- Mesurer et Météo partagent le volet « Outils » : le menu ne prend pas une
  rangée de plus (garde-fou de feuilles-basses).
- Tests : URL (journées, sept jours, fuseau), frise qui commence à l'heure
  courante du lieu, jours nommés, réponse incomplète refusée ; parcours E2E
  avec service simulé, bulletin puis panne dite en français.

## [1.103.0] — 2026-09-05 — MESURE-1

### Mesurer une distance sur la carte, point après point
- Des amis d'Armelin (05/09) : « des outils dans le menu : mesurer une
  distance A→B, et un parcours dessiné point à point ». Un volet « Mesurer »
  dans le menu ; « Commencer la mesure » referme le menu et pose un relevé
  flottant en haut de la carte, visible AVANT le premier geste (« Touchez la
  carte pour poser le premier point »). Chaque touche pose un point, le trait
  pointillé se dessine, le relevé cumule — « 3 points · 2,23 km à vol
  d’oiseau · dernier segment 1,11 km ». « Annuler le dernier point »,
  « Effacer », « Terminer » ; Échap termine aussi. Rien ne part sur le
  réseau : tout se calcule dans le navigateur.
- Dit en clair : « à vol d'oiseau » — une distance de carte n'est pas une
  distance de route.
- Le menu ne grossit pas pour autant : version et lien Maps Pro partagent
  une rangée (mesuré sur 844 px d'écran : 524 px avec la rangée en plus,
  489 px après — le garde-fou de feuilles-basses est à 523).
- Tests : calcul pur (formats, cumul, Paris–Lyon 391 km, dessin) ; parcours
  E2E au doigt sur téléphone, avec le garde-fou de hauteur du menu.

## [1.102.0] — 2026-09-05 — RECHERCHE-NAV-1

### La loupe du suivi : chercher un lieu en roulant, l'ajouter en étape
- Des amis d'Armelin (05/09) : « en mode navigation, il n'y a pas de bouton
  rond loupe permettant de chercher une adresse, une borne, une station ou
  un restaurant et de l'ajouter en étape ». Un bouton rond dans la colonne
  de droite, sous le fond de carte, rouvre la MÊME page de recherche plein
  écran (adresses BAN, lieux OSM, rail « À proximité », distances depuis la
  position). Le lieu choisi devient une **étape** du trajet en cours, le
  trajet se recalcule et le suivi repart sur le nouveau tracé. Hors suivi,
  le bouton n'existe pas : la barre du haut suffit.
- **Corrigé en passant** : « Y aller » sur une aire (AIRES-1) recalculait
  le trajet mais le bandeau continuait de suivre l'ancien tracé — le suivi
  repart désormais, et l'accueil du planificateur ne s'ouvre plus au volant.
- Tests : parcours E2E — bouton absent hors suivi, présent en suivi, page
  ouverte, suggestion choisie = requête d'itinéraire avec l'étape, suivi
  toujours actif, page refermée.
- CI : la trace Playwright d'un parcours en échec est conservée et publiée
  en artefact (« le sélecteur de fonds bascule en satellite » a rougi trois
  fois ce jour sur la CI, jamais en local, sans cause lisible).

## [1.101.0] — 2026-09-05 — MOTORISATION-1

### Électrique ou thermique : l'application ne présume plus la motorisation
- Des amis d'Armelin (05/09) : « le site est trop axé véhicule électrique,
  les arrêts recharge automatiques sont discriminants pour les thermiques ».
  « Mon véhicule » s'ouvre désormais sur un choix **Électrique / Thermique
  ou hybride**. En thermique : la batterie, le catalogue, les autonomies et
  les anneaux se retirent du panneau ; le planificateur ne place AUCUN arrêt
  de recharge et la page « Arrêts de recharge » dit pourquoi ; la barre du
  suivi n'affiche pas de batterie à l'arrivée ; la comparaison des variantes
  ne compte plus de recharge. Le repère de navigation et le nom du véhicule
  restent. Un profil enregistré avant, sans le champ, reste électrique :
  personne ne perd son plan.
- Dit en clair dans le panneau : « Les arrêts carburant et le prix à la
  pompe ne sont pas encore proposés » (THERMIQUE-2, à décider).
- Tests : lecteur `estThermique` (profil ancien, casse, types) ; parcours
  E2E — champs retirés, choix gardé au rechargement, page « Arrêts de
  recharge » explicite, pas de chiffre batterie en suivi.

## [1.100.0] — 2026-09-05 — RETOURS-AMIS-1

### Retours des amis d'Armelin — première fournée
- **La batterie à l'arrivée pendant le suivi.** « L'information est
  présente pendant la planification, mais disparaît pendant la navigation ;
  dans le Copilote non plus. » Un quatrième chiffre dans la barre du bas —
  « ~62 % à l'arrivée » — et une ligne « À l'arrivée, selon le plan » dans
  la section Batterie du Copilote. Il ne paraît qu'avec un plan de recharge :
  sans plan, aucun chiffre inventé. La rangée des chiffres se partage en
  trois ou quatre colonnes au lieu de s'enrouler.
- **Le message des repères manquants ne parle plus de panne.** « Repères
  OpenStreetMap indisponibles : ni limite de vitesse, ni schéma de
  rond-point » sonnait comme un défaut technique. Il dit maintenant
  « Limites de vitesse et ronds-points non relevés sur ce trajet : le
  guidage continue sans ces repères » — ce qui manque, calmement, et ce qui
  tient.

## [1.99.0] — 2026-09-05 — FOND-NAV-1

### Le fond de carte reste à portée pendant le suivi
- Les amis d'Armelin : « en mode navigation, il n'y a pas de petite pastille
  ronde permettant de gérer les fonds de carte, car cette option n'est
  disponible que dans le menu, masqué pendant la navigation. » Depuis NAV-2,
  le menu s'efface en suivi — et le sélecteur de fonds avec lui.
- **Un bouton rond dans la colonne de droite, seulement en suivi**, ouvre
  une feuille où le MÊME sélecteur vient se poser — déplacé, pas dupliqué :
  une seule vérité sur le fond, une seule préférence — et le rend au menu en
  se refermant, ou à l'arrêt du suivi. Hors suivi, le bouton n'existe pas :
  le menu suffit. Parcours E2E : déménagement et retour du sélecteur, fond
  photo appliqué, préférence conservée.

## [1.97.0] — 2026-09-05 — AIRES-1

### L'aire d'autoroute à venir — un panneau bleu, comme sur le bas-côté
- Armelin : « un petit panneau bleu à droite, sous le panneau de direction,
  indiquant les aires de repos à venir et leurs commodités sous forme de
  pictogrammes […] le nom de l'aire, sa distance restante en direct et le
  temps restant […] le nom du gestionnaire de réseau de bornes […] une
  pastille carrée qui se déplie automatiquement quelques kilomètres avant
  l'aire et se referme une fois l'aire dépassée […] une flèche Haut ou Bas
  pour l'aire suivante, un bouton "Y aller" pour l'ajouter en étape. »
  Livré tel quel : pastille carrée bleue sous le cartouche (sa hauteur est
  mesurée, la pastille ne le recouvre jamais), distance de la prochaine aire
  sur la pastille ; panneau bleu à inscriptions blanches : type et
  gestionnaire, nom, « dans 4,2 km · 3 min » (à la vitesse courante, à la
  moyenne du trajet à l'arrêt), pictogrammes en petits panneaux blancs
  (carburant et marques, recharge et réseaux, restauration, café, boutique,
  toilettes, douches, pique-nique, jeux, hôtel), rang « 1 / 4 », flèches,
  « Y aller ». Ouverture seule à 5 km, fermeture seule une fois l'aire
  dépassée de 300 m — et jamais de retour pour une aire que l'usager a
  refermée.
- **Mesuré avant d'écrire** (A6 Auxerre–Beaune, 78 objets) : les aires
  sont des surfaces `highway=services|rest_area` (les nœuds sans nom sont
  des refuges de nationale, écartés) ; `toilets=yes` est sur l'aire 55 fois
  sur 78 ; le reste est un semis de nœuds dans l'enceinte — carburant avec
  sa marque, café, boutique, bornes avec `network`/`operator`, jeux, tables,
  hôtel ; et deux aires se font face de part et d'autre : celle de l'autre
  chaussée est à GAUCHE du sens de marche. On ne garde que la droite.
- **Zéro requête de plus pour les aires** : elles voyagent dans le relevé de
  corridor qui part déjà au démarrage. Les commodités font UNE requête par
  trajet, autour des seules aires retenues, à la première ouverture. Les
  réseaux de recharge viennent d'OSM ET de l'index IRVE local — TOUS,
  préférences ou non : « quitte à m'arrêter, je préfère savoir ».
- Dix tests unitaires (côté du tracé, repli surface/nœud, commodités,
  réseaux, pictos, distances) ; deux parcours E2E (ouverture à 5 km, aire
  d'en face écartée de la requête, parcours des suivantes, fermeture à la
  main sans retour, fermeture seule au dépassement, « Y aller » qui
  recalcule le trajet avec l'aire en étape).

## [1.96.0] — 2026-09-05 — PRO-LIENS-1

### Trois portes vers Maps Pro, et une adresse stable
- Armelin (05/09) : « un lieu dans le menu indiquant un bouton Maps Pro »,
  « pouvoir cliquer sur le logo Infonovice Maps en haut à gauche », et en fin
  de trajet « Le trajet vous a plu ? Débloquez d'autres fonctionnalités ».
  Livré tel quel : une entrée « Maps Pro » dans le menu, près de la version ;
  la marque de l'en-tête devient un lien ; une ligne dans le bilan de fin de
  trajet. Une ligne et un lien à chaque fois — jamais une fenêtre qui
  s'impose : le client libre reste entier.
- **`/pro.html`, l'adresse stable** : une vraie page, lisible sans script,
  qui présente Maps Pro et conduit vers le site Pro (hébergement provisoire
  aujourd'hui, pro.maps.infonovice.fr demain). La destination change en une
  ligne dans cette page, jamais dans l'application.
- Sur la « page blanche en fin de parcours » : le bilan existait déjà à
  l'arrivée ; la page blanche vue hier était le canevas qui ne se dessinait
  plus (traité en 1.94.1 et 1.95.0), pas une absence d'écran de fin. Les deux
  ne se confondent pas ; la ligne Maps Pro ne prétend pas la soigner.

## [1.95.0] — 2026-09-05 — NAV-2 · FLECHE-1 · RETOUR-0409b

### Le plein écran de navigation, la flèche à portée, et la carte blanche cernée
- **Le cartouche prend le haut de l'écran.** Armelin et ses testeurs : « faire
  apparaître les panneaux de direction tout en haut de l'écran comme dans
  n'importe quelle application GPS […] gagner deux rangées afin d'afficher des
  indications plus grosses ». Pendant le suivi, l'en-tête entier, le rail du
  planificateur et le menu s'effacent ; le cartouche se pose sous l'encoche
  (mesuré : ≤ 24 px du haut contre ≈ 115 avant) ; instruction 19 → 23 px,
  distance 16 → 21 px, flèche 44 → 58 px ; la chaussée fléchée (voies)
  grandit avec — 28 → 40 px de haut, flèches de voie 17 → 24 px (« les
  flèches de positionnement sur la chaussée sont affichées trop
  petites »). Tout revient à l'arrêt du suivi.
  Conséquence assumée : « Effacer » n'est plus atteignable en roulant — on
  arrête d'abord (croix rouge). Un parcours le garde.
- **La flèche de virage n'arrive qu'à portée.** Sur le périphérique, « tourner
  à droite dans 4 km » avec une flèche à droite a fait prendre une sortie
  pour l'A1. Règle pure (`manoeuvreImminente`) : quarante secondes de route,
  entre 500 m (ville, arrêt, vitesse inconnue) et 1 500 m (autoroute). Loin
  de la manœuvre : « Continuez tout droit » en grand, flèche droite, et la
  manœuvre à venir en seconde ligne avec sa distance. Tout droit, arrivée et
  giratoire se montrent toujours. Trois tests unitaires, un parcours E2E ;
  les parcours qui lisaient « Tournez à droite » à 200 km lisent maintenant
  le cartouche entier.
- **La bulle d'un lieu ouverte en roulant reste sous le cartouche** :
  point recadré à 30 % sous le centre pendant le suivi, bulle plafonnée à
  48 % de l'écran et défilante — la croix ne passe plus derrière le panneau
  (le retour « Banques et DAB, place Félix-Éboué »).
- **La carte blanche, cernée.** Armelin a précisé : fond photo, relief 3D,
  « Se garer » pressé, puis la croix rouge. Rejoué dans un harnais avec ces
  quatre conditions : pas de canevas blanc, mais DEUX ERREURS RÉELLES à
  chaque remise du style sur fond photo — `layers.odonyme-abrege: missing
  required property "source"` (et `odonyme-desabrege`) : deux calques de
  noms de rues n'entraient jamais sur le fond photo, en silence. Or c'est
  exactement le chemin que MapLibre rejoue à une reprise de contexte WebGL
  sur téléphone (après une longue navigation, GPU chargé par la photo et
  les bâtiments 3D) : le voile se cache à la reprise, la remise du style
  bute, il ne reste rien à dessiner. Corrigé (source ajoutée, test unitaire
  qui exige une source sur chaque calque d'étiquette) ; et le chien de garde
  de 1.94.1 traite désormais un style SANS AUCUN CALQUE comme un style perdu.
  Cause non prouvée sur l'appareil, chaîne plausible fermée : on le dit tel
  quel.
- **Avenue du Général-Michel-Bizot, sens unique récent** : mesuré sur
  OpenStreetMap le 05/09, la voie porte déjà `oneway=yes` sur plusieurs
  tronçons ; l'itinéraire vient de la Géoplateforme (BD TOPO), mise à jour
  par campagnes. Ce n'est pas une erreur de code : c'est une donnée en
  retard chez le producteur. **Livré côté libre (SENS-1)** : le Copilote gagne une section
  « Carte » avec deux liens à la position courante — une note
  OpenStreetMap (sans compte) et cartes.gouv.fr (l'outil de signalement
  de l'IGN). Aucune donnée envoyée d'office : l'usager écrit et envoie.
  Reste en Pro : la vérification du sens des tronçons du trajet contre
  OSM.

## [1.94.1] — 2026-09-05 — RETOUR-0409

### Deux retours d'Armelin sur la v1.93, captures à l'appui
- **La feuille des parkings passait sous le disque de limitation.** « Quand
  la liste des suggestions de parkings apparaît, la liste est masquée par le
  panneau de vitesse dans les derniers résultats. » Cause mesurée dans la
  CSS : le disque de limitation (56 px, `left: 0`, 68 px au-dessus du repère)
  recouvrait le coin bas-gauche de la feuille, qui partait de 8 px. La
  feuille commence désormais après la colonne des disques (72 px), que la
  limite soit affichée ou non — une feuille qui sauterait au gré des
  tronçons serait pire. Parcours E2E sur écran de téléphone : aucune
  intersection des boîtes (contre-épreuve : il rougit sur l'ancienne CSS).
- **La carte blanche en fin de trajet, sans porte de sortie.** « J'ai une
  page blanche qui s'affiche. Impossible de faire revenir la carte, il faut
  rafraîchir la fenêtre. » BLANC-1 (04/09) ne couvrait que la perte de
  contexte WebGL — canevas NOIR, événement `webglcontextlost`, voile avec
  bouton. Ici le canevas est BLANC, l'interface vit, le filet des exceptions
  n'a rien vu, aucun événement. **La cause n'est pas reproduite** (le
  bandeau montrait « 14 m restants » et « à 165 m du trajet » à l'arrêt, sur
  fond photo). Ce qui est livré sans elle : un chien de garde qui REGARDE
  toutes les cinq secondes — style disparu (`getStyle()` vide, ce que
  MapLibre fait à la perte de contexte) : bandeau immédiat ; tuiles qui
  n'arrivent plus depuis 45 s EN LIGNE : bandeau aussi. Un bandeau
  refermable, pas un voile : un réseau lent n'est pas une casse, l'usager
  tranche. Le bouton « Recharger la carte » vide le cache et recharge,
  l'itinéraire vivant dans l'adresse. Deux parcours E2E (le bandeau paraît,
  se ferme, recharge).
- Question posée à Armelin pour reproduire : fond photo ? relief 3D ?
  « Se garer » ou « Finir à pied » venaient-ils d'être pressés ?

## [1.94.0] — 2026-09-04 — PERF-1

### La barre de recherche existe avant le script — Lighthouse Performance, mesuré pour la première fois
- **Lighthouse mobile en production, v1.92 : Performance 52, Accessibilité
  100, Bonnes pratiques 96, SEO 100.** La règle du projet exige ≥ 90 sur
  les quatre ; la 0.31.1 (26/08) n'avait mesuré que « trois axes ». Détail :
  FCP 2,6 s, **LCP 5,0 s**, **TBT 1 240 ms**, Speed Index 3,9 s.
- **Le plus grand élément peint est le texte « Rechercher une adresse… »**,
  et il n'arrivait qu'à 5,0 s — 4,3 s de « render delay » — parce que la
  barre naissait en JavaScript, après le téléchargement et l'exécution du
  bundle entier. Une coquille inerte (`.recherche-attente`, `aria-hidden`,
  `disabled`, hors tabulation) tient sa place depuis le HTML avec la
  géométrie EXACTE de la vraie barre ; le composant la retire en se posant.
  Un parcours E2E garde les deux promesses : elle existe sans script, et la
  vraie barre coïncide au pixel (pas de saut de page).
- **La coquille seule ne suffisait pas, et la mesure l'a dit** : dans la
  trace que Lighthouse observe, le script de module s'exécute AVANT la
  première image, la coquille n'est jamais peinte. La construction de la
  carte est donc différée de deux `requestAnimationFrame` : la première
  image part avec le HTML seul. Effet secondaire mesuré : la tâche longue
  du démarrage passe de 1 195 ms à 432 ms au plus (elle se scinde).
- **Mesure locale avant/après** (même poste, même émulation mobile, dist
  servi par `vite preview`), en toute honnêteté :
  · Lighthouse : Performance 68 → 67 (bruit de mesure ±4 sur cinq passes),
    FCP 2,6 s → 2,6 s, **LCP 3,9 s → 3,8 s — inchangé dans l'attribution
    de Lighthouse**, qui continue d'imputer le LCP au placeholder produit
    par le script ; TBT 620 → 700 ms (bruit) ; CLS 0,005 → 0.
  · Le navigateur, lui, le voit : `PerformanceObserver` (LCP), 4G lent +
    CPU ×4, viewport Lighthouse : **LCP = FCP = 784 ms**, élément = la
    coquille, aucun candidat postérieur. C'est la métrique que mesure
    Chrome chez l'usager (web-vitals, CrUX), pas celle du laboratoire.
  · Le score Lighthouse ≥ 90 n'est donc PAS atteint par cette PR ; la
    marche suivante est la tâche longue (PERF-2, feuille de route).
- **Ce que la mesure a aussi dit, et qui reste à faire (PERF-2, à la feuille
  de route)** : UNE tâche longue de 1,2 s dans notre bundle au démarrage —
  profil CPU ×4 : MapLibre ≈ 600 ms, notre code ≈ 450 ms, compilation
  ≈ 500 ms. `creerCarte` construit dix-sept composants d'un seul tenant,
  câblés entre eux. Les découper en tours d'horloge (et différer le
  planificateur et le bandeau de guidage, 360 Ko de source, jusqu'au premier
  appui) est un chantier à part.

## [1.93.0] — 2026-09-04 — RECHERCHE-11

### Le surnom devient l'enseigne — « McDo » trouve McDonald's
- **Mesuré sur le second banc (quatorze requêtes du quotidien) :
  « McDo Chennevières » rendait ZÉRO.** Overpass ne répond qu'à l'égalité —
  la marque s'y écrit « McDonald's », apostrophe droite — et SIRENE ne
  connaît que « MCDONALD'S FRANCE ». « Casto » rendait CASTOR CLEAN ;
  « Leclerc Créteil », des personnes nommées Leclerc, l'hypermarché
  s'appelant « E.Leclerc » dans OpenStreetMap (mesuré : « E.Leclerc
  Créteil » rend les deux magasins).
- **Un dictionnaire de surnoms, en tête de phrase seulement** : McDo,
  Macdo, Mac Do, McDonald(s) → McDonald's ; Casto → Castorama ; Carrouf →
  Carrefour ; Décat(h) → Décathlon ; Leclerc → E.Leclerc ; Leroy → Leroy
  Merlin. La phrase déjà canonique (« Leroy Merlin Lognes ») ne bouge
  pas ; « avenue du Général Leclerc » non plus — c'est une adresse.
  Le remplacement se fait AVANT la reconnaissance de commune et avant
  toutes les sources : la même phrase part partout.
- Parcours E2E qui regarde ce qui PART (la clause Overpass porte
  `"brand"="McDonald's"`, l'annuaire reçoit l'enseigne bornée à la
  commune), et tests unitaires du dictionnaire.
- **Attrapé par ce parcours** : `separerMotsColles` coupait « McDonald's »
  en « Mc Donald's » — son commentaire promettait le contraire depuis
  RECHERCHE-8 — et la clause `brand` ne trouvait rien ; seuls les objets
  dont le NOM porte « Mc Donald's » répondaient, par chance. La particule
  « Mc » reste collée désormais.
## [1.92.0] — 2026-09-04 — RECHERCHE-10

### Le nom exact passe devant le nom qui le contient
- **Le banc des douze requêtes passait 12/12 en v1.91 — et LIRE les rangs
  disait autre chose.** « Tour Effeil » rendait « SCI 43 CLER TOUR EFFEIL »
  devant la Tour Eiffel ; « Gare Saint Lazare », une société d'aménagement
  devant la gare ; « Stade de France », trois « SOC RESTAURANTS DU STADE
  FRANC » devant le stade (4e rang). Cause mesurée : à mots égaux, seule la
  distance au repère départageait, et depuis la vue France — à trois cents
  kilomètres des deux — c'est un tirage au sort. Un banc qui compte les
  réussites sans lire les rangs certifie une liste que l'usager ne
  reconnaît pas.
- **Le bruit du nom** : les mots du libellé que l'usager n'a PAS écrits.
  « Tour Eiffel » n'en porte aucun, la SCI en porte trois. **Additionné à un
  palier de distance** (~5 / 30 / 100 / 500 km) — et pas placé avant ni
  après elle : depuis Lyon, « gare lyon » rend toujours la Part-Dieu (à
  2 km, deux mots de bruit) avant la gare de Lyon de Paris (nom exact, à
  400 km) ; depuis Paris 16e, « Stade de France » rend le stade (12 km)
  avant le restaurant du Parc des Princes (1 km). Saint-Pierre-et-Miquelon
  (RECHERCHE-9) reste à sa place.
- **La commune écrite est le repère du classement.** Mesuré en v1.91 :
  « Castorama Ormesson » rendait trois « Castorama — Lieu de la carte »
  indiscernables, et le bon — celui de Chennevières, voisin
  d'Ormesson-sur-Marne — en TROISIÈME, derrière Vitry et Antony, plus près
  du centre de la France d'où l'application s'ouvre. « Collège Albert Camus
  Plessis-Trévise » rendait de même un collège de l'Essonne devant celui du
  Plessis. Quand la phrase nomme une commune, « le plus proche » se mesure
  depuis elle — depuis toutes ses homonymes, au plus près — la vue restant
  un repère à leurs côtés (garde-fou mesuré : « Mont Saint Michel » fait
  reconnaître « Saint-Michel », Aisne, à 300 km du Mont). Après :
  Chennevières et le Plessis au premier rang.
- **Les mots de la commune ne sont pas du bruit.** Second banc, quatorze
  requêtes du quotidien depuis le Val-de-Marne : « mairie plessis trevise »
  rendait la « Mairie » de la commune d'à côté devant « Mairie - Le
  Plessis-Trévise », parce que « Plessis » et « Trévise » — exclus des mots
  cherchés, puisque la commune situe — étaient comptés comme du bruit dans
  le nom. Le bruit se mesure sur TOUT ce qui a été écrit. Même remède pour
  « Aéroport Orly » (l'aéroport passe devant « AÉROPORTS DE PARIS (ADP) »).
- **Ce qui porte toute la phrase dans son nom passe devant ce qui n'en
  porte qu'une partie.** « Mont Saint Michel » fait reconnaître
  « Saint-Michel » comme commune, ne laisse que « Mont » à chercher, et un
  lieu-dit « Mont » des Pyrénées valait autant que ce qui s'appelle
  Mont-Saint-Michel. Un point de plus à qui porte les trois mots dans son
  NOM — la commune seule n'y a pas droit, et l'adresse ne compte pas
  (mesuré dans l'heure : comptée, elle donnait le point à toute fiche
  SIRENE de la commune, « LAURENT PICARD, avenue Ardouin » devant le
  magasin « Picard »).
  Mesuré au passage : l'index `poi` de la Géoplateforme ne connaît PAS le
  Mont-Saint-Michel (cinq collines homonymes, pas l'abbaye) ; c'est la BAN
  qui le porte, en commune.
  Le second banc reste hors dépôt (mesure) ; il a aussi révélé que « McDo »
  ne rend rien — c'est le chantier suivant.
- **Deux objets OSM du même lieu font UNE ligne** : le nœud du magasin et
  son bâtiment tombaient de part et d'autre d'un arrondi au millième de
  degré une fois sur deux. Même nom à trois cents mètres près = même lieu ;
  deux tabacs à cinq cents mètres restent deux tabacs.
- **Un lieu de la carte porte son adresse** quand OSM la connaît
  (ADRESSE-POI-1 réutilisée), la commune à défaut, « Lieu de la carte » en
  dernier recours — « aucune information sur l'adresse du lieu » était le
  retour d'Armelin.
- Mesure de contrôle avant/après sur le vrai code (`scripts/essai-douze-requetes.ts`)
  consignée dans la PR. Bundle : 157,7 Ko gzippés hors MapLibre (budget 300).
- La feuille de route ferme un fossile : « Accessibilité `role="application`
  — sa propre PR » était résolu depuis la PR #48 (27/08), au chapitre
  « Limites connues » même ; la ligne avait ressuscité sous le pilote union.

## [1.91.1] — 2026-09-04 — DOCS-3

### La feuille de route s'instruit et se répare
- **VINFAST-1** : la proposition d'Armelin (connecter sa VF8 Plus pour lire
  le SOC réel) est VÉRIFIÉE et instruite — API non officielle
  (rétro-ingénierie), banc d'essai local remis, impossible dans le client
  libre (CORS + mot de passe de compte-voiture côté client), prolongement
  naturel de SOC-EDIT en Maps Pro. Attend son essai et sa décision.
- **Le fossile « itinéraires A/B/C » se ferme** : l'étude était faite
  (27/08) et la fonction livrée (« Comparer trois itinéraires ») — la ligne
  avait ressuscité sous le pilote union. Reconfirmé par mesure le 04/09 :
  `optimization=shortest` rend zéro ; sans-autoroute reste le seul vrai
  choix.

## [1.91.0] — 2026-09-04 — RECHERCHE-7

### L'annuaire de l'administration entre dans la recherche — la sixième source
- Le chantier qu'Armelin a dit « le plus important » (03/09) : « si un
  utilisateur teste l'application et que ses 3 premières adresses ne
  fonctionnent pas, c'est un utilisateur qui quitte sans jamais revenir. »
  Des trois volets de son instruction, deux étaient livrés (la page plein
  écran, la géolocalisation au consentement) — voici le troisième.
- **api-lannuaire.service-public.fr** — Licence Ouverte, sans clé, CORS
  ouvert : mairies, préfectures, centres publics. **Mesuré avant d'écrire
  une ligne** : « mairie plessis trevise » y vit dans le NOM de la fiche ;
  « INRAE Beaucouze » rend ZÉRO (le centre s'appelle « … Pays de la Loire -
  Angers », Beaucouzé est sa commune) ; `search(nom) AND search(adresse,
  commune)` rend le centre — la requête n° 6 du banc, enfin comblée.
- Deux appels au plus, comme l'annuaire des entreprises : un national sur
  la phrase, un borné à la commune reconnue. Les coordonnées vivent en
  CHAÎNES dans une chaîne JSON : le vide se rejette avant conversion et
  (0,0) après — la leçon de l'île Nulle, appliquée d'avance.
- L'hôte entre dans la CSP dans le même commit (la leçon du
  « Failed to fetch » silencieux), et dans les gabarits des dix parcours
  qui énumèrent les sources.

## [1.90.1] — 2026-09-04 — DOCS-2

### Corrigé — la feuille de route ressuscitait ses chantiers fermés
- Le pilote de fusion `union` garde les deux côtés d'un conflit — c'est son
  office — mais un RETRAIT n'est pas une insertion : chaque instruction
  fermée en la retirant sur sa branche revenait à la fusion. Huit doublons
  périmés (RECHERCHE-9, RAIL-DISTANCE, FERMEE-1 ×2, BIS-2, RESEAU-2,
  TEMPS-POI-1, BLANC-1) cohabitaient avec leurs entrées livrées.
- Ils sont retirés — chacun seulement après vérification que son entrée
  « livrée » existe. La leçon est consignée : sous `union`, on FERME un
  chantier en le transformant en entrée livrée AU MÊME ENDROIT, on ne le
  supprime pas.

## [1.90.0] — 2026-09-04 — SOC-EDIT

### Le Copilote montre la batterie estimée — et se laisse corriger par le réel
- Armelin, 03/09 : « afficher dans Copilot le taux de batterie estimé à
  l'instant T et pouvoir renseigner à côté la valeur réelle pour que le
  planificateur voie s'il surestime. »
- La section **Batterie** du Copilote affiche « Estimée maintenant : ~54 % —
  une estimation, pas un relevé » : l'interpolation suit les ancres du plan
  (départ, arrivée/départ de chaque arrêt, arrivée finale), et se dit pour
  ce qu'elle est.
- **La correction** : on saisit le % affiché par le véhicule, et le plan se
  refait depuis la position — par le chemin ordinaire de la reprise.
  **L'écart s'affiche** (« l'estimation disait ~54 %, écart −7 points ») :
  c'est toute la demande. **Rien ne s'apprend en silence** : la valeur
  s'écrit dans le profil du véhicule — le champ « Charge (SOC) » la montre —
  et la marge de prudence reste celle de MARGE-1.

## [1.89.0] — 2026-09-04 — BADGE-1

### Le filtre des badges arrive — en approximation d'itinérance, et il le dit
- Les testeurs, en 1.60 : « si je coche Plugsurfing et Chargemap, la carte
  devrait m'afficher tous les réseaux et bornes compatibles avec mes deux
  badges. »
- **Mesuré le 03/09 sur le schéma IRVE : aucun champ de compatibilité e-MSP
  n'existe** — la couverture d'un badge est une donnée commerciale sans API
  ouverte. Promettre « compatible Chargemap » serait inventer.
- L'approximation, décidée par Armelin le 04/09 : une case **« Accessibles
  en itinérance (badges) »** — jugée sur l'identifiant AFIREV
  (`id_station_itinerance`), la seule donnée publique qui parle des badges.
  Une station raccordée accepte la grande majorité d'entre eux, **et la
  note du panneau dit exactement cette limite** : jamais un badge précis.
- La règle est UNIQUE (carte par emprise, index national, plan de recharge
  du trajet — via `stationPasseFiltres`), le rappel « Filtres actifs » la
  nomme, « Tout afficher » la libère, et le choix survit au rechargement.

## [1.88.0] — 2026-09-04 — DESKTOP-1

### Corrigé — le volet des POI respirait mal sur grand écran
- Armelin : « en mode desktop, le menu du filtre des POIs est très étriqué
  alors que sur un écran d'ordinateur il y a plus de place que sur un
  smartphone. La ligne borne de recharge est écrite sur deux lignes au lieu
  d'une seule en version mobile. »
- Le volet était taillé pour 360 px d'écran et gardait 300 px partout : à
  cette largeur, « Bornes de recharge » + la roue + le badge ne tiennent
  pas sur une ligne. À partir de 900 px d'écran, il passe à 400 px — et le
  parcours MESURE la largeur réelle et la hauteur de la puce (une ligne :
  32 px ; deux : 44 et plus). Contre-épreuve faite.

## [1.87.0] — 2026-09-04 — RAIL-DISTANCE-ROUTE

### La distance par la route : mesurée, jamais estimée
- La feuille de route portait la piste d'une estimation « ≈ vol d'oiseau
  × 1,25 » pour dire la distance par la route dans les listes. **La mesure
  l'a rejetée** : sur huit paires relevées le 04/09 (Paris intra-muros,
  banlieues est, Nantes, Lille, Marseille, Toulouse), le rapport
  route / vol d'oiseau va de **1,21 à 2,33** — les sens uniques et les
  fleuves ruinent toute constante, et le pire frappe les COURTES distances,
  l'usage même des listes « à proximité ». Un « ≈ » aurait menti là où il
  servait le plus.
- La réponse honnête : **la rangée « Temps de trajet » (🚗 🏍️ 🚲 🚶) de la
  fiche des lieux s'étend à la fiche destination** — celle qui s'ouvre
  depuis la recherche et le rail. Du MESURÉ, une requête par appui, sur LE
  lieu qu'on regarde. Le module est partagé (`temps-trajet`) : un seul
  habit, un seul comportement pour toutes les fiches.
- Les listes, elles, disent désormais « à vol d'oiseau » en toutes lettres
  (livré avec les filtres du rail).

## [1.86.0] — 2026-09-04 — FILTRE-RAIL

### Les lieux à proximité se filtrent — cuisine, et « ouvert maintenant »
- Armelin, 04/09 : « afficher un bouton de filtre dans la section des POIs à
  proximité de la barre de recherche : filtrer le type de cuisine recherché,
  Italien, Chinois, Français, Burger… et sur les horaires d'ouverture afin
  de n'afficher que les POIs encore ouverts autour de nous. »
- Des puces au-dessus de la liste du rail : **« Ouvert maintenant »**, et
  **les cuisines réellement présentes** dans les résultats, comptées puis
  traduites — proposer « Italienne » sans italien à 5 km promettrait du
  vide. Tout se filtre EN MÉMOIRE : les étiquettes OSM sont déjà dans la
  réponse, zéro requête de plus.
- **Les masqués se disent** : « ouvert maintenant » ne conclut que sur des
  horaires qu'on sait évaluer (la règle des fiches) — les fermés et les
  sans-horaires sont comptés dans la phrase d'état, jamais évaporés.
- **Chaque ligne dit sa cuisine** (remarque du 04/09 au réveil) :
  « Italienne · 3 rue X » — la première cuisine déclarée dans OpenStreetMap,
  traduite, devant l'adresse. C'est elle qui départage deux restaurants
  voisins.
- Et la distance de la liste s'assume : « à vol d'oiseau », écrit.

## [1.85.0] — 2026-09-04 — BLANC-1

### L'écran blanc de fin de trajet a une explication — et l'alerte n'est plus enterrée
- Armelin : « à la fin du parcours, écran blanc. Obligé de rafraîchir la
  page pour faire revenir la carte. »
- **L'alerte « carte perdue » existait depuis le 01/09** — le téléphone qui
  reprend la mémoire graphique laisse un canevas blanc, et un message avec
  « Recharger la carte » devait paraître. MESURÉ : elle vivait à z-index 5,
  sous l'en-tête (20) et les bandeaux (30), ET dans le conteneur de la
  carte, dont le contexte d'empilement la plafonnait de toute façon. En
  guidage, l'écran restait blanc et le bouton de survie était enterré sous
  l'interface. Elle vit désormais sur le body, au niveau de la modale —
  rien au-dessus — et le parcours MESURE (elementFromPoint) qu'elle
  recouvre jusqu'à la bande de l'en-tête.
- **Et les casses muettes se disent** : une exception non rattrapée affiche
  désormais un bandeau — « Quelque chose s'est cassé » — une fois, avec le
  bouton Recharger et la croix. Un aveu, pas un pansement : si un défaut
  laisse encore un écran figé, l'usager saura au moins qu'il y a eu casse.
## [1.84.0] — 2026-09-04 — TEMPS-POI-1

### La fiche d'un lieu donne le temps de trajet, par mode, à la demande
- Armelin, 04/09 : « quand je clique sur un POI, ça devrait afficher le
  temps de trajet de ma position jusqu'à ce POI si j'y allais en voiture, à
  pied, vélo ou moto. Ça devrait faire partie des informations du POI en
  plus de l'adresse et des horaires. »
- Quatre boutons (🚗 🏍️ 🚲 🚶) entre l'adresse et les horaires. **Chaque
  appui coûte une requête, aucune ne part d'office** — les quotas sont un
  bien commun, et le parcours COMPTE les requêtes. Le moteur public ne
  connaît que la voiture et le piéton : la moto partage la voiture, le vélo
  se déduit du chemin piéton (la règle du planificateur, dite
  « estimation ») — quatre modes, deux requêtes au plus, mises en cache.
- **Sans position, pas de promesse** : l'appui renvoie au bouton « Me
  localiser » — jamais une requête depuis un point inventé.

## [1.83.1] — 2026-09-04 — FLAKE-1

### Deux parcours instables sous charge sont durcis
- Sous la charge d'une suite complète, deux parcours mordaient par
  intermittence (verts isolés, deux échecs chacun le 04/09) : le relief 3D
  lu UNE fois alors que la frame de rendu peut être en retard sur les
  tuiles, et le sondage des caches détruit par le rechargement qu'il
  surveille (« Execution context was destroyed »).
- Le relief se SONDE désormais ; la navigation n'est plus un échec du
  sondage des caches — on repolle sur la page d'après. Quinze passages
  d'affilée sans un rouge.

## [1.83.0] — 2026-09-04 — FAVSEL-1

### Le sélecteur de favoris du planificateur porte l'émoji de la liste
- Armelin, nuit du 04/09 : « quand je clique sur Favoris, je vois mes
  favoris apparaître mais juste sous forme de texte. Ils n'ont même pas
  l'émoji correspondant à la liste de favoris dans laquelle ils sont censés
  être. »
- Chaque ligne porte désormais **l'émoji de sa liste**, en première colonne
  — même repli que la carte : un favori d'avant les listes ou une liste
  effacée retombent sur « Lieux favoris » (⭐), jamais une ligne nue.
- Et **le filtre connaît la liste** : taper « restaurants » rend les lieux
  de cette liste — c'est le mot que l'usager a choisi pour ranger.

## [1.82.1] — 2026-09-04 — AUDIT-3

### Corrigé — une panne du registre npm n'est pas une vulnérabilité
- Les trois essais d'AUDIT-2 sont tombés d'affilée sur une panne npm
  prolongée (cinq minutes de pendaison chacun) : la file de fusions était
  paralysée alors que TOUS les tests passaient.
- La panne se reconnaît à son message (« audit endpoint returned an
  error ») : elle s'avertit en tête de run, elle ne bloque plus. **Une
  vraie vulnérabilité bloque toujours** — rien n'est assoupli sur le fond.
  Et un délai réseau d'une minute remplace les cinq de pendaison.
## [1.82.0] — 2026-09-04 — RESEAU-2

### Taper un nom de station rend une liste, pas un silence
- Armelin, quatrième signalement : « on voit en exemple écrit McDonald et si
  je tape McDonald, il ne se passe absolument rien. »
- **Reproduit le 04/09** : le mécanisme répondait — message honnête, rappel
  « Bornes filtrées : nom McDonald », carte filtrée — mais au zoom France la
  couche des bornes n'existe pas : rien ne changeait à l'écran. Une
  recherche qui aboutit doit rendre quelque chose qu'on peut TOUCHER.
- La frappe rend désormais **la liste des stations qui portent ce nom**
  (l'index national est déjà en mémoire — c'est lui qui donne les réseaux),
  le compte en tête, les huit plus proches d'abord, chacune avec sa
  distance. **Le choix allume la couche des bornes et vole vers la
  station** : rejoindre une station sans la voir referait une fonction
  cachée.
- L'index arrive parfois APRÈS la frappe : les stations paraissent alors à
  son arrivée — celui qui a déjà tapé n'a pas à retaper.
## [1.81.1] — 2026-09-04 — AUDIT-2

### Corrigé — l'audit de la CI encaisse les pannes du registre npm
- Depuis le retrait de l'ancien point d'audit, le registre npm rend des 503
  par vagues : deux CI vertes sur tout le reste ont été perdues sur ce seul
  pas dans la nuit du 04/09, à vingt-cinq minutes la relance.
- L'étape fait désormais trois essais espacés d'une minute. Un vrai
  problème de dépendances échoue trois fois pareil ; une vague de 503, non.

## [1.81.0] — 2026-09-04 — FERMEE-1

### Une route coupée offre son contournement — et longer l'itinéraire finit par recalculer
- Armelin, capture A4 à l'appui : « le GPS m'affiche le message [route
  fermée] mais me force quand même à entrer sur l'autoroute fermée. J'ai
  longé l'autoroute par une rue parallèle, le GPS me localisait bien sur la
  route à côté mais a conservé le tracé sur l'autoroute fermée. »
- **Le moteur public ne sait pas éviter une fermeture** — aucun paramètre ne
  le permet (mesuré les 21 et 28/08). Ce qu'on peut faire honnêtement :
  OFFRIR le geste. L'annonce d'une route coupée ou d'un obstacle porte
  désormais un bouton **« Chercher un contournement »** — le même circuit
  que l'itinéraire bis : une route qui s'écarte d'ici, mesurée, jamais
  promise. Les travaux et bouchons ne l'offrent pas : six kilomètres de
  détour pour un cône de chantier seraient pires que l'attente.
- **La bande aveugle 30–50 m est fermée.** L'aimant lâche à 30 m, le
  hors-route commençait à 50 m : sa rue parallèle vivait pile entre les
  deux — localisé juste, jamais recalculé. Trente secondes tenues au-delà
  de l'aimant valent désormais un recalcul : un virage ou un échangeur ne
  durent pas trente secondes, une parallèle si.
## [1.80.0] — 2026-09-04 — MAJ-2

### Corrigé — « Mise à jour » pouvait être un bouton mort
- Armelin : « quand je clique sur "Mise à jour", il ne se passe absolument
  rien et je dois cliquer sur "Plus tard" pour fermer cette fenêtre. »
- **La course des livraisons rapprochées** : entre l'annonce et le clic, un
  nouveau déploiement peut remplacer le worker en attente — le SKIP_WAITING
  part alors dans le vide et le rechargement n'arrive jamais. Huit
  livraisons le 04/09 : c'était le cas courant, pas l'exception.
- Le clic est désormais SECOURU : après 2,5 s sans prise de contrôle, on
  relit l'état réel (worker en attente → on lui redit ; remplaçant en cours
  d'installation → on attend qu'il soit prêt ; plus rien → la version est
  déjà active, on recharge). Et après 8 s, **dernier recours** : la page
  recharge quoi qu'il arrive — au pire elle revient au même état, ce qui
  vaut toujours mieux qu'un bouton figé.
- La logique est pure (dépendances injectées) et testée à sec : six
  scénarios, dont la course exacte de sa capture.
## [1.79.0] — 2026-09-04 — BIS-2

### Corrigé — l'itinéraire bis n'empile plus d'étapes
- Armelin, en 1.74 : « quand je cliquais sur Itinéraire bis, ça rajoute
  automatiquement une étape supplémentaire dans la planification et le GPS
  insiste pour me faire revenir dans tous les lieux où j'ai cliqué sur le
  bouton, au lieu de recalculer simplement un autre itinéraire. »
- **Le point latéral du bis était adopté comme étape ordinaire** : visible
  dans la liste du planificateur, survivant aux recalculs, empilé à chaque
  appui. C'est un MOYEN de forcer la divergence, pas un lieu où aller.
- Il vit désormais à part, injecté dans la requête au moment du calcul, et
  **il se dissout** : au recalcul hors-route (on a quitté la route — il a
  servi, ou ne rime plus à rien), quand on se gare, quand on efface. Un
  nouveau bis le REMPLACE, jamais ne l'empile.
- Contre-épreuve mordante : remettre le via dans les étapes fait échouer le
  parcours sur la première assertion.
## [1.78.0] — 2026-09-04 — DEST-2

### La fiche destination gagne ses deux gestes, et son marqueur dit qui il est
- Armelin, en 1.74 : « je ne peux pas réduire la fenêtre d'information du
  POI. Je peux la fermer mais pas la réduire. Et quand je ferme la fenêtre,
  un point de géolocalisation bleu apparaît à l'emplacement du POI mais ne
  disparaît pas. »
- DEST-1 avait fait de la croix une réduction MUETTE — le marqueur restait
  en poignée sans que rien ne le dise, et il passait pour un fantôme.
  Désormais : **« Réduire au marqueur »** garde la poignée (le marqueur
  rouvre la fiche), **la croix efface tout**. « Y aller » réduit — c'est le
  départ du trajet qui effacera.
- **Le marqueur passe au rouge** : sa teinte bleue se lisait comme un point
  de position — il est une destination, il en prend le pictogramme.

### Et l'adresse manquante se demande à la BAN
- Armelin, sur un restaurant du rail : « je ne vois aucune adresse
  apparaître pour ce POI à part le bouton Y aller ».
- Les lieux d'OpenStreetMap sans étiquettes addr:* n'avaient que leur
  famille en guise de contexte. Même recette que les fiches de lieux
  (ADRESSE-POI-1) : la BAN, une fois, à l'ouverture — « Adresse la plus
  proche : … », car elle n'est pas « l'adresse déclarée ». Et « Y aller »
  porte l'adresse trouvée dans le champ destination : elle se dicte.

## [1.77.0] — 2026-09-04 — SCROLL-1

### Corrigé — la liste de résultats se laisse enfin faire défiler au doigt
- Armelin, en 1.74 : « il est impossible de scroller dans cette fenêtre.
  Quand je touche l'écran ça sélectionne directement la ligne où j'ai appuyé
  pour tenter de scroller. »
- **La sélection partait au premier contact du doigt** — avant de savoir si
  le geste allait être un défilement. Elle part désormais au RELÂCHER, s'il
  n'a pas bougé de plus de dix pixels ; un vrai défilement émet
  `pointercancel` et ne choisit rien.
- Contre-épreuve au doigt, et elle a mordu DEUX FOIS : un premier parcours
  au geste synthétisé passait avec l'ancien code (ce geste-là scrolle sans
  délivrer de pointerdown) ; le parcours final envoie de VRAIS événements
  touch, et échoue sur l'ancien code comme il se doit.

## [1.76.0] — 2026-09-04 — MASCOTTE-2

### Corrigé — la mascotte et le favicon étaient en 404 en production
- Armelin, en 1.74 : « j'ai un carré avec une image cassée […] tout à droite
  de la barre de recherche ». C'était le chien à la boussole de LOGO-1 — et
  le favicon de l'onglet était mort aussi.
- **Le poste de travail les servait, la production jamais** : l'exception
  « !public/*.png » du .gitignore n'était pas récursive, et les icônes de
  public/icones/ n'entraient jamais au dépôt — git add les ignorait en
  silence. Les sources canoniques de /brand étaient dans le même cas, alors
  que la feuille de route les disait livrées.
- Un parcours vérifie désormais que CHAQUE icône référencée — favicon,
  apple-touch, mascottes, manifeste PWA — répond. Contre-épreuve faite : le
  parcours vire au rouge dès qu'un fichier manque au dist.

### Et le chien meuble la page de recherche vierge
- Armelin : « ce serait bien de l'égayer avec un des logos de Chien en plein
  milieu du vide blanc en attendant que l'utilisateur tape un texte et que
  le logo disparaisse pour laisser apparaître les résultats ».
- Le chien à la boussole (192 px, même recette que les icônes) s'affiche au
  centre de la page vierge et s'efface devant la saisie comme devant les
  résultats du rail — trois sélecteurs CSS, pas une ligne de script.
## [1.75.0] — 2026-09-04 — MES-POI-1

### Les favoris paraissent sur la carte, avec l'émoji de leur liste
- Armelin, le 03/09 : « lorsqu'on utilise la liste des favoris et qu'on
  enregistre des POI avec un émoji, ce serait bien de voir apparaître les
  émojis en question sur la carte. Il faudrait ajouter un filtre "Mes POIs"
  pour afficher ou masquer ses propres POI. »
- **Chaque favori porte l'émoji de sa liste**, dans un disque cerclé de sa
  couleur — le même langage que les pastilles de familles. Les favoris
  d'avant les listes et les identifiants orphelins d'un vieil import
  replient sur « Lieux favoris » : aucun favori ne reste invisible, c'est
  le défaut même qu'on corrige.
- **Visibles d'emblée** : livrer la couche éteinte referait une fonction
  cachée — la règle du projet dit ce qu'elle vaudrait. La puce « Mes POI »
  de l'entonnoir les range, et le choix survit au rechargement.
- Un appui ouvre la fiche du favori — nom, adresse d'origine, « Y aller » —
  et retirer un favori l'efface de la carte à l'instant : elle ne ment
  jamais.
- **Rien ne sort du navigateur** : c'est la seule couche de la carte qui ne
  coûte rien à personne — les favoris restent en IndexedDB, la couche les
  dessine sur place.
## [1.74.1] — 2026-09-04 — CI-NODE-24

### Corrigé — l'audit des dépendances tombait sur un point de terminaison retiré
- La CI de la PR #222 a viré au rouge sur un code sain : le npm 10 embarqué
  par Node 22 appelle l'ancien point d'audit de npmjs, dont le retrait a
  commencé ce jour même (« This endpoint is being retired », 400). npm 11
  parle au point « bulk ». Mesuré : même commit, audit rouge en npm 10,
  vert en npm 11.
- La CI et le déploiement passent à Node 24 — celui des postes de travail.
- **Et l'aveu de procédure** : la fusion de la PR #222 est partie AVANT la
  lecture du verdict, deux commandes enchaînées sans porte. Le code était
  sain (toutes les étapes de tests avaient passé, la suite locale complète
  aussi) — la règle reste violée, et la parade est la même que pour les
  scripts : le verdict se lit AVANT le geste, jamais dans la même commande.

## [1.74.0] — 2026-09-04 — RAIL-POI-1

### La page de recherche vierge propose les lieux à proximité
- Armelin, le 03/09 : « il faudrait mettre en place un rail coulissant de
  catégories de POI sous la page de recherche vierge. Genre les restaurants à
  proximité, les supermarchés, les pharmacies etc. En cliquant dessus on
  obtient la liste des restaurants à proximité avec leur distance. »
- **Un rail coulissant des quinze familles de la carte** — mêmes pastilles,
  mêmes couleurs : deux listes de catégories qui divergent seraient deux
  applications. Un appui liste les lieux nommés dans un rayon de 5 km,
  **du plus proche au plus loin**, avec leur distance et leur adresse
  postale quand OpenStreetMap la porte.
- La mesure part **de la position si elle a été consentie** (l'invitation
  GEO-1 reste le seul chemin), sinon du centre de la carte — et la phrase
  d'état dit lequel, car une distance sans origine ne veut rien dire.
- Dès la première lettre tapée, le rail s'efface : la place revient aux
  suggestions.
- Les distances sont à vol d'oiseau, comme celles des suggestions. La
  distance PAR LA ROUTE selon le mode de locomotion demanderait quinze
  calculs d'itinéraire par appui — les quotas publics sont un bien commun ;
  la piste d'une estimation honnête est notée dans la feuille de route.

## [1.73.0] — 2026-09-04 — FBORNE-2

### Le bouton favoris des bornes ressemble enfin à un bouton
- Armelin, en 1.68 : « un bouton rectangulaire alors que tous les boutons de
  cette page sont à bords arrondis […] il est tout gris, on dirait même pas un
  bouton, et il est tout petit pour de gros doigts sur smartphone. La couleur
  grise ne fait pas favoris — soit le bouton est jaune, soit il y a un logo en
  étoile. »
- **Il n'avait aucun style** : c'était le bouton nu du navigateur au milieu
  d'une page dessinée. Mêmes bords, même taille que « Ajouter au plan » —
  et **l'étoile ⭐ dit « favori »**. Le jaune plein aurait crié plus fort que
  « Itinéraire », qui reste le geste premier du cartouche.
- Le parcours mesure la taille tactile et les bords arrondis, pas seulement la
  présence.

### Et les fusions cessent de se marcher dessus
- `docs/CHANGELOG.md` et `docs/ROADMAP.md` passent au pilote de fusion
  `union` : deux branches qui insèrent chacune leur entrée n'étaient pas en
  conflit de sens, seulement de lignes — chaque fusion imposait pourtant un
  rebase et 17 minutes de CI au suivant.

## [1.72.0] — 2026-09-04 — RECHERCHE-9

### Le plus proche d'abord, l'île Nulle fermée, et FNACDARTY décollé
- Armelin, en 1.68, capture à l'appui : « quand on tape "aéroport", les
  premiers lieux affichés sont à plus de 5000 km de ma position. Et l'aéroport
  d'Orly est affiché à plus de 5400 km alors que j'habite à 16 km. »
- **Trois causes, toutes mesurées.**
  1. **`latitude: null` devenait (0, 0)** — `Number(null)` vaut zéro. L'ADP
     de Persan porte un null dans SIRENE, et s'affichait « à 5442 km » :
     l'île Nulle, golfe de Guinée. Les coordonnées nulles ou (0,0) sont
     désormais « non déclarées », comme partout dans le modèle.
  2. **Le tri ignorait la distance.** L'« Aéroport » à 4285 km était RÉEL —
     Saint-Pierre-et-Miquelon, la France est grande — mais à mots égaux, il
     sortait avant Orly. À mots égaux, le plus proche passe premier.
  3. **« FNACDARTY » collé n'avait aucun point de coupe** — tout-majuscules,
     la casse chameau n'y peut rien. On coupe au **dictionnaire d'enseignes**
     (la liste des familles devinées), et c'est la requête décollée qui part
     aux sources.
- Vérifié sur les vrais services : « aéroport » ouvre sur Le Bourget et Orly,
  « FNACDARTY » rend les Fnac Darty.
## [1.71.0] — 2026-09-04 — DEST-1

### La carte va vraiment à la destination, et la fiche se range
- Armelin, en 1.68 : « je valide une adresse et la carte zoome brièvement et
  dézoome aussitôt en restant sur ma position, sans aller sur le lieu
  sélectionné » ; et « la fiche masque la destination — on devrait pouvoir la
  réduire au niveau du pointeur et la faire réapparaître en recliquant ».
- **La cause du zoom avorté** : le suivi GPS verrouille la caméra, et un
  `flyTo` programmatique ne casse pas ce verrou — MapLibre ne le lève que sur
  un geste de l'usager. Chaque relevé GPS rabattait la carte sur la position.
  **Choisir une destination désarme désormais le suivi**, comme le font les
  cartes du commerce — le bouton reste là pour le réarmer d'un geste.
- **Le marqueur devient une poignée** : la fiche fermée à la croix se rouvre
  en cliquant le point bleu, sans retaper l'adresse — gestes intacts,
  « Y aller » compris. Et le marqueur le dit aux lecteurs d'écran.
- **La contre-épreuve a corrigé le test lui-même** : sans un second relevé
  GPS forcé, le parcours passait même sans le correctif — un verrou qui n'a
  jamais l'occasion de rabattre la carte ne se voit pas.
## [1.70.0] — 2026-09-03 — GEO-2

### L'invitation à se localiser vit sous la barre, hors de portée du clavier
- Armelin, en 1.68 : « le clavier du smartphone se lance et couvre le message
  indiquant que l'on peut utiliser sa position […] il faudrait que le message
  soit situé sous la barre de recherche pour être exploitable. »
- Le bloc vivait en **bas** de la page — la moitié d'écran que le clavier
  recouvre précisément. Il vit désormais **sous le champ**, dans la moitié
  haute, que le clavier ne peut pas atteindre. Le parcours **mesure** sa
  position, pas seulement sa présence.
- **La règle qu'il demande entre dans CLAUDE.md** : « Toute fonction cachée à
  l'utilisateur est une fonction inutilisable. »
## [1.69.0] — 2026-09-03 — LOGO-1

### La mascotte officielle entre dans l'application
- Armelin a fourni un pack de trois visuels (03/09) : le chien **à la carte**
  pour l'icône officielle, **au volant** pour la navigation, **à la boussole**
  pour la recherche. Le chien à la carte devient l'icône PWA, le favicon et
  l'apple-touch-icon ; la boussole veille sur la page de recherche plein
  écran.
- **Le principe « pas de binaire opaque » s'adapte** : la mascotte est une
  œuvre, pas un dessin procédural. Les sources canoniques (1024 px) vivent
  dans `/brand` avec leur provenance ; les déclinaisons en dérivent par
  Lanczos + quantification 256 couleurs — l'illustration est en aplats, le
  grain de génération ne mérite pas ses kilo-octets (512 px : 214 Ko → 38 Ko).
  L'ancien générateur d'épingle refuse désormais de tourner, pour qu'un
  `node` distrait n'écrase pas la mascotte.
- **La maskable a sa zone sûre** : Android découpe en cercle — sans marge, les
  oreilles du chien sautaient.
## [1.68.0] — 2026-09-03 — PICTO-2

### Les résultats de recherche portent la pastille de la carte
- Armelin, en 1.60 : « ce serait bien d'afficher un logo de POI si l'adresse
  de destination est détectée comme étant une Gare, un restaurant, un centre
  commercial ou autre — ce qui permettrait de faire la différence de suite
  dans les résultats si plusieurs items s'affichent. »
- **Les dessins existaient déjà** : les pastilles de la carte portent un motif
  par famille et une couleur. La recherche les reprend tels quels — deux
  langages graphiques pour les mêmes lieux se contrediraient.
- **La famille se devine au libellé**, comme on lit le français : le mot en
  TÊTE dit la nature (« Gare de Lyon », « Musée du Louvre », « Collège Albert
  Camus »), et les enseignes connues se reconnaissent n'importe où
  (Carrefour, Castorama, Leroy Merlin…).
- **Dans le doute, rien** : « Rue de la Gare » n'est pas une gare, et un
  picto faux ferait pire que pas de picto — le « rond honnête » des
  pastilles, appliqué à la recherche.

## [1.67.0] — 2026-09-03 — MAJ-1

### La nouvelle version s'annonce, elle ne s'impose pas
- Armelin, en 1.60 : « j'ai des testeurs qui ne savaient pas qu'il fallait
  rafraîchir l'application pour la mettre à jour. Comment est-ce possible de
  leur afficher une popup quelque part pour les prévenir ? »
- **Deux moitiés au défaut** : le service worker ne vérifiait les mises à jour
  qu'au chargement — une PWA qui reste ouverte n'apprenait jamais rien — et
  quand il les voyait, il les appliquait en silence, la page pouvant se
  recharger toute seule. Ces gens conduisent : un rechargement en pleine
  navigation couperait le guidage.
- **Désormais** : vérification toutes les trente minutes, et un **bandeau** en
  bas — jamais une fenêtre par-dessus la carte — avec deux vraies portes :
  « Mettre à jour » applique et recharge ; « Plus tard » referme sans revenir
  hanter la session. Le bouton du menu reste disponible à tout moment.
- **Attrapé par les parcours hors ligne** : en passant le worker en mode
  « annonce », la coquille hors ligne ne se préparait plus qu'à la seconde
  visite. `clientsClaim` règle la première installation ; les mises à jour,
  elles, restent derrière le bandeau.
- Le bandeau **ne recouvre pas l'attribution IGN** — mesuré.
## [1.66.0] — 2026-09-03 — THEME-1

### Le thème Jour / Nuit se choisit dans le menu
- Armelin, en 1.60 : « par défaut je suis en carte mode nuit, mais je n'ai pas
  la possibilité de changer ce paramétrage du navigateur en plein écran de
  l'application PWA. Est-ce possible d'ajouter dans le menu la possibilité de
  changer le thème Jour/Nuit ? »
- **Il a raison sur le fond** : suivre le téléphone est le bon défaut, mais une
  PWA installée n'a aucun réglage de navigateur sous la main. Le choix vit
  désormais dans le menu : **Auto · Jour · Nuit**, « Auto » restant le défaut.
- Les **17 blocs sombres** du CSS ont été transformés : le média est gardé par
  `:not([data-theme="clair"])` et dupliqué sous `[data-theme="sombre"]` — un
  choix bat le système dans les deux sens. Le choix se restaure **avant le
  premier rendu** et survit au rechargement.
- Le **canevas de la carte** — dont le mode nuit est un filtre JS — prend **la
  même décision** que les feuilles, via une fonction pure partagée.
- **Mesuré à la couleur calculée**, pas à la classe. Et la CI a attrapé une
  course que le local ne voyait pas : l'écriture du choix est asynchrone, le
  rechargement du parcours la battait sur machine lente — la leçon de MODE-1,
  repayée avant d'être reconnue.
## [1.65.0] — 2026-09-03 — MARGE-1

### Les valeurs constructeur sont proposées 5 % plus prudentes
- Armelin, rapportant ses testeurs sur la 1.60 : « l'algorithme s'améliore
  mais reste encore 5 % plus optimiste que ce qu'ils constatent en réel sur
  leur véhicule **par rapport aux caractéristiques constructeurs chargées par
  défaut**. Ils préfèrent tous avoir un navigateur GPS pessimiste de 5 %
  qu'optimiste de 5 %. »
- **La marge s'applique à la proposition du catalogue** — l'endroit exact que
  les testeurs nomment — jamais aux relevés que l'usager saisit lui-même :
  punir de 5 % celui qui a mesuré serait punir l'exactitude. Tout l'aval
  (bilan, plan de recharge, SOC d'arrivée, anneaux) suit sans double compte.
- **Et elle se dit**, sous le choix du modèle : « valeurs proposées avec 5 %
  de prudence — vos relevés les remplacent ».
- Deux emplacements essayés et rejetés avant — l'histoire est dans
  `lib/prudence` : au cœur de la physique, vingt tests d'arrêts tombaient sur
  des **structures** ; à l'entrée du planificateur, le bilan **contredisait
  les relevés réels** (« 400 km mesurés » affichés 381).

## [1.64.0] — 2026-09-03 — BATTERIE-1

### La batterie à l'arrivée se lit dès la première ligne
- Armelin, en 1.60 : « lorsqu'on planifie un itinéraire, on m'indique qu'il
  n'est pas indiqué le pourcentage de batterie à l'arrivée ».
- **Le chiffre existait** — la page « Recharge » le montre depuis toujours —
  mais il vivait à un volet de profondeur : un chiffre qu'on doit aller
  chercher est un chiffre qu'on n'a pas. La ligne de résultat dit désormais
  « … arrivée vers 18:24 **avec 62 % de batterie** ».

## [1.63.0] — 2026-09-03 — FILTRE-1

### Corrigé — le panneau des bornes débordait sur les téléphones étroits
- Armelin, en 1.60 : « plusieurs rectangles sont décalés et débordent de
  l'affichage » — puissance minimale, recherche de réseaux, réseau hors
  ligne, légende.
- **Mesuré à 360 px** — la largeur Android la plus courante : tout débordait
  de 12 px, uniformément. À 390 px, rien — c'est pourquoi personne ne l'avait
  vu. **Cinq symptômes, une cause** : un `<select>` insécable (option de
  305 px) élargissait la piste de la grille du fieldset, et toutes les sœurs
  suivaient.
- Contre-épreuve faite : le parcours à 360 px échoue sans le correctif.

## [1.62.0] — 2026-09-03 — POPUP-1

### Corrigé — les fiches de recherche ne se fermaient jamais
- Armelin, premier retour de la 1.60, capture à l'appui (FNAC DARTY et Disney
  Village empilées) : « si je relance dans la foulée une autre requête, une
  nouvelle fenêtre s'ouvre sur la carte et les anciennes fenêtres ne sont
  jamais fermées. En pleine navigation, je peux croiser tous les gros
  rectangles ouverts. »
- **La cause** : chaque sélection créait une fiche sans rien retenir de la
  précédente. Le MARQUEUR, lui, était bien remplacé — la fiche avait été
  oubliée du même geste.
- **La règle rejoint celle des volets** (« une seule surface à la fois ») :
  poser une fiche ferme celles d'avant — recherche comme appui long — et **le
  départ d'un itinéraire les efface toutes**, marqueur compris : on regarde la
  route, plus la recherche.

### Corrigé — « aucun résultat » s'affichait huit pixels sous l'écran
- Armelin : « l'application ne trouve aucun résultat mais je n'ai rien
  d'affiché dans la fenêtre en plein écran de recherche. Quand je quitte
  l'écran, j'ai le message qui s'affiche dans un petit rectangle sur la
  carte. »
- **Mesuré** : la note gardait le `position: absolute; top: calc(100% + 8px) »
  du mode barre — un tiroir qui s'ouvre SOUS la barre. En page pleine,
  « 100% » vaut tout l'écran : la note se posait à **y = 728 dans une fenêtre
  de 720**. Elle était là, écrite, invisible — et réapparaissait en refermant
  la page, quand « 100% » redevenait la barre.
- Le parcours qui la garde mesure sa **position**, pas sa présence :
  `toBeVisible` juge un élément hors écran « visible » dès qu'il a une boîte.

## [1.61.0] — 2026-09-03 — RECHERCHE-8c

### Corrigé — « Seine » était pris pour une commune
- **Vu en production**, en repassant le jeu d'essai sur le site : « FnacDarty
  Siège Ivry sur Seine » faisait reconnaître **« Seine »** comme commune — elle
  ouvre « Seine-Port » — et l'on partait chercher « Fnac Darty Siège Ivry
  sur » autour de Seine-Port, à 25 km de nulle part. La bonne lecture était
  « Ivry sur Seine », trois mots.
- **On essaie désormais la commune la plus LONGUE d'abord.** Un nom de commune
  long est un signal plus fort : « Ivry sur Seine » ne peut guère être un
  hasard, « Seine » si.
- **Et cela coûte moins, pas plus** : on s'arrête au premier découpage reconnu,
  donc l'ordre du plus long au plus court ne dépense des requêtes que là où le
  court aurait été faux. Mesuré : la requête passe de 1 326 ms à **566 ms**,
  l'appel Overpass parti sur un nom absurde ayant disparu.

## [1.60.0] — 2026-09-03 — ADRESSE-POI-1

### L'adresse postale des lieux qui n'en déclarent pas
- Armelin, la nuit du 03/09 : « il y a trop de POI sur lesquels je clique et il
  n'y a **aucune information sur l'adresse du lieu au format texte**. Et quand
  je clic sur "Y aller", le nom commercial du POI s'affiche dans le champ
  destination et je n'ai toujours aucune idée de l'adresse du lieu. Quand je
  lance l'itinéraire, ça va bien au bon endroit mais toujours pas de
  connaissance de l'adresse postale exacte du lieu. »
- **Il a raison sur le fond, et c'est gênant au volant.** Une destination qui
  s'appelle « Carrefour City » ne se dicte pas au téléphone, ne se recopie pas
  sur un papier et ne se vérifie pas d'un coup d'œil. Le trajet était juste ;
  l'usager, lui, ne savait pas où il allait.
- **Ce qu'il fallait savoir avant de corriger** : la fiche montrait DÉJÀ une
  adresse quand OpenStreetMap la déclare — la rubrique « Adresse », depuis
  FICHE-2. Le manque est dans les lieux qui n'ont PAS d'étiquettes `addr:*`,
  et ils sont le grand nombre. J'ai failli doubler la ligne existante.
- **Pour ceux-là, on demande à la BAN** : un géocodage inverse, à l'ouverture
  de la fiche, jamais avant — une fiche qu'on n'ouvre pas ne coûte rien.
- **Et l'on dit d'où elle vient** : « Adresse la plus proche : … ». Ce n'est
  pas la même chose de lire l'adresse déclarée d'un commerce et l'adresse la
  plus proche de son point ; la seconde peut être celle de l'immeuble d'à côté.
- **« Y aller » porte l'adresse** dans le champ destination : « Chez Nini —
  5 Rue Vivienne 75002 Paris ». La fiche de borne le faisait depuis le 26/08 ;
  les lieux, non.

### Ce qu'on ne fait pas
- **On ne devine jamais.** Sans étiquette et sans réponse de la BAN, la fiche
  le dit — poser une rue voisine ferait croire à l'usager qu'il tient
  l'adresse, et il partirait la chercher.
- **Une panne n'est pas une absence** : elle se dit autrement (« indisponible
  pour le moment »), leçon déjà payée deux fois sur Overpass.

### Corrigé au passage — un parcours qui flanchait au hasard
- La CI de cette branche est tombée sur `recharge.spec.ts`, un parcours qui
  clique une pastille de borne — **sans aucun rapport** avec le découpage des
  noms de communes. Il repasse 5 fois sur 5 en local, sur le même code : ce
  n'est pas la branche, c'est le **moment**.
- Il projetait une coordonnée théorique après une attente fixe de 900 ms, ce
  qui suppose que `fitBounds` a fini ET que les pastilles sont dessinées —
  deux paris. **Même remède que le 02/09** pour le cartouche de Beaune : on
  demande à MapLibre où il a posé le point, et l'on rejoue le geste entier
  plutôt que d'attendre plus longtemps un clic déjà perdu.

### Mesuré
- 7 tests unitaires et 5 parcours Playwright, dont celui qui garde qu'un lieu
  déclarant son adresse n'en montre **pas deux**.
## [1.59.0] — 2026-09-03 — RECHERCHE-8b

### Corrigé — « Castorama Ormesson » ne trouvait rien en production
- **Vu en production, pas en test.** Juste après la mise en ligne de la
  v1.57.0, j'ai tapé « Castorama Ormesson » sur maps.infonovice.fr : aucun
  Castorama. Le banc d'essai passait pourtant 12/12.
- **Il passait pour une mauvaise raison** : je lui donnais les coordonnées
  d'Armelin. L'usager qui ouvre l'application regarde la France entière —
  centre (2,4 ; 46,6), zoom 5,4.
- **« Ormesson » désigne DEUX communes** : Ormesson (77167) et
  Ormesson-sur-Marne (94490). On les départageait « au plus proche de la
  vue » ; depuis le centre de la France, c'est la mauvaise qui gagne, et le
  magasin est près de l'autre.
- **On ne parie plus.** Overpass accepte une union de clauses `around:` : on
  interroge **toutes** les communes candidates dans **un seul** appel. La règle
  « ne jamais marteler les API publiques » est respectée, et l'ambiguïté cesse
  d'être un coup de dé.
- **Le banc d'essai part désormais de la vue par défaut** — celle de
  l'application qui s'ouvre. Un banc qui part d'un état privilégié ne mesure
  pas ce que l'utilisateur vit. 12/12 dans ces conditions-là.

## [1.58.0] — 2026-09-03 — GEO-1

### Chercher autour de soi, sur demande — jamais d'office
- Armelin, la nuit du 03/09 : « pour la décision de géolocalisation
  automatique, on oublie pour le moment, **ou alors on affiche un message
  explicite pendant la recherche pour demander le consentement** de la
  personne à se localiser s'il souhaite rechercher autour de lui ? »
- **Sa seconde option est la bonne, et elle ne demande aucune dérogation.** Une
  géolocalisation à l'ouverture prendrait la position sans que personne n'ait
  rien demandé : la contrainte 4 l'interdit, et la page « Vie privée » promet
  le contraire. Une géolocalisation **sur geste**, précédée de la phrase qui
  dit à quoi elle sert et où elle part, est un consentement explicite.
- **L'invitation ne paraît qu'en page de recherche**, et seulement tant qu'on
  ne connaît pas déjà la position : la reproposer à qui vient d'accepter
  rendrait le consentement insignifiant.
- **Un refus n'est pas une panne** et se dit autrement : « Position refusée —
  la recherche continue sans elle. » Le bouton redevient pressable.

### Les pages publiques disent maintenant les TROIS cas
- La page « Vie privée » affirmait, de la position : « Elle n'est **pas
  transmise** ». C'était déjà une demi-vérité — calculer un itinéraire depuis
  chez soi envoie ce point — et « chercher autour de moi » l'aurait rendue
  franchement fausse. **C'est exactement la dérive que RGPD-1 avait corrigée
  sur l'autre page** : une promesse écrite une fois, que le code dépasse
  ensuite en silence.
- Les deux pages nomment désormais les trois cas où la position sort :
  itinéraire depuis sa position, suivi d'un trajet, recherche autour de soi —
  et disent que le troisième **ne se produit que sur appui**.

### Mesuré
- Cinq parcours Playwright, dont celui qui compte : **rien ne part tant qu'on
  n'a pas appuyé**. Il compte les appels à `getCurrentPosition` pendant une
  recherche entière — une invitation qui déclencherait la demande du navigateur
  en paraissant serait une géolocalisation d'office déguisée en consentement.
- Un parcours neuf garde la page « Vie privée » contre le retour de
  l'affirmation fausse.
## [1.57.0] — 2026-09-03 — RECHERCHE-8

### La recherche interroge enfin toutes les API publiques utiles
- Armelin, la nuit du 03/09 : « ton objectif pour cette nuit est de faire
  fonctionner la recherche. Parcours toutes les API libres du gouvernement s'il
  le faut […] je ne veux pas avoir à écrire les mots exacts dans la barre de
  recherche mais avoir plus de souplesse même si les mots sont incomplets. »
  Douze requêtes en jeu d'essai.
- **Aucune source ne les résout toutes**, et c'est le fait qui commande toute
  l'architecture. Mesuré le 03/09, les douze contre six sources
  (`scripts/mesure-recherche.mjs`, qui se rejoue) :
  - l'**index `poi` de la Géoplateforme** tolère la faute — « Tour Effeil » rend
    la Tour Eiffel en 25 ms — mais ignore les commerces ;
  - l'**annuaire des entreprises** (DINUM, sur SIRENE) porte **tous les
    établissements de France avec leur adresse postale** — Leroy Merlin Lognes,
    INRAE Beaucouzé, Fnac Darty Ivry — mais ne tolère rien ;
  - **OpenStreetMap** ne répond qu'à l'égalité exacte, et seulement autour d'un
    point ; l'**annuaire de l'Éducation** accepte un nom partiel d'école ; la
    **BAN** ne connaît que des adresses.
- **On les interroge donc toutes en même temps**, et une source en panne
  n'emporte pas les autres.

### Trois choses que la mesure a imposées
- **« Castorama Ormesson » ne se résout par AUCUN texte** : le magasin est
  déclaré au centre commercial Pincevent, 94430 Chennevières-sur-Marne — le mot
  « Ormesson » n'est nulle part dans sa fiche. On reconnaît donc la commune
  (BAN, `type=municipality`) et l'on cherche l'enseigne **autour d'elle**.
- **Le classement compte les mots qu'on a écrits.** « INRAE Beaucouzé » rendait
  l'INRAE en **sixième** position, derrière « Beaucouzé » trois fois : l'index
  répondait sur la commune, ce qui est juste et ne sert à rien.
- **La souplesse est dans le classement** : un mot incomplet (« Castor » ouvre
  « Castorama ») ou à deux lettres près (« Effeil » vaut « Eiffel ») compte
  comme trouvé.

### Et l'on montre au fil de l'eau
- Les sources ne vont pas à la même vitesse : 30 ms pour la Géoplateforme,
  jusqu'à **dix secondes** pour la piste « enseigne + commune » qui passe par
  Overpass. Attendre la plus lente pour montrer la plus rapide ferait une barre
  de recherche vide dix secondes durant.

### Corrigé aussi
- **On peut chercher un lieu qu'on n'a pas sous les yeux.** L'application
  refusait de chercher sans centre de carte — « déplacez la carte vers la zone
  qui vous intéresse » —, ce qui n'est pas l'usage d'une barre de recherche.
- **Un seul appel à Overpass par recherche.** La première version en faisait
  deux, un autour de la vue et un autour de la commune : un compteur de
  parcours l'a vu. « Ces quotas sont un bien commun. »
- **Un nouveau test garde la CSP.** L'hôte neuf
  `recherche-entreprises.api.gouv.fr` n'y était pas, et le navigateur bloque
  alors la requête **avant** de l'émettre : aucun échec réseau ne paraît, et
  l'application dit « Failed to fetch ». Ce défaut serait parti en production.

### Mesuré
- **12/12 des requêtes d'Armelin, toutes au premier rang**, contre les vrais
  services : `npx vite-node scripts/essai-douze-requetes.ts`.
- 29 tests unitaires et 5 parcours Playwright neufs, plus les 2 gardes de CSP.
  Les parcours **simulent** les services : une CI qui rougit parce qu'Overpass
  tousse ne dit rien sur le code.
## [1.56.0] — 2026-09-03 — FANTOME-1

### Corrigé — le doigt traversait la suggestion pour appuyer sur le bouton dessous
- Armelin, 03/09, en version 1.52, **après l'avoir déjà signalé le 28/08** :
  « mon doigt traverse la complétion pour aller cliquer sur le bouton situé en
  dessous, qui est soit "Sur la carte", soit "Ma position" ou "travail" […]
  parfois je dois m'y prendre à trois ou quatre fois pour cliquer au bon
  endroit. Pour être sûr, je dois cliquer le plus à droite possible, là où il
  n'y a pas de bouton en dessous. »
- **Le recouvrement, mesuré le 03/09 en 390×844** : la première suggestion
  occupe y 478→540 sur x 22→368, « Sur la carte » et « Ma position »
  y 472→502 sur x 15→211. Ils se croisent sur la **bande haute et gauche** de
  la suggestion — exactement là où le doigt se pose, et pas à droite.
- **La cause.** Choisir refermait la liste PENDANT le `pointerdown`. À la
  souris cela ne se voit pas : le `click` va à l'ancêtre commun du `mousedown`
  et du `mouseup`. Au doigt, le `click` naît de la séquence tactile et vise ce
  qui occupe les coordonnées **après** le `touchend` — donc le bouton qui vient
  d'être découvert.
- **Le clic qui suit la sélection est retiré** s'il tombe dans le rectangle
  qu'occupait la liste, et pendant un tiers de seconde seulement. C'est
  exactement le fantôme, et rien d'autre.

### Et pourquoi il avait survécu à un parcours écrit exprès pour lui
- Le garde-fou du 28/08 **cliquait à la souris**, et j'en avais conclu — noir
  sur blanc dans le code — qu'« aucun correctif n'était nécessaire ». Le
  commentaire est corrigé, et le vrai garde-fou **tape au doigt** :
  `hasTouch`, 390×844, visée dans la zone de recouvrement mesurée, sur le
  départ ET la destination.
- **Un troisième parcours garde le remède du mal qu'il pourrait causer** :
  après une sélection, « Sur la carte » doit rester atteignable au même
  endroit. Une garde qui survivrait rendrait le bouton mort.

## [1.55.0] — 2026-09-03 — MODE-1

### Quatre façons de partir, rangées là où on les cherche
- Armelin, 03/09 : « "Je roule en deux-roue" devrait plutôt se situer dans
  "Options du trajet" à côté de "Voiture" et "À pieds", et il faudrait ajouter
  un bouton "Moto" et un bouton "Vélo". »
- **Il a raison sur le rangement.** « Je roule en deux-roues » était une case à
  cocher dans « Mon véhicule », un panneau qui parle de batterie, de
  consommation et de masse. Ce n'est pas une propriété du véhicule qu'on
  possède : c'est une réponse à « comment je pars aujourd'hui », et cette
  question avait déjà son endroit.
- **Voiture · Moto · Vélo · À pied**, en deux rangs de deux — à quatre de
  front dans un volet de 320 pixels, « Voiture » se coupait.
- **Personne ne perd son réglage** : qui avait coché la case retrouve « Moto »
  au premier chargement, et le mode se garde ensuite d'une session à l'autre.

### Le vélo, et ce qu'il ne peut pas être — remesuré le 03/09
- **Aucun moteur public français n'a de profil vélo.** La Géoplateforme
  répond, dans ses propres mots, sur ses **trois** ressources (`bdtopo-osrm`,
  `bdtopo-pgr`, `bdtopo-valhalla`) : *« Parameter 'profile' is invalid: value
  should be one of car,pedestrian »*. Un an après le constat de la PR #5, rien
  n'a changé ; un moteur auto-hébergé serait un backend, que la contrainte 1
  interdit.
- **Le mode Vélo suit donc le réseau piéton** — chemins et pistes compris — et
  **le dit sous le bouton** : il ignore les contresens cyclables et peut
  emprunter des escaliers.
- **La durée est refaite à 15 km/h.** Le moteur rend un temps de piéton :
  quatre kilomètres font une heure à pied et un quart d'heure à vélo. La
  distance vaut — c'est le même chemin — la durée non. Le chiffre est écrit à
  côté, pour que l'estimation ne passe pas pour une mesure.

### Le lien de partage porte le mode
- Un trajet à vélo partagé se rouvrait « à pied » : même tracé, durée quatre
  fois plus longue, et rien pour le signaler. Le fragment porte désormais le
  mode.
- **Les liens déjà partagés ouvrent le même trajet** : `car` et `pedestrian`
  gardent leur graphie et leur sens.

### Mesuré
- Neuf parcours Playwright neufs et vingt tests unitaires : les quatre modes
  sont là et **tiennent dans le volet sans être rognés** (mesure de
  rectangles) ; « Moto » cite le décret et dit ce qu'il ne change pas ;
  « Vélo » avoue le graphe piéton et rend 16 min là où le moteur en annonçait
  60 ; le mode survit au rechargement ; « Mon véhicule » n'a plus la case ; un
  lien « vélo » rouvre en vélo et un lien `car` en voiture.
- La garde d'EXPORT-1 a fait son travail : la clé de préférence neuve ne
  pouvait pas partir dans l'export sans sa légende.
## [1.54.0] — 2026-09-03 — FAVORIS-4

### On choisit sa liste au moment où l'on garde
- Armelin, 03/09, deux fois dans le même retour : « quand on clique sur un POI
  et qu'on clique sur "Ajouter aux favoris", on n'a pas la possibilité de
  choisir directement dans quelle catégorie l'enregistrer (Listes de
  favoris) », et « quand on clique sur une borne de recharge, on peut y aller,
  mais on ne peut pas l'ajouter en favoris dans une liste qu'on aurait créée
  pour retrouver plus facilement ses bornes de recharge favorites ».
- **Le défaut n'était pas dans le stockage.** `ajouterFavori(nom, point,
  liste)` accepte une liste depuis FAVORIS-2 (31/08) ; seule l'interface ne la
  demandait jamais, et tout tombait dans « Lieux favoris ». Ranger après coup
  demande de retrouver ce qu'on vient d'ajouter : c'est le geste que personne
  ne fait.
- **Les listes paraissent maintenant sous le bouton**, dans la fiche elle-même
  — pas dans une fenêtre par-dessus, qui aurait refermé la fiche qu'on
  regarde. Un second clic referme la rangée : on a le droit de changer d'avis.
- **Le bouton redit la liste choisie** — « Ajouté aux favoris — Restaurants ».
  Sans le nom, on ne sait pas si le choix a porté, et on va vérifier.

### Corrigé — le cartouche d'une borne n'avait AUCUN bouton de favori
- Les fiches de lieu et d'adresse en avaient un depuis longtemps ; celle des
  bornes, née pour répondre au « je ne peux pas y aller » du 26/08, était
  restée dehors. Elle en a un, et il ne dépend pas du planificateur : garder
  une borne est précisément ce qu'on fait **quand on ne part pas tout de
  suite**.
- La borne se garde **sous son adresse** : « Aire de Beaune » seul, dans une
  liste de favoris, ne se retrouve pas.

### Corrigé — le volet des favoris ne se mettait pas à jour
- Un lieu gardé depuis une fiche n'apparaissait dans le volet qu'après
  rechargement de la page. L'ajout s'annonce désormais sur le document et le
  panneau écoute : aucune fiche n'a besoin de connaître le volet.

### Mesuré
- Six parcours Playwright neufs : la rangée ne paraît qu'au clic ; les trois
  listes livrées y sont, dans l'ordre, le focus sur la première ; le lieu
  arrive **vraiment** dans la liste choisie (vérifié dans le volet, pas sur le
  libellé du bouton) ; un second clic referme sans rien garder ; une liste
  créée par l'usager est proposée comme les autres ; **la rangée ne déborde pas
  de sa fiche** — mesure de rectangles, pas relecture de CSS.
- Un parcours de plus sur le cartouche d'une borne, et cinq parcours existants
  mis à jour pour passer par le choix.
- Cinq tests unitaires sur `demanderLaListe` et `libelleListe`.
## [1.53.0] — 2026-09-03 — RECHERCHE-7

### La recherche s'ouvre en pleine page, et chaque résultat porte sa distance
- Armelin, 03/09 : « il faut vraiment retravailler le module de recherche qui
  n'est pas opérationnelle », et « le moteur de recherche lié à la recherche
  d'adresse est **le plus important de l'application** ».
- **La liste tenait dans un bandeau de quelques centaines de pixels.** Dix
  suggestions y entraient mal : on en voyait trois, on faisait défiler à
  l'aveugle, et la carte derrière ne servait à rien pendant ce temps.
- **Un clic dans le champ ouvre désormais une page pleine** : le champ monte
  en tête, la liste occupe tout le reste, et une flèche « Retour » (ou Échap)
  rend la carte. Choisir une suggestion referme la page.
- **Chaque suggestion dit à quelle distance elle est** — depuis la position
  connue si on s'est localisé, depuis le centre de la carte sinon. Sans ce
  chiffre, « Carrefour » à 800 m et « Carrefour » à 40 km se ressemblent.
- **Les champs du planificateur ne changent pas.** Ils vivent DANS un volet
  déjà ouvert : les mettre en plein écran recouvrirait le formulaire qu'on est
  en train de remplir.

### Mesuré
- Cinq parcours Playwright : la page couvre bien la fenêtre (412 px de large,
  pas 274) ; les dix suggestions tiennent sans débordement ; chaque option
  porte une distance et les distances croissent ; Échap rend la carte ; les
  champs du planificateur restent en place.
- **Le piège, encore lui** : `.entete` portait un `backdrop-filter`, ce qui en
  faisait le bloc conteneur de tout `position: fixed` descendant — la page
  « plein écran » s'ouvrait à 274 px de large. Troisième fois que cette
  propriété coûte une mesure ; la règle neutralise l'en-tête pendant
  l'ouverture.
## [1.52.0] — 2026-09-03 — RECHERCHE-6 et VEHIC-4

### Corrigé — on ne trouvait ni les enseignes ni les lieux nommés avec leur commune
- Un usager : « j'ai tapé INRAE Beaucouzé, je le trouve dans Google Maps mais
  pas ici. Puis Carrefour, puis Leroy Merlin : toujours rien. Aucun commerce
  n'est disponible […] en l'état, l'application est difficilement utilisable. »
- **On ne cherchait que dans `name`.** Autour d'Angers, OpenStreetMap connaît
  « Carrefour City », « Carrefour Market », « Carrefour Contact », « Carrefour
  Angers Saint Serge » — et trois objets seulement nommés *exactement*
  « Carrefour ». La recherche par égalité ne pouvait pas rendre l'hypermarché.
- **La clé `brand` porte la marque**, identique quelle que soit l'enseigne
  locale. Mesuré le 03/09 : `brand=Carrefour` rend 7 objets en 1,4 s, et
  l'union `name` + `brand` + `operator` en rend **onze en 1,6 s**.
- **La commune situait mal.** « INRAE beaucouzé » ne pouvait pas trouver un
  objet nommé « INRAE ». La commune reconnue par la BAN sert désormais à
  SITUER la recherche, et le reste de la saisie à la nommer — c'est ainsi
  qu'on parle : « le INRAE de Beaucouzé » veut dire « le INRAE, à Beaucouzé ».

### Mesuré — pourquoi on ajoute des clés et jamais de la souplesse
- Re-mesuré le 03/09 sur le service réel : une **expression régulière** sur
  `name` dans un rayon de 25 km met **29 à 61 secondes et rend zéro** — elle
  expire en silence. L'égalité répond en 1 à 6 secondes. La leçon de
  RECHERCHE-3 tient toujours.

### Ajouté — dix véhicules, sur les configurateurs officiels
- **Cupra Raval en trois versions** (Plus 135 ch / 38,5 kWh / 328 km,
  Endurance 211 ch / 51,5 / 446, VZ 226 ch / 51,5 / 387) et **VW ID. Polo en
  sept finitions**, toutes à 90 kW de charge continue.
- **Le désaccord qui les tenait dehors est tranché.** Une base tierce donnait
  50 kW à l'une et 88 à l'autre sur la même plate-forme ; les deux
  configurateurs officiels disent 105 kW pour le Raval et 90 pour l'ID. Polo.
- Les puissances soutenues du Raval sont **déduites de sa propre fiche** :
  10 → 80 % en 23 min sur 38,5 kWh font 70 kW, en 24 min sur 51,5 kWh font
  90 kW. Calculées, pas lues ailleurs.

### Ajouté — le signalement à la Géoplateforme
- `docs/signalement-geoplateforme.md` : le dossier de mesures sur la
  surestimation des temps de parcours sur route nationale (×1,51 sur
  Poitiers → Limoges, contre ×1,06 sur autoroute), prêt à être adressé.
  **Il n'a été envoyé nulle part** — les canaux sont donnés en fin de page.

## [1.51.0] — 2026-09-02 — EXPORT-1

### Corrigé — l'export ne disait pas ce qu'il contenait
- Armelin : « fonction export : ok, ça télécharge un JSON, mais il contient
  des repères qui ne sont pas les miens et ne font pas partie des recherches
  que j'ai faites. »
- **Rien d'étranger ne s'y trouvait — mais rien ne DISAIT ce qui s'y
  trouvait.** L'export vidait le magasin des préférences tel quel : des clés
  techniques (`routines-trajets`, `poi-filtres-bornes`, `repere-travail`…) et
  leurs valeurs brutes.
- **Trois de ces clés portent des points géographiques**, et l'une d'elles —
  les trajets habituels — est remplie par l'application **sans geste de
  l'usager** : elle apprend chaque destination calculée, y compris celles d'un
  lien partagé qu'on a simplement ouvert. De son point de vue, ces repères
  n'étaient pas les siens ; du point de vue du code, ils l'étaient. Les deux
  avaient raison, et c'est le fichier qui manquait à son devoir.

### Ce que le fichier dit maintenant
- **Il se présente** : ce qu'il est, qu'il vient de cet appareil, et que rien
  n'a été envoyé nulle part.
- **Chaque bloc porte sa légende** : ce qu'il contient, et surtout **d'où il
  vient** — saisi par vous, ou appris par l'application. Les trajets habituels
  l'avouent en toutes lettres, et disent où les effacer.
- **On ne retire rien.** Ce sont ses données : un export amputé serait pire
  qu'un export obscur.
- Les légendes ne décrivent **que ce qui est là** : un sommaire plus long que
  le livre n'aide personne.

### Ajouté
- Un test qui lit les clés de préférence **à la source du code** et échoue si
  l'une d'elles part dans l'export sans légende. Sans lui, le défaut se
  reproduirait à la prochaine clé ajoutée.

## [1.50.0] — 2026-09-02 — CIBLE-1

### Ajouté — choisir un point sur la carte
- Armelin : « comment choisir manuellement, on ne peut pas déplacer le point ?
  […] dans Google Maps, la fonction s'appelle "Sélectionner sur la carte" : la
  carte s'affiche avec une croix au milieu, on peut déplacer la carte mais la
  croix reste fixe. Quand on a positionné la croix, on clique sur un unique
  bouton tout en bas qui s'appelle "Définir". »
- Un raccourci **« Sur la carte »** apparaît sous les deux champs du
  planificateur. Il ouvre une mire : la croix reste **fixe au centre**, c'est
  la carte qui bouge — c'est ce qui rend le geste possible au doigt, d'une
  seule main.
- **L'adresse se lit pendant qu'on vise**, relue à chaque arrêt de la carte :
  savoir ce qu'on désigne avant de valider vaut mieux que le découvrir après.
  Une requête par arrêt, jamais pendant le glissement.
- Le bouton **« Définir »** relit l'adresse au moment de valider : entre le
  dernier arrêt de carte et le clic, la carte a pu bouger d'un doigt.

### Ce que ça corrige, au fond
- **Le geste existait déjà et personne ne le trouvait.** On sait poser un
  point par appui long depuis la PR #4, mais rien ne le proposait depuis le
  formulaire. Un geste qu'on ne devine pas n'existe pas — c'est le même
  reproche que « Recharge et services » a valu à l'application deux jours plus
  tôt.

### Trois décisions, et leur raison
- **Le planificateur se range pendant la visée** : sur téléphone il occupe la
  moitié basse de l'écran, et viser à travers un panneau n'est pas viser.
- **La mire n'intercepte aucun geste** : sans cela, la carte ne bougerait plus
  — et une croix fixe sur une carte fixe ne désigne rien. Un parcours vérifie
  qu'au centre de l'écran, c'est bien la carte qu'on touche.
- **Sans adresse, les coordonnées** : en pleine campagne la BAN ne rend rien,
  et un champ vide laisserait croire à une panne. Le point reste utilisable.
## [1.49.0] — 2026-09-02 — FOND-6

### Ajouté — les numéros de route dans leur écusson
- Armelin : « on voit les numéros des routes s'afficher seulement au format
  texte. Ce serait bien que les routes et autoroutes soient affichées dans
  leur vrai cartouche cartographique […] sur Google Maps, une autoroute
  apparaît dans un cartouche rouge A86 aux contours blancs. » Photo à l'appui.
- C'est la **signalisation française** : blanc sur rouge pour l'autoroute et
  la nationale, noir sur jaune pour la départementale. Un numéro nu ne dit pas
  de quelle sorte de route il s'agit — or c'est ce qu'on cherche à savoir d'un
  coup d'œil.

### Mesuré
- La couche `toponyme_routier_numero_lin` porte un `txt_typo` à **trois
  valeurs et trois seulement** (trois tuiles décodées le 02/09) : Autoroute
  (A13, A14), Nationale (N10, N12, N13, N184), Départementale (D195, D838,
  D936, D938). Les routes européennes, forestières, rurales et communales de
  la photo n'y figurent pas : **on ne leur fabrique donc pas d'écusson**, et
  une catégorie inconnue garde son numéro nu plutôt qu'une couleur inventée.

### Ce que ça coûte : rien
- **Aucun fichier, aucune requête.** Les deux écussons sont dessinés sur un
  canevas au démarrage, puis **étirés autour du texte** par MapLibre. Le
  sprite officiel d'IGN aurait demandé de l'héberger — c'est d'ailleurs
  pourquoi FOND-1 avait retiré tout ce qui en dépendait.
- On n'étire que la **bande centrale**, coins exclus : sans cette borne, un
  « D1054 » déformerait les coins arrondis en ovales.
- Le halo disparaît : il servait à détacher un texte nu, l'écusson le fait
  mieux. Et `icon-optional` garde le numéro si le canevas 2D manque — une
  carte sans écussons vaut mieux qu'une carte qui refuse de se dessiner.
## [1.48.0] — 2026-09-02 — RECHARGE-1, RAYON-2 et ROUTE-1

### Corrigé — le temps de charge était calculé sur une puissance qu'aucune borne ne tient
- Armelin : « il me dit 23 minutes de recharge… c'est très très optimiste » et
  « quand 16 min de charge sont affichées, j'en fais généralement 5 à 10 de
  plus ». Le modèle calculait avec la **puissance de pointe** du véhicule
  pendant toute la session. Une borne ne tient jamais sa pointe : elle décroît
  dès les premiers pourcents.
- **Huit relevés, une seule source** (EV Database, 02/09). La puissance
  moyenne d'une session 10 → 80 % vaut de 0,50 à 0,90 fois la pointe, médiane
  **0,63** — et la VF 8 d'Armelin tient 105 kW pour 150 de pointe. Ces
  moyennes entrent au catalogue, modèle par modèle.
- **Là où le relevé manque**, le planificateur estime aux **deux tiers** de la
  pointe, plafonnés à 130 kW — aucune moyenne mesurée ne dépasse ce plafond,
  pointe à 250 kW comprise. Mesuré vaut mieux que modélisé ; modélisé vaut
  mieux qu'optimiste.
- Effet chiffré sur la VF 8 : 40 kWh sur une borne rapide passent de **18 à
  25 minutes**. Ce sont les « 5 à 10 minutes de plus » constatées à la borne.
- Le choix de la borne suit la même puissance : comparer des bornes sur des
  pointes qu'aucune ne tient classait mal celles qui les tiennent le mieux.

### Corrigé — le cercle d'action supposait qu'on roule jusqu'à zéro
- Il promettait les kilomètres des **dix derniers pourcents**, quand le
  planificateur refuse déjà tout plan qui descend sous 10 %. Deux moitiés de
  l'application disaient deux choses de la même voiture. Le cercle garde
  désormais la même réserve que le plan.
- Il **ignorait la température** alors que l'application connaît la météo : en
  janvier, il promettait les kilomètres d'un mois de mai. Un appel, sur la
  position qu'on vient de recevoir, et le modèle du froid s'applique — jusqu'à
  45 % de consommation en plus.
- Sur la VF 8 : 400 km d'autonomie donnaient un cercle de 320 km, ils en
  donnent **288** ; 280 km donnaient 224, ils donnent **202**. Et par −5 °C,
  ce même cercle tombe sous 230 km.
- **La note le dit** : « Ils gardent 10 % de batterie en réserve, comme le
  plan de recharge, et tiennent compte des −5 °C relevés dehors. » Un chiffre
  juste et inexpliqué se lit comme une incohérence.

### Ajouté — un trajet plus direct, quand le service en propose un qui détourne
- Armelin : « je ne comprends pas l'itinéraire… qui me fait faire presque
  200 km de plus que le trajet des autres GPS ». Saumur → Montignac-Lascaux
  rendait **492 km** contre 345 partout ailleurs, en contournant Poitiers par
  Vierzon.
- L'application repère maintenant ces détours et **propose** l'autre trajet,
  avec les deux chiffres. Elle ne remplace rien : c'est l'usager qui tranche.

### Mesuré — la cause est dans le graphe public, et c'est chiffré
- Les **trois** moteurs d'IGN rendent les mêmes 492 km (OSRM, Valhalla,
  pgRouting). Ce n'est donc pas notre calcul.
- La décomposition dit pourquoi : le moteur est juste sur autoroute
  (Paris → Lyon ×1,06 sur le temps, Paris → Marseille ×1,12) et **surestime de
  moitié le temps sur les nationales** (Poitiers → Limoges : 2 h 25 annoncées
  pour 1 h 45 réelles, ×1,51). Il fuit un corridor qu'il croit lent.
- La parade mesurée : redemander le trajet « le plus rapide » en le
  **contraignant** à passer par trois points du tracé « le plus court ». Sur
  les sept trajets éprouvés, 492 km deviennent 318, et 166 deviennent 98 sur
  Saumur → Poitiers.

### Ce que ça coûte, et ce qui l'encadre
- **Le détecteur est gratuit** : le rapport route ÷ vol d'oiseau, deux
  coordonnées et une racine carrée. Les deux requêtes supplémentaires ne
  partent que s'il dépasse 1,5 — mesuré sur quatorze trajets, les liaisons
  autoroutières ordinaires tiennent entre 1,10 et 1,36.
- **La proposition n'apparaît qu'au-delà d'un dixième de la distance ET de
  25 km.** Cette règle garde les trois vrais cas et écarte les quatre autres,
  dont Paris → Lyon où le « direct » serait **plus long** (499 contre 466).
- **On dit aussi que le service l'estime plus lent**, parce qu'il surestime les
  nationales. Cacher cette moitié ferait passer la proposition pour gratuite.
- Appliquer le trajet ne repaie **aucune requête** : le tracé est déjà là.
## [1.47.0] — 2026-09-02 — ERGO-6 et ERGO-7

### Corrigé — trois défauts d'un même retour, capture d'écran à l'appui
- **Le panneau de recharge était inutilisable.** ERGO-5 avait laissé le rappel
  ambre À L'INTÉRIEUR de la rangée `display:flex` des deux boutons : il en
  devenait un troisième élément, réduit à une colonne de quelques caractères,
  son texte coupé lettre par lettre et « Tout afficher » débordant du cadre.
  « On ne comprend pas où cliquer. » La rangée se ferme désormais après ses
  deux boutons, et un parcours mesure la géométrie — pas les attributs.
- **La roue crantée ressemblait à un soleil**, et c'en était un : un cercle
  entouré de huit rayons DÉTACHÉS. Ce qui fait une roue, c'est que les dents
  tiennent à la couronne ; le contour est maintenant continu.
- **Le bouton « Trajets habituels » ne faisait rien.** `.iti-routines` portait
  `display: flex`, qui bat la règle par défaut de l'attribut `hidden` : la
  liste était TOUJOURS ouverte. Le même défaut expliquait la seconde moitié du
  retour — les deux lignes qu'ERGO-5 devait replier poussaient toujours le
  menu hors de l'écran.

### Ajouté — les réglages de bornes ont leur propre page (ERGO-7)
- Armelin : « la configuration du filtre de borne de recharge devrait s'ouvrir
  dans une fenêtre dédiée et pas afficher un menu interminable à scroller en
  plus des POI ». La roue crantée MÈNE désormais à une page qui ne porte que
  les réglages, avec une flèche pour revenir aux lieux — la même mécanique que
  les pages du planificateur, et la même leçon : deux réglages dépliés l'un
  sous l'autre forment un couloir, pas une interface.
- Refermer l'entonnoir ramène à la première page : on l'ouvre pour choisir ce
  qui s'affiche, et retomber sur les réglages des bornes surprendrait.

### Ajouté — pour que ça ne se reproduise pas
- Une règle globale `[hidden] { display: none !important }`, en tête de
  feuille. Un balayage a trouvé **sept classes** dans le même cas —
  `.iti-routines`, `.iti-actions`, `.bg-chiffres`, `.bg-poignee`,
  `.poi-filtres-effacer`, `.poi-legende-pastille`, `.reglages-barres`. Les
  corriger une par une aurait laissé la huitième arriver au prochain
  composant. Un test garde la règle et interdit tout concurrent.
- **La feuille basse s'ouvre à la taille de son contenu**, entre la
  mi-hauteur et 88 % de l'écran. Mesuré sur 412 × 915 : le planificateur
  demande 512 px et la mi-hauteur en donnait 458 — d'où les cinquante-quatre
  pixels qu'il fallait aller chercher au doigt. Elle SUIT aussi le contenu qui
  arrive après coup, parce que les raccourcis et les trajets habituels se
  lisent de façon asynchrone ; elle s'arrête dès que le doigt touche la
  poignée, et **au bout de 400 ms** de toute façon — une feuille qui grandit
  sous le doigt est pire qu'une feuille trop courte : le geste visait un
  bouton qui a bougé.

## [1.46.0] — 2026-09-02 — RGPD-1

### Corrigé — la page publique disait le contraire du code
- La page **« Vie privée »** affirmait « pas de trajets conservés ». C'était
  vrai quand elle a été écrite ; ça ne l'est plus depuis STATS-2 (01/09), qui
  enregistre des parcours à la demande, et encore moins depuis HIST-2 (02/09),
  qui y met le **tracé GPS complet**. Une page qui promet la franchise et
  affirme le contraire du code est le pire des faux.
- Elle décrit maintenant, sans détour, ce qu'un parcours gardé contient : un
  point tous les trente secondes avec vitesse et altitude, la destination
  saisie, le dénivelé, la température. Et elle dit que c'est *la donnée la
  plus révélatrice que cette application manipule*.
- Elle porte les trois bornes réelles : rien sans un appui explicite, rien qui
  quitte l'appareil, cinquante parcours au plus.
- Nouvelle section sur **« Contribuer à l'algorithme »** : rien ne part tout
  seul, ce que le fichier ne contient pas, et les **500 premiers et 500
  derniers mètres du tracé** qui sont coupés.
- La section géolocalisation disait « ni enregistrée, ni transmise ». La
  seconde moitié tient ; la première portait désormais une exception, qui est
  écrite.

### Corrigé — la page « À propos » avait deux affirmations périmées
- **« Aucune position envoyée »** était vraie du bouton « Me localiser » et
  fausse dès qu'on calcule un itinéraire DEPUIS sa position, ou qu'on suit un
  trajet : ce point part au service public de calcul d'itinéraire et à
  Overpass, qui relève les panneaux le long du tracé. C'est ce qui permet de
  guider, il n'y a pas d'autre façon de le faire, et c'est justement pour cela
  qu'il fallait l'écrire. Le titre devient « Aucun serveur qui nous
  appartienne » — ce qui, lui, reste vrai sans réserve.
- **« seulement si vous ouvrez la section Météo à l'arrivée »** : HIST-3
  appelle aussi Open-Meteo au moment où l'on enregistre un parcours. Les deux
  gestes sont maintenant nommés.

### Ajouté
- Un parcours E2E dédié à ces deux pages. Le contrat n'était écrit qu'à un
  seul endroit, et **rien ne le regardait** — c'est ainsi qu'il a dérivé
  pendant deux jours sans que personne le voie.
## [1.45.0] — 2026-09-02 — HIST-3

### Ajouté
- **Le dénivelé et la température** rejoignent l'historique — les deux manques
  qu'Armelin nommait dans la même phrase que le tracé, arrivé avec HIST-2.
- La comparaison de parcours porte deux lignes de plus. Ce sont elles qui
  **expliquent** les écarts que les autres montraient sans jamais en donner la
  cause : une consommation en hausse de 20 % un matin de janvier n'a rien d'un
  mystère quand la ligne « Température » dit −3 °C.
- Le fichier de contribution les emporte. Ni l'un ni l'autre ne désigne
  personne — un dénivelé décrit une route, une température à l'heure près
  décrit une journée dans un département — et ce sont les deux chiffres qui
  expliquent une consommation.

### Mesuré, et ce qui en découle
- **Le dénivelé a deux sources, et la gratuite passe d'abord.** Quand le
  récepteur a donné des altitudes sur au moins la moitié des relevés, on les
  lit : zéro appel. Sinon — le cas sur beaucoup de téléphones, et la raison du
  manque signalé — on demande le profil au service d'altimétrie de la
  Géoplateforme, **une fois**, au moment où l'usager appuie sur « Garder ».
  L'historique dit laquelle des deux a servi : « +340 / −310 m (GPS) » ne se
  lit pas comme « +340 / −310 m ».
- **L'altitude GNSS est bruitée de plusieurs mètres, même à l'arrêt.** Sommer
  les écarts bruts sur 360 relevés fabriquerait des centaines de mètres de
  montée sur un trajet plat. Une marche n'est comptée qu'au-delà de 5 m.
- **Un appel météo, à l'enregistrement**, sur le point d'arrivée — celui que
  le copilote interrogeait déjà pendant le trajet : aucune coordonnée nouvelle
  ne part. Pas de relevé par demi-minute en roulant, ce que la frugalité du
  projet refuse.
- **Le parcours est gardé D'ABORD, enrichi ensuite.** Attendre les deux
  relevés avant d'écrire aurait fait patienter jusqu'à dix-sept secondes —
  deux appels réseau, huit secondes de délai et une reprise chacun — devant un
  écran muet, et perdu le parcours si l'onglet s'était fermé entre-temps.
- **Les deux échouent en silence** : le champ reste absent, l'historique dit
  « non mesuré » et « non relevée », et le parcours s'enregistre quand même.
  Un « +0 / −0 m » serait un chiffre faux là où l'absence est vraie.
- Aucune couronne sur ces deux lignes : monter 400 m n'est ni mieux ni moins
  bien que d'en monter 40. Ce sont des circonstances, pas des performances.

## [1.44.0] — 2026-09-02 — MOTO-1

### Ajouté
- **Mode deux-roues** (Mon véhicule → « Je roule en deux-roues ») : pendant le
  suivi, l'application annonce les sections du trajet où la **remontée
  d'interfile est permise**, 300 m avant d'y entrer, avec la longueur de la
  section et les deux plafonds d'allure.
- Zéro requête de plus : les sections se lisent dans la MÊME réponse Overpass
  que les limites de vitesse et les tonnages. Les chemins portaient déjà
  `lanes` et `oneway` — on ne les lisait pas.

### Vérifié avant d'écrire
- L'interfile n'est plus une expérimentation : le **décret n° 2025-33 du
  9 janvier 2025** l'a généralisée à toute la France depuis le 11 janvier
  2025, en créant l'article R. 412-11-3 du code de la route. Les conditions
  codées sont celles de cet article, relues sur Légifrance : autoroute ou
  route à chaussées séparées d'au moins deux voies, limitée à 70 km/h ou
  plus, trafic bloqué sur toutes les voies, 50 km/h au plus — 30 si une file
  est à l'arrêt.

### Ce que ce mode NE fait PAS
- Il ne change **ni le tracé** (le moteur d'itinéraire public n'a pas de
  profil moto) **ni l'heure d'arrivée**. Ce qu'un motard gagne dépend de son
  allure entre les files, donc d'un choix qui engage sa sécurité : annoncer
  « vingt minutes de moins » fixerait un objectif à tenir.
- Il ne parle **pas à voix haute** : c'est une information de contexte, pas de
  sécurité, et une voix pendant qu'on remonte les files détournerait
  l'attention au pire moment.
- Il **se tait** sur toute voie dont OSM ne prouve pas qu'elle est à chaussées
  séparées. Se taire à tort coûte une information ; parler à tort envoie
  quelqu'un entre deux files qui se croisent.
## [1.43.0] — 2026-09-02 — FOND-5

### Ajouté
- **Bâtiments en relief** (Affichage → Fonds → « Bâtiments en relief ») :
  réponse à « existe-t-il des cartes 3D gouvernementales pour une navigation
  en 3D avec les bâtiments en relief ? ». Oui — et la donnée était déjà dans
  nos tuiles. La couche `bati_surf` du PLAN.IGN porte un attribut `hauteur`
  en mètres : **aucune source de plus, aucune clé, aucun octet de plus sur le
  réseau**, la tuile étant déjà téléchargée pour les noms de rue.
- Cocher la case **incline la caméra** à 50° : à plat, une extrusion ne se
  voit pas, et l'option n'aurait rien fait de visible.

### Mesuré
- Couverture de l'attribut `hauteur`, cinq tuiles réelles décodées le 02/09 :
  Paris 4e 583/710 (82 %, médiane 8,8 m, max 35,7 m), Lyon 1 806/2 222
  (81 %), Le Plessis-Trévise 175/256 (68 %, médiane 5,1 m — du
  pavillonnaire), Marseille et un village de Charente 100 %.
- Les 18 à 32 % de bâtiments sans hauteur **restent plats** : leur en donner
  une par défaut ferait une ville inventée. Le fond raster continue de les
  dessiner en deux dimensions, et la note du panneau le dit.
- `alti_sol` n'est PAS utilisé comme base : c'est l'altitude absolue du sol,
  et la passer en base ferait flotter Paris trente-cinq mètres au-dessus de sa
  propre carte.
## [1.42.0] — 2026-09-02 — HIST-2

### Ajouté
- **Relancer** un parcours depuis l'historique : cocher un trajet, cliquer, et
  le planificateur s'ouvre sur la même destination. Le départ n'est PAS celui
  d'alors — c'est la position courante, pour que « → Travail » se relance
  aussi depuis chez un ami.
- Le **tracé** est enregistré : chaque relevé porte sa position, arrondie au
  mètre. Elle ne coûte aucun appel — le fixe qui donne la vitesse donnait déjà
  la position, et on la jetait. Mesuré : +11 Ko par trajet de trois heures,
  les cinquante trajets gardés passant de 1,6 à 2,2 Mo.
- Le fichier de contribution emporte désormais le tracé, **privé de ses 500
  premiers et 500 derniers mètres**. Un tracé entier commence devant une
  porte ; le milieu est ce qui apprend quelque chose. Les deux listes « ce qui
  part / ce qui ne part pas » ont été réécrites en conséquence.

### Corrigé
- Les extrémités enregistrées (avec le libellé de l'adresse d'arrivée) ne
  partent PAS dans le fichier de contribution — un test le vérifie, parce que
  c'est exactement ce que le floutage promet de retirer.

### Compatibilité
- Les parcours gardés avant cette version n'ont ni tracé ni destination : le
  bouton « Relancer » reste éteint pour eux et dit pourquoi, plutôt que de
  faire un clic sans effet.

## [1.41.0] — 2026-09-02 — VEHIC-3

### Ajouté
- Seize modèles 2026 au catalogue, exactement la liste qu'Armelin avait
  donnée avec ses liens de configurateurs : Cupra Raval Endurance, VW
  ID. Polo 52 kWh, DS N°7 (74 kWh, grande autonomie, grande autonomie
  intégrale), DS 3 E-Tense, BYD Atto 3 EVO (propulsion et intégrale), et les
  huit Tesla du millésime 2026 (Model 3 et Model Y en Propulsion, Premium
  propulsion et Premium intégrale ; Model S et Model X Plaid).
- Les Tesla 2026 portent leur ANNÉE DANS LEUR NOM et non seulement dans le
  champ `annees` : une liste déroulante ne montre que le libellé, et
  « Model 3 Propulsion » de 2023 et de 2026 n'ont ni la même batterie ni la
  même pointe de charge. C'était la demande « Tesla par année ».

### Mesuré, et pas ajouté
- Les versions d'entrée du Raval et de l'ID. Polo (37,5 kWh) sont annoncées
  par la même source à 50 kW de charge pour l'une et 88 kW pour l'autre, sur
  la même plate-forme et la même batterie. L'une des deux fiches est fausse ;
  elles restent dehors jusqu'à ce qu'une seconde source tranche.
- Le BYD Atto 3 EVO a été recoupé sur le communiqué de BYD France : 510 km et
  220 kW sous 800 V, chiffres assez surprenants pour mériter la vérification.

## [1.40.0] — 2026-09-02 — FOND-4 et RAYON-1 : les noms de rue, et un cercle honnête (PR #186)

### Corrigé
- **Les noms de rue paraissent sur le satellite.** « En mode satellite, quand
  on zoome au maximum sur une rue, les noms de rue ne sont pas affichés alors
  qu'ils le sont en carte IGN. » **La cause était dans mon extraction** :
  FOND-1 avait pris les toponymes de LOCALITÉ et les numéros de route, mais pas
  `toponyme_routier_odonyme_lin` — la couche des odonymes. Elle était dans les
  mêmes tuiles depuis le début ; je ne l'avais pas vue.
  Deux calques, comme le veut le style officiel : la forme abrégée entre les
  zooms 15 et 17, la forme entière au-delà. Sur imagerie ils héritent du blanc
  cerné de noir, sans qu'on répète la règle.

### Changé — le rayon d'action penche du côté prudent
Un collègue d'Armelin : « le rayon d'action sous forme de cercle semblait
beaucoup trop optimiste par défaut […] il vaut mieux afficher des autonomies
légèrement plus pessimistes que de faire croire à l'utilisateur qu'il peut
aller aussi loin. »

**Il a raison, et le biais est structurel** — ce n'était pas un réglage de
consommation : une autonomie se dépense sur des **routes**, un cercle se mesure
à **vol d'oiseau**. Un cercle de 300 km de rayon promet des points qu'aucune
route ne rejoint en 300 km.

**Mesuré sur huit trajets français** avec le moteur de la Géoplateforme
(route ÷ vol d'oiseau) : Nantes–Rennes 1,09 · Paris–Reims 1,11 ·
Bordeaux–Toulouse 1,16 · Lyon–Grenoble 1,18 · Paris–Orléans 1,19 ·
Le Plessis–Melun 1,21 · Marseille–Nice 1,33 · Lille–Amiens 1,42.
**Médiane 1,19, moyenne 1,21.**

On retient **1,25** — au-dessus des deux, en deçà du pire cas : le choix penche
du côté pessimiste, comme demandé. Concrètement, 400 km d'autonomie tracent un
cercle de 320 km. Et **l'écart s'explique à l'écran** : un chiffre juste et
inexpliqué se lit comme un chiffre faux, la leçon du 31/08.

### Tests
- 4 tests sur les odonymes, dont celui qui garde le fond Plan intact (il porte
  déjà ses noms de rue, cuits dans la tuile).
- 3 tests sur le rayon, dont celui qui borne le facteur entre la moyenne
  mesurée et le pire cas.
- Le parcours des anneaux vérifie les rayons réduits : 400 et 280 km
  d'autonomie donnent 320 et 224 km de cercle.
## [1.39.0] — 2026-09-02 — ERGO-5 : le doublon tombe, la roue crantée arrive (PR #185)

### Supprimé — la décision d'Armelin
La recherche par catégories « dans la vue, à la demande » **disparaît du
panneau de recharge**. Elle faisait doublon avec les familles de POI de
l'entonnoir, mêmes libellés, dans le même panneau depuis ERGO-3 : deux listes
identiques ne se choisissent pas, elles se confondent.

Armelin a tranché : « on va garder les POI continus et supprimer le doublon
dans le panneau de recharge. » Les familles de l'entonnoir font le même
travail, et mieux — elles restent affichées, ce qui en fait une **légende**.

### Changé
- **Une roue crantée remplace la ligne « Recharge et services ».** « Elle n'est
  pas assez visible comme étant un bouton cliquable […] ajouter une roue
  crantée à droite de l'indication "filtres actifs" […] ce qui permettrait
  également de soulager l'écran en supprimant une ligne. » C'est fait : la puce
  **allume** la couche, la roue la **règle**, et la ligne de titre a disparu.
  Deux boutons côte à côte, jamais l'un dans l'autre — les imbriquer aurait
  rendu l'un des deux inatteignable au clavier.
- **Le volet de réglages arrive fermé.** Chez lui c'était un `<details open>`,
  parce qu'il occupait une page entière ; rangé dans l'entonnoir et ouvert
  d'office, il repoussait les familles hors de l'écran — le défaut même
  signalé.
- **Les trajets habituels se rangent derrière un bouton** à flèche remontant le
  temps. « Deux lignes s'ajoutent automatiquement […] cela permettrait de voir
  le menu Itinéraire entier sans avoir à scroller. »
  *Ce n'est pas une contradiction avec « un menu caché est un menu
  introuvable »*, et c'est pourquoi le bouton reste **en ligne et visible** :
  ce qui se replie est une liste variable qui repoussait le reste hors écran ;
  son point d'entrée, lui, ne bouge pas.

### Tests
- `categories.spec.ts` disparaît avec la fonctionnalité qu'il gardait.
- Le parcours du seuil de zoom garde ce qui reste vrai : le champ de réseau
  fonctionne à tout zoom.
- Les raccourcis de parcours absorbent la roue crantée — un seul fichier bouge,
  comme promis.

## [1.38.0] — 2026-09-02 — Le XPENG L03, ses quatre versions (PR #184)

### Ajouté
Les quatre versions du **XPENG L03** — RWD Standard Range, RWD Long Range,
RWD Long Range Ultra, AWD Performance Ultra.

**Je l'avais écarté la veille, et j'avais raison de le faire ainsi.** XPENG ne
cataloguait alors que des G6, G9, P7 et X9 : « L03 » ne correspondait à rien
que je sache rattacher, et j'ai préféré demander plutôt que deviner. Armelin a
donné le configurateur officiel français — c'est un modèle de 2026, arrivé en
concession. **Demander a rendu la bonne réponse ; inventer aurait rendu la
mauvaise.**

### D'où viennent ces chiffres
Le modèle est **trop récent** pour avoir une fiche complète chez la source des
six véhicules d'hier. Les capacités **utiles** et les crêtes de charge viennent
donc d'EV Database, qui distingue explicitement « usable » de la capacité brute
— c'est le champ dont ce catalogue a besoin, et la raison même pour laquelle je
refuse les communiqués.

**Et elles sont recoupées** : les 193 kW de la Standard Range figurent aussi
sur le site officiel de XPENG France. C'est exactement le recoupement qui
manquait à l'Alpine A390 la veille, et qui m'avait fait renoncer à recopier
vite.

| Version | Utile | Crête DC | WLTP |
|---|---|---|---|
| RWD Standard Range | 57,0 kWh | 193 kW | 445 km |
| RWD Long Range | 69,5 kWh | 236 kW | 520 km |
| RWD Long Range Ultra | 69,5 kWh | 236 kW | 480 km |
| AWD Performance Ultra | 69,5 kWh | 236 kW | 440 km |

**Les deux « Ultra » partagent la batterie de la Long Range** : leur autonomie
plus faible vient des jantes de 20 pouces et de la transmission intégrale, pas
d'un pack plus petit. Leur donner une capacité réduite aurait sous-estimé leur
portée à chaque trajet — et c'est ce qu'un tableau lu trop vite aurait produit.

### Tests
- 4 tests, dont celui qui garde la batterie partagée des « Ultra » et celui qui
  nomme le recoupement des 193 kW.

## [1.37.0] — 2026-09-02 — Six véhicules ajoutés, neuf laissés de côté (PR #183)

### Ajouté
Sur les quinze modèles listés par Armelin le 02/09, **six sont entrés** :
Alpine A390, MG Cyberster, Smart #5, BYD Atto 2, BYD Seal U, BYD Tang.

**Une seule source, et c'est délibéré.** La veille, dès le premier modèle de sa
liste, deux sources françaises donnaient **150 kW et 190 kW** de charge rapide
pour la même A390. Ces chiffres pilotent la planification des arrêts : mélanger
les provenances aurait produit un catalogue *incohérent* plutôt qu'imprécis.
Les six viennent des fiches techniques d'automobile-propre relevées le 02/09,
qui distinguent capacité **brute** et **utile** — ce que la plupart des
communiqués ne font pas. La Smart #5 en est l'exemple : 100 kWh bruts,
**94 utilisables**, et prendre la brute aurait promis 6 % d'autonomie qui
n'existent pas.

### Ce qui reste à sourcer, et pourquoi
Cupra Raval, VW ID.Polo, DS N°7 et DS 3 E-Tense, BYD Atto 3 EVO, XPENG L03, et
les variantes Tesla par année. Les uns sont trop récents pour avoir une fiche
stable ; les autres portent un nom qui ne correspond à aucun modèle catalogué —
« XPENG L03 » notamment, que je n'ai pas su rattacher à un véhicule réel.

**Le catalogue ne fait que pré-remplir un formulaire** : chaque champ reste
modifiable, et un modèle absent ne bloque personne. C'est ce qui permet
d'attendre une source sûre plutôt que d'inventer.

### Tests
- Les six modèles ont leurs trois chiffres, et deux tests nomment les pièges
  évités : les 150 kW de la fiche contre les 190 du communiqué, et la capacité
  utile de la Smart #5 contre sa capacité brute.

## [1.36.0] — 2026-09-02 — PONT-1 : les passages trop limités s'annoncent (PR #182)

### Ajouté
- **L'application prévient quand un passage du trajet est limité à un tonnage
  inférieur au poids déclaré du véhicule** — à mille mètres, de quoi s'arrêter
  ou tourner avant l'ouvrage. La phrase nomme le pont, sa limite ET la masse :
  c'est la comparaison qui décide, et vingt kilos d'écart ne valent pas une
  tonne. Elle est dite à voix haute : celui qui roule ne lit pas l'écran.

Armelin : « ma Vinfast VF8 Plus […] pèse 2 520 kg et peut être dangereuse sur
certains ponts de France. Par exemple, le pont de fer situé entre Coudret et
Germeville en Charente a fait l'objet d'une limitation à 2 tonnes. »

### Ce que ça coûte : rien
La donnée est dans OpenStreetMap et elle est **dense** — 184 chemins
`maxweight` mesurés dans 35 × 30 km de Charente, dont 122 à 3,5 t. Et le
corridor interroge **déjà** Overpass le long du tracé pour les limites de
vitesse et les giratoires : `maxweight` entre dans la même union. **Zéro
requête de plus** pour un service tenu par des bénévoles.

### Ce qu'on ne prétend PAS faire
**On avertit, on n'évite pas.** Le service public d'itinéraire n'accepte aucun
paramètre de poids : on ne peut pas lui demander de contourner. Ce qu'on peut
faire, c'est le dire assez tôt.

**Et sans masse déclarée, on se tait.** Aucune source publique française ne
donne la masse d'un modèle — même constat qu'en août pour la capacité de
batterie. Le champ « Masse » existe déjà dans « Mon véhicule » (il sert au
dénivelé depuis le 28/08) ; tant qu'il est vide, aucun avertissement. Alerter
au hasard vaut moins que se taire : un conducteur qui reçoit un avertissement
infondé cesse d'écouter les suivants.

### Corrigé en route
La masse se lit **seule**. Mon premier jet la prenait dans le profil complet du
planificateur, qui rend `null` tant que la batterie et la consommation ne sont
pas saisies — or on peut connaître le poids de sa voiture sans avoir renseigné
le reste. Attrapé par un parcours, pas au volant.

### Tests
- 17 tests unitaires sur la lecture d'OSM, dont les livres (7 500 lbs valent
  3,4 t, pas 7 500 — l'erreur aurait été silencieuse), `maxweight=none`, et
  l'égalité qui PASSE (un panneau « 3,5 t » autorise 3,5 t).
- Un pont de trente mètres est retenu là où la règle des limites de vitesse
  — deux points, cent mètres — l'aurait écarté.
- 5 tests sur la lecture de la masse, et 2 parcours : l'avertissement à
  l'approche, et le silence sans masse déclarée.
## [1.35.0] — 2026-09-02 — ERGO-4 : six menus rendus atteignables (PR #181)

Six retours d'usage, tous sur la même idée : **une option qu'on ne voit pas
n'existe pas.**

### Changé
- **« Recharge et services » passe en TÊTE de l'entonnoir, avec son picto.**
  « Écrit tout en bas et sans aucun logo, on voit à peine que c'est un menu
  cliquable. » C'est moi qui l'avais enterré : ERGO-3 l'a déménagé dans
  l'entonnoir et posé À LA SUITE du reste, sous quatorze pastilles et deux
  boutons. **Déplacer sans hiérarchiser, c'est cacher** — et il s'agit de la
  raison d'être de cette application. La puce « Bornes de recharge » monte
  avec lui.
- **Le panneau des filtres ne sort plus de l'écran.** Sur mobile, il déroulait
  sous le pli sans le moindre ascenseur. Il se borne désormais à ce qui reste
  d'écran, avec son propre défilement.
  *Ce n'est pas le centrage demandé, et voici pourquoi* : une mesure a montré
  que le conteneur de contrôle MapLibre porte une `transform`, ce qui en fait
  le bloc conteneur de tout descendant `fixed` — le panneau « centré » se
  posait à x = −143, y = −179, moitié hors écran. Le borner dans le flux fait
  ce qui était demandé au fond : **en voir le contenu et le faire défiler.**
- **L'historique rejoint le Menu**, dans son propre composant. Demandé deux
  fois. Mon premier refus était mauvais : j'avais craint un bouton de droite
  qui ouvre le volet de gauche — la réponse n'était pas de renoncer, c'était
  d'extraire la page.
- **Le menu du trajet tient à l'écran** : deux entrées permanentes — « Mon
  véhicule » et « Options du trajet » — au lieu de huit il y a deux jours.
  « Des options masquées sont des options potentiellement introuvables. »
- **La version descend tout en bas du Menu.** On ouvre ce menu pour régler
  l'affichage, pas pour lire un numéro : le poser au milieu, c'était le faire
  lire à tout le monde à chaque ouverture.
- **Un clic dans le vide referme les volets** — deux moyens de fermer valent
  mieux qu'un.

### Ce que ce dernier changement PRÉSERVE, et qui n'était pas gratuit
Deux parcours défendaient la règle inverse depuis le 27/08, avec un motif
réel : « on coche une couche, on inspecte un point, on en coche une autre ».
Refermer au premier POI cliqué aurait cassé ce va-et-vient. **La règle porte
donc sur LE VIDE** : un clic sur une de nos couches ne referme rien, et un
parcours neuf le garde.

Premier jet raté, gardé ici parce qu'il vaut leçon : j'avais énuméré NOS
couches (`poi-`, `iti-`, `trafic-`, `bg-`) et oublié `filtre-poi-points`,
`itineraire-trait`, `variantes-trait`. Une liste de ce qu'on possède se périme
au prochain calque ; **on énumère donc le FOND**, qui ne bouge que si l'on
change de fond.

### Tests
- Les deux parcours qui défendaient l'ancienne règle sont retournés, motifs
  des deux époques conservés.
- 1 parcours neuf garde le va-et-vient : cliquer un point n'efface pas le menu.
- Les parcours de l'historique passent par le Menu — le raccourci `volets.ts`
  a absorbé le déménagement, comme il le promet.

## [1.34.0] — 2026-09-02 — VERSION-2 : le numéro affiché ne peut plus mentir (PR #180)

### Corrigé
- **La production affichait « 1.31.0 » en servant la 1.33.0.** VERSION-1, livré
  quelques heures plus tôt pour répondre à « je ne sais pas si j'ai la bonne
  version en cache », lisait le numéro dans `package.json` — et j'ai oublié de
  l'incrémenter deux livraisons de suite. **Un numéro faux est pire qu'aucun
  numéro** : c'est exactement le doute d'Armelin, mais estampillé par
  l'application.
- **Le numéro vient désormais du journal.** L'entrée la plus haute de
  `docs/CHANGELOG.md` EST la version livrée, et la règle du projet impose une
  entrée à chaque PR. La discipline n'est plus à tenir : elle est supprimée.
  Un journal illisible **arrête la construction** au lieu de livrer un
  « 0.0.0 » que personne ne remarquerait.

### Tests
- 4 tests gardent la forme dont la construction dépend : l'entrée de tête est
  un numéro sémantique, elle est la plus haute, aucun numéro n'est écrit deux
  fois, et **aucun marqueur de fusion ne traîne** — celui-là a été payé trois
  fois cette semaine.

## [1.33.0] — 2026-09-02 — PARK-4 : les places libres, en direct (PR #179)

### Ajouté
- **La feuille de parkings montre les places réellement libres**, quand la
  collectivité les publie — avec **l'âge du relevé** et le nom de qui publie.
  Ces parkings-là passent devant : c'est l'information qu'on cherche en
  arrivant, et elle vaut mieux qu'une capacité.
- **« Complet » s'écrit en toutes lettres**, jamais « 0 place » : le premier se
  lit comme une décision, le second comme une donnée.

### Mesuré, et c'est ce qui a trié les sources
Armelin donnait deux liens. **Aucun des deux n'était utilisable, et deux
autres l'étaient** :

| Source | Verdict | Mesure du 02/09 |
|---|---|---|
| **Aix-Marseille Provence** | **branchée** | 38 parkings, horodatés à la **minute** |
| **Nantes Métropole** | **branchée** | 21 parcs-relais, relevés de **3 minutes** |
| **Issy-les-Moulineaux** (son lien) | **écartée** | « temps réel » depuis le **6 avril 2025** — 17 mois — et tous les parkings à 100 % |
| **Paris** (son lien) | **rien à brancher** | 125 ouvrages, tarifs, capacités — **aucune occupation** |

**LE PIÈGE QUI VALAIT LA MESURE** : Aix-Marseille horodate en **heure de
Paris** sans le dire. Lu comme de l'UTC, son relevé tombe deux heures dans le
futur — et une garde de fraîcheur écrite naïvement le laisse passer. Nantes,
lui, horodate en ISO avec son fuseau : lui appliquer la même correction
décalerait deux fois. Les deux cas sont testés, changements d'heure compris.

**LA RÈGLE** : moins d'une heure, sinon rien. Un relevé absent vaut mieux qu'un
zéro faux — c'est exactement ce qu'Issy publie depuis dix-sept mois.

### Frugalité
Un appel de plus, et **seulement si une collectivité couvre l'arrivée** : pour
l'immense majorité des destinations, la carte des emprises répond non et
personne n'est dérangé. Le résultat est gardé pour tout le trajet. Une ville
qui ne répond pas n'efface rien : on retombe sur la liste OpenStreetMap.

### Aussi mesuré cette nuit, sans code à la clé
- **Règles de circulation (DiaLog)** : la plateforme publie un DATEX II
  national de **100 Mo** et **ignore tout filtre** — `?bbox=` et `?limit=`
  rendent les mêmes 100 Mo. Inexploitable sans backend, que le projet
  s'interdit. À rouvrir si DiaLog ajoute un filtrage par emprise.
- **Limites de tonnage** : la donnée est dans OpenStreetMap et elle est
  **dense** — 184 tronçons `maxweight` dans 35 × 30 km de Charente, dont 122 à
  3,5 t. Et elle ne coûterait **aucune requête de plus** : le corridor
  interroge déjà Overpass le long du tracé. Ce qui manque est le POIDS DU
  VÉHICULE, qu'aucune source publique ne donne par modèle.

### Tests
- 17 tests unitaires, dont les deux formes d'horodatage, le relevé d'Issy
  écarté, et un relevé « dans le futur » qui doit l'être aussi.
- 2 parcours : l'ordre d'affichage avec l'âge du relevé, et le relevé périmé
  qui ramène la phrase d'avant.

## [1.32.0] — 2026-09-02 — Savoir ce qu'on exécute, et sept défauts (PR #178)

### D'ABORD : la version se lit, et la mise à jour se force — VERSION-1
Armelin, après un second essai à pied : « je ne sais pas si j'ai la bonne
version en cache ». **Il avait raison de douter, et rien ne pouvait le lui
dire.** L'application est une PWA : son service worker garde le paquet
précédent jusqu'à ce qu'il cède la place. Trois de ses retours du jour — la
carte noire, l'absence de voix, l'absence de recalcul — peuvent s'expliquer par
un paquet périmé, et **sans numéro affiché, ni lui ni moi ne pouvons
trancher**.

Le menu porte donc « Version 1.32.0 » et un bouton **« Mettre à jour
l'application »** qui vide les caches, désinscrit le service worker et
recharge. Les favoris et l'historique ne sont pas touchés, et c'est écrit. Le
message de carte perdue vide lui aussi le cache : si le noir venait d'un paquet
périmé plutôt que de la mémoire graphique, ce bouton doit aussi en sortir.

### Corrigé
- **HIST-2 — la comparaison illisible en sombre.** Deuxième signalement du même
  défaut : le balayage de contraste de HIST-1 **n'ouvrait pas la comparaison**,
  il n'avait donc rien à y mesurer. Un garde-fou ne vaut que ce que son
  parcours fait paraître à l'écran ; celui-ci l'ouvre désormais.
- **HIST-3 — la comparaison ne partait plus.** « L'affichage reste et je ne
  peux pas l'enlever même en fermant la page d'historique. » Elle a un bouton
  « Fermer », elle tombe quand on quitte la page, et elle tombe aussi quand la
  sélection change — ses chiffres portaient sur les parcours cochés à ce
  moment-là.
- **PARK-3 — la feuille masquait son propre interrupteur.** Elle s'ouvre
  maintenant au-dessus du rond « P », qui reste pressable.
- **GUIDE-6 — aucun recalcul à pied.** « Le GPS m'a fait passer le tracé à
  l'intérieur d'une résidence protégée par un digicode […] j'ai fait le tour du
  pâté de maison et le GPS n'a jamais recalculé. » **Le seuil d'écart était
  celui d'une voiture** : quatre-vingts mètres, la distance d'une rue à sa
  parallèle. Un piéton contourne un immeuble en trente. Le seuil suit
  désormais le profil — trente mètres à pied, quatre-vingts en voiture, et la
  marge de la voiture reste le défaut prudent quand le profil est inconnu.
- **FOND-3 — les étiquettes qui bavent sur le satellite.** « Un halo blanc en
  fond pour faire ressortir les lettres noires du nom des villes vient faire
  tache avec un rendu qui bave un peu. » Le style PLAN IGN écrit ses toponymes
  en **noir cerné de blanc à moitié transparent** : invisible sur un fond uni,
  laiteux sur une photo. Sur imagerie, on applique la convention
  cartographique — **texte blanc, cerne noir opaque et serré**. Le fond Plan
  n'est pas touché : corriger l'IGN chez lui serait présomptueux.

### Changé — ERGO-3, l'ergonomie des filtres
Le raisonnement vient d'un collègue d'Armelin, et il est juste : « lorsqu'on
clique sur itinéraire, on a le bouton "Recharge et services" qui permet de
configurer le filtre des bornes […] et lorsque je suis dans la carte, j'ai le
bouton en entonnoir qui permet de configurer le filtre des POI […] il aurait
été plus logique de sortir la section "Recharge et services" du menu itinéraire
pour l'inclure directement au niveau des filtres ». Armelin : « je suis assez
d'accord avec lui ».

**Les filtres de recharge vivent désormais dans l'entonnoir**, avec les autres
filtres. La puce « Bornes de recharge » et le choix des réseaux étaient deux
moitiés du même geste, séparées par tout l'écran. Le planificateur y gagne une
entrée de moins à faire défiler — le but même de la remarque.

### Tests
- 2 parcours pour la version : un vrai numéro (et non un gabarit non remplacé),
  et un cache témoin qui doit VRAIMENT disparaître au clic.
- 2 parcours pour la comparaison : contraste réel calculé dans la page, et les
  trois façons dont elle doit disparaître.
- 1 parcours pour la feuille de parking, qui presse ensuite le bouton — la
  géométrie ne prouve pas l'atteignabilité.
- 5 tests unitaires pour l'écart piéton, dont celui qui garde le défaut
  prudent quand le profil est inconnu.
- 4 tests unitaires pour les étiquettes sur imagerie, dont celui qui garde le
  fond Plan intact.
- Les deux raccourcis de parcours (`volets.ts`, `planificateur.ts`) absorbent
  le déménagement, comme ils le promettent : un seul fichier bouge.

## [1.31.0] — 2026-09-01 — Cinq défauts d'un essai à pied (PR #177)

Armelin a fait le premier essai piéton ce matin. Cinq retours, cinq
corrections — et deux d'entre elles renversent des décisions que j'avais
défendues, ce qui est dit ici explicitement.

### Corrigé
- **CARTE-1 — la carte noire après le trajet.** « Quand un trajet est terminé,
  la cartographie affiche une page noire et plus aucune carte ne s'affiche. »
  Les boutons, l'échelle et la boussole restaient là — ils vivent DANS le
  conteneur de la carte — mais le canevas ne dessinait plus rien.
  **LA CAUSE EST UNE PERTE DE CONTEXTE WebGL**, et elle est documentée dans
  MapLibre : `_contextLost` DÉTRUIT le style et attend que le système rende le
  contexte. Un téléphone qui reprend sa mémoire graphique après une longue
  navigation fait exactement cela — mesuré du côté de l'application : style
  absent, zéro calque, canevas noir. Rien ne la gérait.
  On ne rend pas un contexte que le système a repris. Mais un rectangle noir
  **sans un mot** fait croire à une application cassée : l'application le dit
  désormais, rappelle que l'itinéraire est conservé (il vit dans l'adresse) et
  offre de recharger. Si le système rend le contexte, le message s'efface et
  la carte revient d'elle-même.
- **HIST-1 — l'historique illisible en thème sombre.** « C'est écrit ton sur
  ton sur mobile et je ne peux pas sélectionner le parcours archivé car je ne
  vois pas ce qu'il y a écrit dessus. » MESURÉ : `rgb(0, 0, 0)` sur
  `rgb(14, 16, 20)`, soit un contraste de **1,1**. La ligne est un `<label>` et
  aucune règle ne lui donnait de couleur : elle héritait du NOIR par défaut du
  navigateur. En thème clair, noir sur blanc, la faute était invisible.
  Un parcours balaie maintenant TOUT le volet et calcule le contraste réel de
  chaque texte : la faute — un élément qui ne nomme pas sa couleur — peut
  renaître partout, et ne se voit jamais en thème clair.
- **BANDEAU-1 — le cartouche mangeait la frise du trajet.** « Quand ce message
  arrive, le panneau occupe une grande surface et masque la barre verticale de
  visualisation du trajet. » DEUX CAUSES, et il fallait les deux : le
  cartouche allait jusqu'à 12 px du bord droit, là où la frise vit à 10 px sur
  18 px de large — il la recouvrait PAR CONSTRUCTION, message ou pas ; et
  l'aveu des repères, deux lignes, le faisait grandir. Le cartouche laisse
  désormais sa colonne à la frise, et l'aveu suit la règle qu'Armelin a
  lui-même énoncée pour ce genre d'information (« à l'identique de la ligne
  info trafic orange ») : il se lit **au dépliage**, pas en roulant.

### Changé — deux décisions renversées, à sa demande
- **PARK-2 — le rond « P » et les parkings.** « Le panneau de parking bleu
  s'affiche en bas à droite et vient couper la boussole. Je préfère le déplacer
  à droite du rond de vitesse GPS, mais pas tout collé. » Il prend maintenant
  le repère de la vitesse, douze pixels à sa droite — et il ne recouvre plus
  la boussole (mesuré : il la recouvrait bien).
  Surtout : **la liste s'ouvre d'elle-même à l'approche**, comme il l'a
  demandé. PARK-1 ne demandait rien tant qu'on n'avait pas pressé le bouton,
  par frugalité envers Overpass. La frugalité est préservée autrement, et un
  parcours la garde : l'appel automatique est EXACTEMENT celui que le clic
  aurait fait — **un seul**, gardé en mémoire pour tout le trajet. Refermée,
  la feuille ne se rouvre pas toute seule.
- **VOIX-3 — la voix parle par défaut.** « Pas de guidage vocal. Je ne sais pas
  si c'était parce que j'étais à pied. » Ce n'était pas la marche : la voix
  était **muette tant qu'on n'avait pas trouvé son bouton**.
  Ce défaut était défendable — « une application qui se met à parler toute
  seule au premier trajet est une application qu'on désinstalle », disait le
  parcours qui le gardait. Mais « Démarrer le suivi » EST le geste d'usager
  que les navigateurs exigent avant de laisser une page parler : le doute ne
  coûtait rien à personne, sauf à celui qui roulait en silence.
  La crainte d'hier est traitée autrement : la voix **se présente une fois** et
  dit comment la couper, puis n'y revient plus. Un silence choisi est respecté
  pour toujours.

### Tests
- 2 parcours provoquent une **vraie** perte de contexte WebGL
  (`WEBGL_lose_context`), pas un événement simulé : l'un vérifie que le style
  meurt et que l'application le dit, l'autre que le message s'efface quand le
  système rend le contexte.
- 1 parcours calcule le contraste WCAG réel de chaque texte du volet en thème
  sombre sur téléphone.
- 2 parcours mesurent au pixel que le cartouche laisse sa colonne à la frise,
  avec garde de non-vacuité (les deux boîtes doivent se croiser en hauteur).
- 3 parcours de parking : l'ouverture automatique en UN appel, la feuille qui
  ne se rouvre pas, et la géométrie du rond « P ».
- Le parcours qui défendait le silence par défaut est réécrit pour défendre
  la nouvelle règle ET ce qu'elle préserve.
- Contre-épreuves faites sur les quatre correctifs, construction vérifiée à
  chaque fois.

## [1.30.0] — 2026-09-01 — PARTAGE-1 : contribuer sans se livrer (PR #175)

### Ajouté
- **Un bouton « Contribuer à l'algorithme »** dans l'historique, tel qu'Armelin
  l'a spécifié : « un bouton dédié […] en indiquant aux gens qu'on floute les
  adresses de départ et d'arrivée. D'exposer le fichier à l'utilisateur qui
  pourra vérifier le contenu avant de nous l'envoyer. »
- **Ce qui part et ce qui NE part pas sont écrits côte à côte**, avant le
  fichier — puis le fichier lui-même est montré **en entier**, lisible, tel
  qu'il sera envoyé. Une promesse de floutage qu'on ne peut pas vérifier ne
  vaut rien ; celle-ci se vérifie en lisant les vingt lignes en dessous.

### Ce que le floutage retire, exactement
En ouvrant les données, j'ai trouvé mieux que prévu : **un parcours enregistré
ne contient aucune coordonnée**. Les relevés portent un temps depuis le départ,
une vitesse et une altitude — jamais un point. Deux champs seulement pouvaient
désigner quelqu'un, et tous deux disparaissent :

- **le titre**, fabriqué à partir des libellés de départ et d'arrivée
  (« Le Plessis-Trévise → 12 rue de la Paix ») — retiré ;
- **l'instant du départ à la milliseconde**, qui recolle plusieurs fichiers
  d'une même personne mieux qu'une adresse — arrondi à l'heure pleine.
  La date, elle, reste : sans elle on ne compare plus un trajet d'août à un
  trajet de décembre, ce à quoi ces relevés servent précisément.

### Rien ne part tout seul
L'application **n'expédie rien**. Elle écrit un fichier, le montre, et propose
de le télécharger avec l'adresse `contact@infonovice.fr`. C'est moins lisse
qu'un envoi en un clic — `mailto:` ne sait pas porter de pièce jointe — et
c'est le prix de la vérification demandée. Une application qui poste
d'elle-même n'aurait pas à demander la permission.

### Tests
- La promesse est jugée, pas l'intention : un parcours sème une adresse
  reconnaissable, ouvre la boîte, **lit le fichier réellement proposé** et y
  cherche cette adresse. Contre-épreuve faite — en laissant fuir le titre, le
  parcours échoue avec « la commune de départ ne doit pas survivre ».
- Un test constate que les relevés ne portent aucune coordonnée, pour qu'une
  évolution qui en ajouterait une ne passe pas inaperçue ici.
## [1.29.0] — 2026-09-01 — IRVE-1 : l'état des points, daté (PR #174)

### Ajouté
- **La fiche d'une station dit l'état déclaré de ses points.** Combien sont
  signalés **hors service**, et quelle occupation a été relevée — avec, en
  toutes lettres, la date du relevé. Un point en panne peut rendre le détour
  inutile : c'est la seule ligne du cartouche qui arrête l'œil, et elle se lit
  sans la couleur (elle écrit « HORS SERVICE »).
- **Quand aucun relevé n'existe, la fiche dit de qui est le silence** : celui
  du fichier national, pas celui de la carte. Mesuré autour du
  Plessis-Trévise : 14 points sur 40 seulement en portent un.

### Ce que je n'ai PAS fait, et pourquoi
Armelin demandait aussi « un reroutage automatique quand une station est trop
chargée », la base étant interrogée « à intervalles quand on s'en approche ».
**La mesure l'interdit.** Sur 1 400 points tirés au hasard le 01/09 :

- **aucun relevé n'avait moins de 9,6 heures** ;
- 45 % dataient de plus de sept jours ;
- le catalogue le confirme — les producteurs y DÉPOSENT des fichiers, ils n'y
  publient pas un flux.

Rerouter là-dessus enverrait quelqu'un contourner une file d'attente
d'avant-hier, et interroger la base en approchant redemanderait la même valeur
de la veille à un service public. L'application fait donc **un seul appel**, à
l'ouverture de la fiche, et **date** ce qu'elle montre. Au-delà de sept jours,
l'occupation n'est plus affichée du tout : la panne, elle, reste.

### Corrigé
- **Une phrase de la fiche était fausse**, et cette mesure l'a établi : elle
  affirmait qu'« aucune source publique française ne diffuse l'occupation à
  l'échelle nationale ». Une source la diffuse bien ; elle n'est pas vivante.
  Se tromper dans ce sens-là revenait à cacher une donnée qui existe.

### Mesuré en route
- **Le piège de la jointure** : l'identifiant de STATION n'est pas un préfixe
  de celui de ses POINTS (`FRALLPGO000669` porte `FRALLEGO6000361`). Une
  recherche par préfixe rend zéro.
- **La CSP bloquait l'hôte**, et c'est un parcours qui l'a attrapé avant la
  production : `tabular-api.data.gouv.fr` a été ajouté à `connect-src`.

## [1.28.0] — 2026-09-01 — Chercher : la BAN a-t-elle répondu ? (PR #173)

### Corrigé
- **Le collège d'Armelin se trouve enfin.** Troisième signalement : « Je n'ai
  toujours pas le collège de ma fille visible ». Le correctif de la veille
  (RECHERCHE-3/4) ne s'est jamais déclenché en production, et la cause est une
  erreur de mesure de ma part : j'avais calibré le seuil de confiance sur des
  scores relevés à la main SANS le paramètre `autocomplete` que l'application,
  elle, envoie. Mesuré dans son navigateur le 01/09, « Collège Albert Camus »
  vaut **0,945** — au-dessus du seuil de 0,9 — et non 0,48. La porte restait
  donc close sur le cas même qu'elle devait ouvrir.
- **Le score ne décide plus de rien.** Deux questions le remplacent, et aucune
  ne coûte un appel : *la BAN rend-elle les mots qu'on a tapés* (« Collège
  Albert Camus » rend « avenue albert camus » — « collège » a disparu), et
  *son résultat est-il là où l'on regarde* (le lieu-dit homonyme est dans le
  Nord, à deux cents kilomètres). Il faut les deux pour se taire : le lieu-dit
  du Nord porte bien les trois mots, et c'est la vue qui le disqualifie.
- **Overpass reste protégé.** Chercher à chaque frappe aurait réglé le cas
  d'Armelin en ajoutant deux appels par recherche sur un service bénévole —
  contraire à la règle du projet. « lyon » rend « Lyon » : tous les mots y
  sont, la carte n'appelle personne de plus.
- **L'emprise remplace le centre.** La barre de recherche connaît désormais
  l'étendue de la vue et non son seul centre : une carte de France entière
  n'exprime aucune préférence et laisse la BAN décider, là où son centre
  géographique aurait tiré toutes les recherches vers le Berry.

### Tests
- `repondALaSaisie` et `dansEmprise` sont des fonctions pures, testées sur les
  libellés réellement mesurés — y compris le piège : le lieu-dit de Thumeries
  répond mot pour mot à la saisie, et seul l'écart à la vue le récuse.
- Le parcours « UN HOMONYME LOINTAIN NE DÉPLACE PAS LA RECHERCHE » portait le
  score erroné 0,48 ; il porte maintenant le 0,945 mesuré. Contre-épreuve
  faite : il échoue sans le correctif, il passe avec.

## [1.27.0] — 2026-09-01 — FOND-2 : les étiquettes se posent APRÈS le style (PR #172)

**FOND-1 NE FONCTIONNAIT PAS EN PRODUCTION, ET MES TESTS NE POUVAIENT PAS LE
DIRE.** Ils vérifiaient la présence des calques dans le style ; la production,
elle, ne les DESSINAIT pas. Mesuré dans le navigateur, sur le site en ligne :

- la source vectorielle restait **vide** (`querySourceFeatures` : 0), sans
  aucune erreur émise par MapLibre ;
- la tuile demandée à la main répondait pourtant **200 avec 41 Ko**, et
  contenait bien `toponyme_routier_numero_lin` ;
- le style servi portait la source, les glyphes et les trois calques ;
- et un simple **`setStyle(getStyle())`** — le MÊME style réappliqué — faisait
  paraître **66 numéros d'un coup** : A86, A4, A104, N104, D282, D233.

Le style était donc juste ; c'est le **moment** de la création de la source qui
ne l'était pas. Les étiquettes se posent désormais sur `style.load`, comme le
tracé, les bornes et les POI — la convention que le reste de l'application
suivait déjà, et que FOND-1 avait été seule à enfreindre. Les **glyphes**
restent dans le style : un calque de symboles ajouté plus tard exige une
police déjà déclarée.

**CE QUE JE NE PEUX PAS PROUVER ICI, ET JE PRÉFÈRE LE DIRE** : le défaut ne se
reproduit pas en local — le parcours neuf, qui mesure les numéros RÉELLEMENT
DESSINÉS au premier chargement, passe avec ET sans le correctif. C'est la
production qui tranchera ; je vérifierai après déploiement et je le dirai quel
que soit le résultat.

**J'AI REPRIS CETTE MESURE, PARCE QU'ELLE ÉTAIT SUSPECTE.** `npm run preview`
sert `dist` sans le reconstruire : une comparaison faite sans `npm run build`
juge deux fois le même code et ne prouve rien. Refaite proprement — source
ramenée à l'état antérieur, reconstruite, relancée — la conclusion tient.
Et le garde-fou n'est pas creux : privé de ses calques, il échoue bien
(« aucun numéro dessiné au premier chargement »). Il mesure donc un rendu
réel ; il ne sait simplement pas reproduire le décalage de la production.

Tests : les unitaires vérifient désormais que le style ne porte PLUS les
calques (et qu'il porte toujours les glyphes) ; 1 E2E mesure les numéros
dessinés sur les vraies tuiles IGN au premier chargement.

## [1.26.0] — 2026-09-01 — STATS-2 : l'historique des trajets, sur demande (PR #171)

**LA CONCEPTION EST CELLE D'ARMELIN, ET ELLE EST MEILLEURE QUE LA MIENNE.**
J'aurais gardé les trajets tout seul ; il a écrit : « pour l'historique des
trajets, cela ne doit pas être fait automatiquement, mais proposé à
l'enregistrement à la fin du parcours au moment du récapitulatif ». Un GPS qui
archive de lui-même devient un carnet de déplacements — exactement ce que le
contrat du projet refuse. Un bouton qu'on presse, c'est un consentement.

- **« ENREGISTRER CE PARCOURS »** paraît au bas du bilan d'arrivée, à côté de
  « Fermer ». Rien n'est gardé tant qu'on ne l'a pas pressé — un parcours le
  vérifie en lisant la mémoire AVANT le clic. Le bouton se désarme ensuite :
  un double appui ne fait pas deux entrées.
- **UNE SECTION « HISTORIQUE »** dans les réglages du planificateur — pas dans
  le menu du trajet : on la consulte SANS avoir planifié quoi que ce soit,
  c'est même à cela qu'elle sert.
- **COMPARER, EN COCHANT DEUX PARCOURS OU PLUS.** « Cela permet de regarder si
  on a fait mieux d'une semaine à l'autre ou observer la différence quand on
  voyage seul ou en famille sur un même trajet. » Ce ne sont donc pas des
  chiffres qu'on aligne, ce sont des **écarts** qu'on nomme : la meilleure
  colonne est marquée — et **dite en toutes lettres**, une pastille verte ne
  s'entendant pas dans un lecteur d'écran.
- **« MEILLEUR » NE VEUT PAS DIRE « PLUS RAPIDE » PARTOUT** : c'est vrai pour la
  durée et le temps d'arrêt, cela n'a aucun sens pour la vitesse MAXIMALE.
  Rouler plus vite n'est pas mieux, et le couronner encouragerait à le faire :
  la colonne existe, elle n'est pas décorée.
- **LE BOUTON « COMPARER » RESTE ÉTEINT SOUS DEUX PARCOURS** : promettre un
  écart entre un parcours et lui-même serait mentir.
- **CE QUI EST RELEVÉ EN ROUTE** : la vitesse et l'altitude, toutes les trente
  secondes. Chiffré : 360 points pour trois heures, ~32 Ko en JSON ; deux
  trajets par semaine pendant un an tiennent dans 3 Mo. Cinq secondes
  n'apprendraient rien de plus et pèseraient six fois plus. La météo et le
  trafic n'y sont PAS : les relever obligerait à interroger un service pendant
  qu'on conduit, ce que la frugalité du projet refuse.
- **CINQUANTE TRAJETS GARDÉS**, le plus ancien s'efface. Tout vit dans
  IndexedDB, comme les favoris : rien ne quitte l'appareil, et la page le dit.

**CE QUI RESTE À FAIRE** : le partage à INFONOVICE, qu'Armelin a précisé —
bouton dédié, floutage des adresses de départ et d'arrivée annoncé, fichier
montré avant envoi. Il arrive dans sa propre PR : l'application EXPORTERA le
fichier (un `mailto:` ne porte pas de pièce jointe, et un backend est exclu).

Tests : 16 unitaires (le rythme des relevés, la liste bornée, la frontière
système, et ce que la comparaison couronne ou non). 3 E2E : la comparaison
côte à côte, l'oubli qui corrige vraiment la mémoire, et l'enregistrement qui
ne garde RIEN sans un geste.

## [1.25.0] — 2026-09-01 — Chercher : le nom cherche vraiment (PR #170)

Deux défauts qu'Armelin signalait encore : « je n'ai toujours pas le collège
de ma fille visible ni les bornes McDonald ». **Mesurés dans SON navigateur,
sur la production** — et ils étaient réels tous les deux, pour deux raisons
différentes.

- **BORNES-9 — CHERCHER UN NOM N'EST PAS SURVOLER LA VUE.** Sa vue au zoom 13
  couvre 2,5 km sur 1,9, et il n'y a réellement AUCUNE borne McDonald dedans
  (requête au portail : total 0). L'application ne mentait pas ; elle
  répondait à une question qu'il ne posait pas. Taper un nom, c'est CHERCHER :
  le filtre élargit désormais l'emprise à **dix kilomètres** autour du centre
  — mesuré au même endroit : **55** stations McDonald à 10 km, 256 à 25. On
  s'arrête à dix : le portail plafonne à cent, et en annoncer 256 pour n'en
  montrer que cent serait retomber dans le mensonge qu'on corrige. Et **on le
  dit** dans la ligne d'état, sans quoi des punaises hors écran
  paraîtraient sans explication.
- **RECHERCHE-4 — UN HOMONYME LOINTAIN NE DÉPLACE PLUS LA RECHERCHE.** Taper
  « Collège Albert Camus » rend, côté BAN, le LIEU-DIT « Collège Albert
  Camus 59239 **Thumeries** » (Nord, score 0,48). L'annuaire était bien
  interrogé — j'ai vu l'appel partir — mais **autour de Thumeries**, à deux
  cents kilomètres de chez lui : il ne pouvait rien trouver.
  LE SCORE NE SUFFISAIT PAS À TRANCHER : « Tour Eiffel Paris » rend aussi un
  résultat faible (0,378), et là Paris est le BON endroit — parce que
  l'usager l'a écrit. On n'ancre donc la recherche sur un résultat approximatif
  que si l'on **retrouve sa commune dans la saisie** ; sinon, c'est là où l'on
  regarde qui décide.

Tests : 4 unitaires sur l'emprise élargie (dont « elle ne rétrécit jamais »
et la correction de latitude), 5 sur l'ancre (« Paris » reconnu, « Thumeries »
non, les mots de moins de trois lettres ignorés). 2 E2E : l'emprise
réellement émise, et l'homonyme lointain qui ne déplace plus rien.

## [1.24.0] — 2026-09-01 — Guidage : la carte suit la route, la flèche suit le téléphone (PR #170)

- **GUIDE-4 — ET C'EST LA TROISIÈME ÉCRITURE DE CETTE RÈGLE.** GUIDE-1 avait
  donné le cap du TRACÉ à la flèche pour qu'elle cesse de reculer à 4 km/h ;
  GUIDE-2 avait ensuite mis la boussole sur la CARTE. Les deux corrigeaient le
  mauvais objet, et Armelin l'a dit en deux phrases qui, ensemble, donnent le
  modèle : « la flèche suit le trajet mais pas la direction dans laquelle je
  regarde » et « la carte continue de tourner avec la boussole ».
  **LA CARTE MONTRE LA ROUTE, LE CURSEUR MONTRE L'USAGER.** La carte prend le
  cap GPS, sinon celui du tracé ; la flèche prend le cap GPS quand il est
  fiable, sinon la BOUSSOLE. Le bouton de la boussole redevient donc utile :
  il bascule entre le nord et le sens de la marche, au lieu de rendre deux
  fois la même chose.
- **GUIDE-5 — ON CONCLUT PLUS TÔT, SANS CRIER AU LOUP.** « Le recalcul
  automatique intervient de plus de 30 m après avoir fait mon écart. »
  Descendre le seuil de 80 m serait une faute : à quarante mètres secs, un
  récepteur qui dérive dans une rue encaissée annoncerait « vous avez quitté
  l'itinéraire » à quelqu'un qui roule droit. **DEUX SIGNAUX QUI S'ACCORDENT**
  valent mieux qu'un seuil plus bas : on conclut à quarante mètres quand
  l'écart CROÎT sur trois fixes ET que le cap DIVERGE de plus de 55° de la
  route. Le bruit d'un récepteur, lui, oscille sans direction. Le constat
  s'abrège alors à une seconde : les trois fixes ont déjà fait le travail.

DEUX PIÈGES REPAYÉS EN CHEMIN, tous deux déjà connus : `#majPosition` est
rejouée par six chemins d'interface, et l'écart rejoué à l'identique cassait
la croissance stricte — on ne note plus qu'un fixe NEUF ; et vider
l'historique à chaque fixe sur la route l'empêchait de jamais s'accumuler.

Tests : 9 unitaires sur le détecteur précoce (l'oscillation qui ne conclut
pas, le cap resté dans l'axe, l'arrêt sans cap). 2 E2E : la carte à 90° avec
la flèche à 270° — en absolu, MapLibre composant la rotation du marqueur avec
le cap de la carte — et le recalcul obtenu sans jamais atteindre 80 m.
## [1.23.0] — 2026-09-01 — FOND-1 : les numéros de route et les noms de communes (PR #169)

Deux défauts signélés ensemble, et ils avaient la même cause.

- « **Gros défaut pour une application de cartographie** : quand on zoome, il
  n'y a pas les numéros de nationale, départementale et autoroute qui
  s'affichent sur la carte. »
- « Quand je configure la carte avec un fond **Carte Satellite**, les noms de
  ville et village ne s'affichent pas. »

**LE FOND EST RASTER, ET C'EST TOUTE L'EXPLICATION.** Les tuiles Plan IGN
portent leurs étiquettes DANS L'IMAGE : la photographie aérienne n'en a donc
aucune, et les numéros de route disparaissent au-delà du zoom où la planche
raster les dessine. On ne peut pas rallumer ce qui est peint dans un JPEG.

**CE QUI EST FAIT** : une **surcouche vectorielle** posée par-dessus le
raster. Mesuré le 01/09, **sans clé** : les tuiles
`data.geopf.fr/tms/1.0.0/PLAN.IGN` répondent 200 (58 Ko à z12), le style
officiel aussi (288 Ko), et les glyphes « Source Sans Pro » également (67 Ko).

- **LES CALQUES SONT CEUX D'IGN, PAS LES MIENS** : extraits du style officiel
  PLAN.IGN et retargetés. Écrire nos propres règles aurait produit un rendu
  qui RESSEMBLE à l'IGN sans en être — mêmes seuils de zoom (autoroute et
  nationale dès le 7, départementale au 11), mêmes tailles, même hiérarchie de
  communes, gratuitement.
- **SUR LE PLAN, SEULEMENT LES NUMÉROS** : la planche dessine déjà les noms,
  et deux textes superposés décalés d'un pixel se lisent plus mal qu'un.
  **Sur le satellite, les deux.**
- **C'EST UN INSTANTANÉ, PAS UN APPEL** : le style ne se retélécharge pas à
  chaque démarrage — 288 Ko à chaque ouverture pour quarante calques serait
  payer cher une donnée qui bouge une fois l'an.

Vérifié à l'écran : 66 numéros dessinés sur le Plan (A4, A86, D130, D203…),
30 numéros et les noms de communes sur le satellite.

Tests : 6 unitaires sur le style — ce que reçoit chaque fond, l'ordre des
calques (les étiquettes passent APRÈS le cadastre, un texte sous une
surcouche opaque ne se lit pas), la déclaration des glyphes sans laquelle
MapLibre ne dessine aucun texte, et les trois seuils de zoom.
## [1.22.0] — 2026-09-01 — BORNES-8 : le rappel se range, et son bouton se lit en sombre (PR #167)

- **UNE ALERTE QUI NE PART JAMAIS CESSE D'ALERTER.** Armelin : « le rectangle
  des bornes filtrées apparaît aussi bien en mode carte qu'en mode navigation
  et ne part jamais. En mode navigation, le cartouche se fait même écraser par
  le panneau de direction. Il faudrait fusionner ce filtre à l'intérieur du
  panneau de filtre des POI. » C'est fait : le rappel et son bouton « Tout
  afficher » vivent désormais **dans** le panneau « Autour de moi », sous la
  puce « Bornes de recharge » qu'ils concernent.
- **CE QUI RESTE VISIBLE DEPUIS LA CARTE** : un **point ambre** de huit pixels
  sur l'entonnoir. BORNES-5 avait posé le rectangle à côté de la carte pour
  qu'il ne puisse plus être manqué — le remède était pire que le mal. Un
  point suffit : assez pour qu'on ouvre, trop peu pour qu'on subisse.
- **LE BOUTON « TOUT AFFICHER » SE LIT EN THÈME SOMBRE.** « Sur mon mobile, le
  texte est affiché en noir sur fond noir. » `color: inherit` sur un
  `<button>` ne suffit pas : sans `color-scheme`, Chrome peint les contrôles
  avec SA palette claire pendant que le volet reste sombre. Les deux couleurs
  sont nommées, thème par thème — **6,09:1** en clair, **12,23:1** en sombre
  (mesurés), là où noir sur noir vaut 1.

Tests : le parcours du signal mesure désormais le POINT avant dépliage ; un
parcours neuf mesure le **contraste calculé** du bouton en thème sombre — pas
la présence d'une règle, mais la couleur qu'on voit.
## [1.21.0] — 2026-09-01 — ITI-1 : « Démarrer le suivi » reste sous les yeux (PR #168)

- **LE PIED DU VOLET COLLE.** Armelin : « si je scrolle tout en bas de la
  fenêtre itinéraire jusqu'à afficher la feuille de route, je suis obligé de
  scroller à nouveau vers le haut pour retrouver le bouton "Démarrer le
  suivi", ce qui n'est pas pratique. » Le volet porte des PAGES entières
  depuis le 27/08 ; le bouton s'en allait avec le reste.
- **LE RÉSUMÉ VOYAGE AVEC LUI** — kilomètres et heure d'arrivée : c'est ce
  qu'on relit AVANT de partir, et un bouton qui engage sans dire à quoi ne
  vaut pas mieux.
- `sticky` ET NON `fixed` : le pied appartient au volet et s'arrête à son
  bord, il ne flotte pas sur la carte. Il ne colle QUE s'il porte quelque
  chose, faute de quoi une bande vide barrerait le bas du volet tant qu'aucun
  trajet n'est calculé.

**LE PREMIER PARCOURS ÉTAIT CREUX, ET LA MESURE L'A DIT.** Il ne regardait
que le bord BAS : sans collage, le bouton part par le HAUT quand on défile
(mesuré : −416 px), et l'assertion passait sans rien prouver. Il mesure
désormais les DEUX bords, vérifie d'abord que le volet déborde vraiment
(867 px de contenu pour 485 de cadre), et une contre-épreuve confirme qu'il
ÉCHOUE quand on retire la règle.
## [1.19.0] — 2026-09-01 — BORNES-7 : la recherche de réseaux dit enfin la vérité (PR #166)

**Armelin l'a signalé QUATRE FOIS** : « si je tape McDonald la recherche
n'affiche aucun résultat […] ça fait plusieurs fois que je fais la remarque et
ça n'est jamais corrigé. Par contre Claude Code m'affirme avoir corrigé le
filtre. » **Il avait raison.** Voici ce que la mesure du 01/09 a montré, et
ce qui est corrigé.

- **LA CARTE, ELLE, TROUVAIT.** Le texte saisi part au portail comme filtre de
  NOM sur trois champs, et le service répond : **4 177** stations
  « McDonald » en France (« IZIVIA FAST - McDonald's - Thoiry »…),
  **8 429** « Carrefour », **561** « Burger King » ; autour de chez lui,
  **91** et **113**. Ce filtre-là n'était pas cassé.
- **MAIS LA LISTE RÉPONDAIT « AUCUN RÉSEAU NE CORRESPOND »**, et c'est ce
  qu'il lisait. Elle ne groupe que les **EXPLOITANTS** : « McDonald's »,
  « Carrefour » et « Burger King » sont des **ENSEIGNES**, exploitées par
  Izivia, Driveco ou Allego. Un message qui dit « aucun » quand le filtre
  agit fait passer un fonctionnement pour une panne.
- **POURQUOI ON NE « CORRIGE » PAS LA LISTE**, et c'est une mesure aussi :
  il n'existe pas d'enseigne « McDonald's » à cocher. Le producteur écrit le
  SITE — « McDonald's - Thoiry », « Electra Pleurtuit - McDonald's »,
  « DRIVECO - McDonald's - Bagnols-sur-Cèze » : **443 écritures distinctes**.
  Une liste bâtie là-dessus serait un annuaire de sites, pas de réseaux —
  exactement le travers que la conception d'origine avait mesuré et écarté
  (1 799 groupes d'enseignes dont 1 314 d'UNE station). J'ai commencé par
  l'écrire, un test l'a arrêté, et la donnée lui a donné raison.
- **CE QUI CHANGE** : le message dit désormais « « McDonald » n'est pas un
  exploitant, mais la carte est filtrée sur ce nom : station, enseigne ou
  exploitant ». Et surtout, il dit **CE QUI RESTREINT EN PLUS** : son écran
  portait « 5 réseaux cochés · 150 kW et plus · prises CCS Combo », le nom
  s'AJOUTE à tout cela, et l'intersection était vide. « Ce nom s'ajoute à 5
  réseaux cochés, 150 kW et plus : une station doit satisfaire TOUT à la
  fois. Videz les autres filtres si la carte reste vide. »
- **STOREDOT N'EXISTE PAS DANS LE JEU IRVE** : zéro ligne, mesuré. Aucun
  réglage ne le fera apparaître — il faut le dire plutôt que le chercher.

Tests : 2 E2E — le message qui ne dit plus « aucun réseau », et celui qui
nomme les filtres cumulés.

## [1.17.0] — 2026-09-01 — BORNES-6 : un seul filtre pour la carte ET le trajet (PR #164)

- **ARMELIN A TRANCHÉ**, après la question posée par BORNES-5 : « le filtre
  réseau de charge + puissance de charge doit être valide aussi bien en mode
  carte qu'en mode itinéraire ». En mode carte, toutes les bornes de France,
  que le filtre restreint ; en mode itinéraire, toutes les bornes du corridor,
  que le MÊME filtre restreint.
- **DEUX RÈGLES FINISSENT TOUJOURS PAR DIVERGER.** La couche du trajet avait
  la sienne, plus courte : elle ignorait les réseaux. C'est ce qui faisait
  apparaître des bornes sur un itinéraire quand la carte n'en montrait
  aucune — le symptôme qu'Armelin a signalé deux jours de suite. Le prédicat
  sort désormais de `filtrerStations` et sert LES DEUX côtés : il n'y a plus
  qu'une règle, et un test vérifie qu'elle dit la même chose que la liste.
- Le filtre par NOM suit le même chemin : chercher « McDonald » vaut
  désormais sur le trajet comme sur la carte.

Tests : 5 unitaires sur le prédicat — dont celui qui vérifie qu'il rend
exactement ce que rend `filtrerStations`, faute de quoi on aurait recréé les
deux règles qu'on vient de fondre.

## [1.16.0] — 2026-09-01 — ECOLES-1 : l'annuaire de l'Éducation nationale (PR #163)

Première brique du chantier ouvert par Armelin le 01/09 : « la consolidation
des bases publiques sont issues des sites mis à disposition du gouvernement
français, donc 100 % gratuite et française ».

- **LE COLLÈGE DE SA FILLE SE TROUVE ENFIN.** « Le collège de ma fille ne
  donne rien en tapant "Collège Albert Camus Plessis-Trévise" ». MESURÉ le
  jour même : **OpenStreetMap ne le connaît pas** — soixante écoles autour de
  chez lui, aucune de ce nom. L'annuaire de l'Éducation nationale, lui, le
  porte : « Collège Albert Camus, Avenue Albert Camus, Le Plessis-Trévise ».
  Source : data.education.gouv.fr, Licence Ouverte, **sans clé**.
- **IL ACCEPTE UN NOM PARTIEL**, là où Overpass n'indexe que l'égalité et
  exige le nom entier : « Albert Camus » y trouve « Collège Albert Camus ».
  Les deux sources se COMPLÈTENT donc au lieu de se doubler, et partent
  ENSEMBLE — un seul temps d'attente.
- **L'ÉCHEC D'UNE SOURCE N'EMPORTE PAS L'AUTRE** (`allSettled`, pas `all`) :
  Overpass tombe régulièrement, et une école trouvée vaut mieux qu'une page
  vide. Si les DEUX échouent, on le dit — se taire ferait passer une panne
  pour une absence.
- **LA SOURCE SE DIT** dans la liste : « Collège · Le Plessis-Trévise ».
  Savoir d'où vient une réponse, c'est pouvoir la contester.
- **UNE FICHE SANS POSITION EST ÉCARTÉE**, pas posée à l'équateur — le défaut
  a déjà été payé une fois sur les bornes (`Number(null)` vaut zéro).
- **L'APPEL EST BORNÉ** : vingt-cinq kilomètres autour du point le plus
  probable, trié par distance (sans le tri, l'annuaire rend son propre ordre
  et le collège du bout du département passait devant celui d'à côté), huit
  résultats au plus.

Tests : 9 unitaires (le nom partiel, le rayon, le tri, le guillemet doublé de
l'ODSQL, la fiche sans position écartée). 2 E2E : le cas exact d'Armelin de
bout en bout, et l'échec d'Overpass qui n'emporte pas l'annuaire.

## [1.15.0] — 2026-09-01 — RECHERCHE-3 : la recherche par nom trouve enfin (PR #162)

- **CE QUE J'AVAIS LIVRÉ LA VEILLE NE POUVAIT PAS MARCHER**, et deux mesures
  sur les services réels le disent :
  1. **LA PORTE NE S'OUVRAIT JAMAIS.** RECHERCHE-2 ne cherchait un nom que si
     la BAN n'avait RIEN rendu. Or la BAN rend presque toujours quelque
     chose : « Tour Eiffel Paris » y rend « Avenue Gustave Eiffel » (score
     0,378), « Collège Albert Camus Plessis-Trévise » rend « avenue albert
     camus » (0,636). Armelin l'a vu le lendemain : « je ne parviens pas à
     trouver une adresse ».
  2. **ELLE AURAIT EXPIRÉ DE TOUTE FAÇON.** Une expression régulière sur
     `name` sans clé indexée force un balayage : « Tour Eiffel » dans 5 km
     rend une réponse VIDE avec `remark: "Query timed out after 57 seconds"`.
     Bornée par clés (amenity, shop, tourism, leisure, office), elle expire
     encore à 10 km (36 à 71 s). Un préfixe ancré expire aussi, à 41 s.
- **CE QUI MARCHE, MESURÉ** : l'égalité exacte est INDEXÉE.
  `["name"="Castorama"](around:25000,…)` rend douze résultats en 5 s ;
  « Tour Eiffel » en rend quinze en 1 s. Une union de trois graphies
  (saisie, Capitales, MAJUSCULES) rend les mêmes douze en 3 s — elle absorbe
  la casse sans quitter l'index, puisque `["name"="x",i]` n'est pas une
  syntaxe qu'Overpass accepte.
- **LA RECHERCHE PART DÈS QUE LA SAISIE EST UN NOM** (pas de numéro en tête)
  et cherche **autour du meilleur résultat de la BAN** — c'est lui qui porte
  la commune qu'on vient d'écrire — sinon autour du centre de la carte. Les
  lieux nommés passent DEVANT, les adresses restent dessous.
- **UNE ADRESSE NUMÉROTÉE NE DÉRANGE PAS OVERPASS** : « 25 avenue du
  prophète », c'est la BAN qui répond, et le service bénévole n'a rien à
  faire là.
- **UNE EXPIRATION NE DIT PAS « CE LIEU N'EXISTE PAS »** : une réponse vide
  accompagnée d'un `remark` est lue comme telle et se dit « le service n'a
  pas eu le temps de répondre ». Le même piège que les feux et les péages,
  payé deux fois, écrit deux fois.
- **LE PRIX EST DIT À L'USAGER** : on cherche le nom TEL QU'IL EST ÉCRIT.
  « Castorama » trouve, « Casto » ne trouve pas — et la barre l'écrit :
  « le nom doit être écrit en entier ». Mieux vaut une règle claire qu'une
  promesse qui expire.

**LE COLLÈGE DE SA FILLE RESTE INTROUVABLE ICI, ET C'EST MESURÉ** :
OpenStreetMap ne le connaît pas (60 écoles autour de chez lui, aucune
« Albert Camus »). Il vit dans l'annuaire de l'ÉDUCATION NATIONALE, où je
l'ai trouvé — « Collège Albert Camus, Avenue Albert Camus, Le
Plessis-Trévise ». C'est le chantier suivant : consolider les bases
publiques françaises, qu'Armelin vient d'autoriser explicitement.

Tests : 16 unitaires (les graphies, l'échappement, ce que porte l'URL, et la
lecture d'une expiration). 4 E2E : le nom qui passe devant une BAN
approximative, l'adresse numérotée qui ne coûte rien, l'expiration qui ne
nie rien, et le nom incomplet qui s'explique.
## [1.14.0] — 2026-09-01 — BORNES-5 : le filtre qui retranche se voit SUR la carte (PR #161)

- **LE MÊME DÉFAUT, REVU LE LENDEMAIN.** Armelin : « j'ai activé le filtre
  pour afficher les bornes de recharge et je n'ai toujours que les bornes
  ZUNDER à l'écran ». BORNES-4 avait pourtant posé l'avertissement — mais
  dans le volet « Recharge et services » et sur la puce du panneau de
  filtres : **deux surfaces REPLIÉES**. Il ne l'a jamais croisé. Un message
  qu'il faut déplier pour lire ne prévient personne.
- **LE RAPPEL VIT DÉSORMAIS SUR LA CARTE**, sous l'entonnoir, tant qu'un
  filtre retranche : « Bornes filtrées : réseau ZUNDER · 150 kW et plus »,
  avec un bouton **« Tout afficher »** qui retire tout sur place — et
  corrige la mémoire, sans quoi le réglage ressusciterait à la visite
  suivante. Désigner la porte sans donner la clé n'aurait pas suffi.
- **POURQUOI LES BORNES APPARAISSAIENT SUR UN ITINÉRAIRE ET PAS SUR LA
  CARTE** : la couche du trajet lit `filtresAffichage()`, qui ne porte que la
  puissance et les prises — pas les réseaux. Le filtre ZUNDER ne s'appliquait
  donc qu'à la carte. C'est mesuré, pas supposé ; l'incohérence est notée à
  la ROADMAP plutôt que corrigée ici : aligner les deux retirerait AUSSI les
  bornes du trajet, ce qui aggraverait le symptôme le temps d'une visite.

Vérifié sur la production avec un profil vierge : au zoom 15 près du
Plessis-Trévise, la couche charge bien 22 stations et les dessine — le
défaut n'était pas dans l'affichage, il était dans un réglage invisible.

Tests : 2 E2E — le rappel mesuré AVANT d'ouvrir quoi que ce soit, et le
retrait fait depuis la carte avec la mémoire relue après coup.
## [1.13.1] — 2026-09-01 — GUIDE-2 : la boussole tourne de nouveau (PR #160)

- **RÉGRESSION CORRIGÉE, ET ELLE ÉTAIT DE MOI.** Armelin : « quand je lance un
  itinéraire, la boussole ne tourne plus. Du coup le téléphone ne sait pas
  dans quel sens je suis. » GUIDE-1 (v1.8.0) avait glissé le cap du TRACÉ
  devant la boussole dans l'orientation de la carte : sur la route, la vue se
  verrouillait au cap de la route et ne suivait plus le téléphone.
- **LA BOUSSOLE MESURE LE TÉLÉPHONE, LE TRACÉ MESURE LA ROUTE.** À l'arrêt,
  c'est le téléphone qu'on tourne dans les mains : c'est donc lui qui oriente
  la carte. L'ordre redevient : cap GPS fiable, puis boussole, puis — en
  DERNIER recours, pour un appareil sans boussole — le cap du tracé. Le
  CURSEUR, lui, garde le cap du tracé : c'est ce que GUIDE-1 corrigeait
  vraiment, et la flèche ne recule toujours pas.
- **POURQUOI AUCUN PARCOURS NE L'AVAIT VU** : celui qui défend le relais de la
  boussole pousse son fixe à 166 m du tracé — HORS ROUTE, donc sans aimant.
  Le défaut ne vivait que SUR la route. Un nouveau parcours y roule.

Tests : 1 E2E qui rejoue le cas exact — sur le tracé, à l'arrêt, une mesure
boussole à 270° doit tourner la carte à 270° et non la laisser au cap 90° de
la route.

## [1.13.0] — 2026-09-01 — STATS-1 : le bilan du trajet, à l'arrivée (PR #159)

- **UNE FENÊTRE DE STATISTIQUES À L'ARRIVÉE**, comme demandé : durée du
  trajet, vitesse maximale, vitesse moyenne, nombre d'arrêts et temps passé
  à l'arrêt. Elle ne coûte **aucune requête** : tout sort des fixes que le
  suivi recevait déjà, et **rien ne quitte le navigateur**.
- **LA MOYENNE EST PONDÉRÉE PAR LE TEMPS**, et c'est la seule honnête : dix
  fixes à l'arrêt et un seul à 130 ne font pas une moyenne de 65.
- **UN FEU ROUGE N'EST PAS UNE PAUSE.** Un arrêt ne se compte qu'au-delà
  d'UNE MINUTE d'immobilité, et une seule fois. Le seuil de vitesse (0,5 m/s)
  est celui du bruit d'un récepteur à l'arrêt — un GPS immobile ne rend
  jamais exactement zéro.
- **UN TUNNEL NE ROULE PAS À LA DERNIÈRE VITESSE CONNUE.** Au-delà de deux
  minutes sans fixe — tunnel, veille de l'écran, perte du signal —
  l'intervalle ne pèse PAS dans la moyenne : compter dix minutes de tunnel à
  110 km/h gonflerait un trajet qu'on n'a pas mesuré. Le temps total, lui,
  reste vrai : il se lit aux horloges.
- **CE QU'ON NE MESURE PAS, ON SE TAIT** : la vitesse moyenne manque quand le
  récepteur n'a jamais donné de vitesse — écrire zéro serait un chiffre faux
  là où l'absence est vraie.

**CE QUI N'EST PAS FAIT, ET POURQUOI.** Le **temps de charge** demandé ne
figure pas au bilan : il ne se mesure pas aux fixes, il vient du plan de
recharge — et le déduire d'un arrêt prendrait une pause déjeuner pour une
borne. L'**historique** et le **partage/rejeu d'un trajet avec un ami** sont
un chantier à part : ils demandent de garder des traces de déplacement, donc
une décision sur ce qu'on garde, combien de temps, et ce qu'un lien partagé
révèle d'un parcours. Cette PR ne la prend pas à la place d'Armelin.

Tests : 12 unitaires sur l'accumulateur — la moyenne pondérée, le feu rouge
qui ne compte pas, deux arrêts séparés par de la route, le tunnel qui
n'étend pas la dernière vitesse, le fixe qui recule. 2 E2E : le bilan qui
paraît à l'arrivée avec la pointe à 108 km/h, et qui ne survit pas au trajet
suivant.
## [1.12.0] — 2026-09-01 — RECHERCHE-2 : chercher un lieu par son NOM (PR #158)

- **UN NOM QUE LA BAN IGNORE SE TROUVE MAINTENANT.** Armelin veut chercher
  « un POI, une entreprise, une école » par son nom. La Base Adresse
  Nationale ne connaît que des ADRESSES : « Lycée Champlain » n'y rend
  rien, et la barre restait MUETTE. OpenStreetMap porte les noms, et nous
  l'interrogeons déjà pour les familles de lieux — il devient le DERNIER
  RECOURS de la barre.
- **DERNIER RECOURS VEUT DIRE DERNIER.** L'appel ne part que si la BAN n'a
  RIEN rendu, jamais avant trois caractères, et toujours derrière le
  débounce de 300 ms. Une adresse trouvée ne dérange pas Overpass — un
  parcours le mesure au silence sur le réseau.
- **ET SOUS LE ZOOM 13, ON REFUSE EN LE DISANT** : « Aucune adresse. Pour
  chercher un lieu par son nom, rapprochez-vous de la zone sur la carte. »
  Une expression régulière sur le nom à l'échelle d'une région ferait payer
  à un service BÉNÉVOLE le prix d'une base d'entreprises qu'il n'est pas.
  Le message est une NOTE, pas une alerte rouge : c'est une règle de
  frugalité, pas une panne.
- **CE QUI PART EST ÉCHAPPÉ, DEUX FOIS.** Le nom saisi va dans une chaîne
  Overpass ET dans une expression régulière : un guillemet fermerait la
  chaîne, « Carrefour (Paris) » casserait la regex. La contre-oblique est
  traitée EN PREMIER, sinon on échapperait les échappements qu'on vient de
  poser.

**CE QUI N'EST PAS FAIT, ET POURQUOI.** Armelin demandait aussi de
consolider les bases publiques — BNCO/Sirene, ministère de la Culture,
Éducation nationale, DATAtourisme — et les logos par Wikidata. C'est un
chantier à part entière : quatre formats, quatre quotas, quatre politiques
de mise à jour. Et les logos Wikidata/Wikimedia sortiraient des sources
françaises : la règle 3 du projet demande pour cela une décision EXPLICITE
d'Armelin et une mention publique sur « À propos ». Cette PR ne la prend
pas à sa place.

Tests : 9 unitaires sur l'échappement (guillemets, métacaractères, l'ordre de
la contre-oblique) et sur ce que l'URL porte — sous-chaîne, casse ignorée,
emprise à la façon Overpass, plafond et délai. 3 E2E qui lisent les appels
RÉELLEMENT émis : le nom trouvé, le refus SANS appel sous le zoom 13, et
l'adresse trouvée qui ne dérange pas Overpass.

## [1.11.0] — 2026-09-01 — ADRESSE-2 : les adresses BIS, TER, QUATER (PR #157)

- **LA GRAPHIE DE LA BASE.** Armelin : « j'habite au 23 BIS Avenue du
  prophète et je suis obligé de taper 25 pour trouver mon adresse. »
  MESURÉ sur la BAN le 31/08 : la base écrit ses numéros COLLÉS. Demander
  « 12 bis avenue du prophète » rend le bon point à 0,818 de score ;
  « 12bis » le rend à 0,965. Sous autocomplétion et cinq résultats, ces
  quinze points suffisent à faire sortir la bonne adresse de la liste. La
  saisie est donc normalisée avant d'être envoyée — et seulement si le
  suffixe est RECONNU.
- **LE 23 BIS D'ARMELIN N'EXISTE PAS DANS LA BASE, ET C'EST DIT.** Relevé sur
  sa voie (lookup 94059_0650) : la BAN connaît 12bis, 14bis, 20bis et
  33bis — pas de 23bis. Aucune tournure de requête ne le trouvera. On
  replie donc sur le numéro de base en l'AVOUANT, ambre sous le libellé :
  « Le 23 bis n'est pas dans la Base Adresse Nationale — voici le 23 ».
  Un repli MUET poserait l'usager au 23 en lui laissant croire qu'il est au
  23 bis : un mensonge pire que le silence d'aujourd'hui.
- **LE DICTIONNAIRE DES SUFFIXES EST FERMÉ** (bis, ter, quater, quinquies) :
  les lettres seules (« 2 B ») en sont exclues — elles désignent aussi bien
  un bâtiment qu'un suffixe de voirie, et un repli déclenché à tort
  déplacerait silencieusement une adresse juste.
- **DEUX APPELS AU PLUS**, et le second ne part que sur un suffixe reconnu
  dont aucun résultat ne porte le numéro. Frapper « 23 b » ou « 23 bi » ne
  déclenche rien. Les quotas publics sont un bien commun.

Tests : 8 unitaires sur la décomposition et la normalisation — dont ce que
le dictionnaire REFUSE. 3 E2E qui lisent les requêtes RÉELLEMENT émises :
le repli avoué du 23 bis, le 12 bis qui existe et ne déclenche AUCUN second
appel, et l'adresse sans suffixe partie telle quelle.
## [1.10.0] — 2026-09-01 — POI-6 : les écoles et les stades trouvent leur place (PR #156)

- **LA FAMILLE « ÉCOLES ET UNIVERSITÉS »** dans le filtre POI — « les
  écoles et les stades ne sont pas affichés en tant que POI ». Quatre
  étiquettes OSM bien renseignées (school, kindergarten, college,
  university) : on cherche « une école », pas un cycle. Leur pastille porte
  une toque de diplômé, dans la grammaire des dessins existants.
- **LES STADES REJOIGNENT LE SPORT** (`leisure=stadium`), qui devient
  « Sport et stades ». PAS les terrains (`pitch`) : chaque city-stade de
  quartier en porte un, et six cents points tomberaient sur une seule ville
  — le plafond de la carte avalerait tout le reste.
- Quinze familles tiennent encore sur un téléphone — mesuré par les
  parcours existants, dont les comptes passent de quatorze à quinze.

Tests : 2 unitaires (le rangement école/stade, la toque de la maternelle à
l'université) ; les parcours des familles passent à QUINZE et vérifient la
puce Écoles.
## [1.9.0] — 2026-09-01 — BORNES-4 : le mystère ZUNDER élucidé, et la puce des bornes (PR #155)

- **LE MYSTÈRE « ZUNDER » ÉLUCIDÉ.** Armelin : « aucune borne n'est visible
  [...] à l'exception du réseau ZUNDER. Peux-tu comprendre pourquoi ? »
  Compris, et mesuré dans le code : ce n'était ni une panne ni le portail —
  un réseau coché lors d'une visite PRÉCÉDENTE, rétabli en silence par la
  mémoire des filtres. Un filtre restauré que rien n'annonce ne se distingue
  pas d'une carte incomplète. La parade n'est pas d'oublier le réglage
  (le rétablir reste juste), c'est de le DIRE partout où il agit :
  un badge « filtres actifs » sur la puce des bornes, la phrase d'état du
  volet (« Filtres bornes : réseau ZUNDER »), et un bouton « Tout
  afficher — retirer : … » qui nomme ce qu'il retire, l'enlève d'un geste
  ET le retire de la mémoire — sans quoi il ressusciterait à la
  prochaine visite, exactement le mécanisme du mystère.
- **LA PUCE « BORNES DE RECHARGE » DANS LE FILTRE POI**, comme suggéré :
  une pastille éclair dans le panneau « Autour de moi », à côté des
  restaurants et des pharmacies. Elle n'invente PAS une seconde source :
  elle actionne LA couche IRVE du volet « Recharge et services » — cocher
  ici coche là-bas, et inversement, le volet restant seul maître de la
  couche.

Tests : 6 unitaires sur le résumé des filtres — dont son SILENCE quand rien
ne restreint, et la clé de prise inconnue montrée plutôt que tue. 2 E2E : la
puce qui actionne LA couche du volet dans les deux sens, et le mystère
ZUNDER rejoué de bout en bout — mémoire semée, badge dit, retrait en un
geste, mémoire corrigée mesurée APRÈS la transaction IndexedDB commise.

## [1.8.0] — 2026-09-01 — GUIDE-1 : le curseur colle à la route et regarde devant (PR #154)

- **LE CURSEUR EST AIMANTÉ AU TRACÉ.** Armelin, au volant : « parfois le
  véhicule est situé à une dizaine de mètres à gauche ou à droite de la route
  alors que je suis bien sur cette ligne ». Le récepteur a une dizaine de
  mètres d'incertitude — c'est physique, pas un réglage oublié. Tant que
  l'écart reste sous 30 m (l'incertitude plus une chaussée), le curseur se
  dessine SUR le tracé, au point projeté ; au-delà, il montre la mesure
  vraie — un curseur collé de force mentirait à qui est vraiment ailleurs.
  La mesure BRUTE continue de nourrir la logique : avancement, hors-route et
  recalcul n'en perdent rien.
- **LA FLÈCHE NE RECULE PLUS.** « La flèche représentant ma voiture est à
  l'envers du sens de la circulation. » Le heading GPS est du bruit à basse
  vitesse — à 4 km/h il tournoie, jusqu'à pointer à contresens. Aimanté, le
  curseur prend le cap du TRACÉ quand le heading n'est pas fiable (sous
  2 m/s ou absent) ; en roulant, le heading GPS fiable garde la priorité —
  l'écraser ferait tourner la carte au cap de la route pendant qu'on en
  dévie volontairement, et deux parcours du lissage l'ont rappelé.
- **LES « CHANGEMENTS DE VOIE IMPOSSIBLES » EN PROFITENT** : une rue
  parallèle à dix mètres ne capture plus le curseur — seul l'écart franc du
  seuil hors-route existant fait quitter le tracé, et le recalcul ne part
  que là.
- **GALILEO, DIT HONNÊTEMENT** : le Web n'expose AUCUN choix de
  constellation au navigateur — « préférer Galileo » y est impossible.
  C'est un chantier de l'application Android (phase 2), consigné dans le
  code, pas un réglage qu'on aurait oublié.

Tests : 6 unitaires sur le point projeté et le cap du tracé (interpolation,
bout de tracé, tracé trop court), et le seuil borné sous le hors-route.
2 E2E : le fixe à 12 m de la ligne avec un heading aberrant dessiné SUR le
tracé tourné à l'est, et à 80 m l'aimant qui LÂCHE. 1035 unitaires, 309 E2E.

## [1.7.0] — 2026-09-01 — FICHE-3 : la fiche tient à l'écran, dit si c'est ouvert, et se partage (PR #153)

- **LA FICHE NE SORT PLUS DE L'ÉCRAN.** Armelin, sur mobile : « si le POI est
  situé à droite de l'écran, il arrive que la fenêtre s'affiche hors champ et
  le bouton fermer est alors inaccessible ». Mesuré : la bulle s'ancre BIEN à
  l'ouverture — c'est le déplacement de la carte qui l'emmenait ensuite hors
  écran, puisqu'elle suit son point. Le clic recadre désormais le lieu sous le
  centre, et un parcours mesure que la fiche ET sa croix tiennent dans un
  écran de 375 px pour un point collé au bord.
- **OUVERT OU FERMÉ — QUAND ON SAIT.** « Afficher si l'établissement est
  ouvert ou fermé et dans combien de temps il ferme. » La position d'hier
  tient, mais elle admettait une voie du milieu : un ÉVALUATEUR PARTIEL
  HONNÊTE, qui ne rend un verdict que sur les expressions qu'il sait évaluer
  EXACTEMENT — jours et plages simples, 24/7. « Ouvert — ferme à 19 h 00 »,
  « Ferme bientôt (45 min) » sous l'heure pile — le seuil qu'il nomme —,
  « Fermé — ouvre à 14 h 00 ». Le moindre morceau inconnu (jours fériés,
  semaines paires, dates) et le verdict se TAIT : un « ouvert » faux fait
  faire un détour pour rien.
- **« PARTAGE FACILE ».** Un bouton dans la fiche : le lien porte les
  coordonnées et le nom dans le FRAGMENT #, jamais envoyé au serveur, et
  celui qui le reçoit voit la carte s'ouvrir sur le lieu, fiche dépliée.
  DES COORDONNÉES WGS84, PAS UN CODE MAISON : elles s'ouvrent partout, un
  code propriétaire ne s'ouvrirait que chez nous — le Plus Code de Google est
  précisément le travers qu'on évite.
- **LES CUISINES EN FRANÇAIS** : soixante valeurs OSM traduites
  (italian → italienne…) ; l'inconnue ressort telle quelle, une cuisine rare
  mal traduite serait pire qu'un mot anglais.

Tests : 15 unitaires sur l'évaluateur — dont CINQ qui vérifient qu'il se TAIT
sur ce qu'il ne sait pas — et 3 sur la grammaire des jours. 2 E2E : la fiche
mesurée dans l'écran à 375 px, et le lien de partage qui fait l'aller-retour
complet. 1038 unitaires, 308 E2E.
## [1.6.1] — 2026-09-01 — FEUX-3 : les feux quittent la carte (PR #152)

- **RETRAIT SUR RETOUR DE TERRAIN.** Armelin : « ils ne s'affichent pas
  forcément tous et certains s'affichent en plein milieu d'autoroute, ce qui
  est bizarre. Mieux vaut ne plus afficher les feux rouges à l'écran, surtout
  qu'ils sont représentés sous forme d'un point rouge non cliquable. » Il a
  raison deux fois : l'étiquette OSM `highway=traffic_signals` mêle aux
  carrefours des feux de péage et de chantier — d'où les points en pleine
  autoroute — et un point rouge muet n'explique rien.
- **LE COMPTAGE PAR VARIANTE RESTE** (FEUX-1) : compter est fiable — un feu de
  péage compté en trop ne change pas un classement de dizaines — là où SITUER
  chaque point ne l'était pas. Retirer l'affichage n'enlève aucune décision à
  l'usager.
- Un parcours garde désormais la porte FERMÉE : ni case, ni couche, et
  toujours aucun appel Overpass non demandé.

Tests : le parcours FEUX-2 devient son contraire. 1023 unitaires, 304 E2E.

## [1.6.0] — 2026-08-31 — ARRIVEE-2 : l'arrivée attend d'être vraie (PR #151)

- **LE CONSTAT NE MENT PLUS DE QUARANTE MÈTRES.** Armelin : « ne pas indiquer
  l'arrivée trop tôt, car hier ça m'indiquait que j'étais arrivé 40 m
  avant. » Le palier vocal « maintenant » se déclenche à cinquante mètres —
  juste pour un virage, mensonger pour un constat. Les paliers disent
  désormais « vous arrivez à destination » (un futur proche, qui prépare) ;
  le « vous êtes arrivé » attend VINGT mètres — l'incertitude du récepteur
  plus une longueur de voiture.
- **LE CÔTÉ DE LA CHAUSSÉE, MOT POUR MOT** : « Vous êtes arrivé à
  destination. Votre destination se situe sur la gauche (ou la droite) de la
  chaussée. » Le tracé s'arrête SUR la route, l'adresse est à côté : l'angle
  entre la direction d'arrivée et la direction vers l'adresse dit le côté.
  QUAND L'ANGLE NE TRANCHE PAS, ON NE DIT PAS DE CÔTÉ — un côté deviné
  enverrait traverser pour rien une fois sur deux. Le cartouche l'écrit
  aussi : tout le monde ne roule pas avec le son.
- **L'ANIMATION D'ARRIVÉE** : un anneau vert qui pulse sur la destination —
  sobre, une célébration et pas une alarme, immobile pour qui préfère
  l'immobile (prefers-reduced-motion).

Tests : 9 unitaires (le côté gauche/droite/devant, l'adresse confondue avec
le tracé, les points collés qui ne brouillent pas le cap, le seuil borné),
1 E2E qui MESURE ce qui est dit — rien à 45 m, le constat et son côté à
15 m — et voit l'animation. 1016 unitaires, 302 E2E.

## [1.5.0] — 2026-08-31 — PARK-1 : se garer près de l'arrivée, et finir à pied (PR #150)

- **LE PANNEAU P À L'APPROCHE.** Armelin : « un petit panneau rond P lorsqu'on
  arrive presque à destination, afin de proposer une liste de parkings publics
  à proximité ». Il paraît sous 1 200 m de l'arrivée (hystérésis contre le
  clignotement) et NE DEMANDE RIEN tant qu'on ne le presse pas — Overpass est
  un commun bénévole, un parcours compte les requêtes pour le garantir.
- **LA LISTE VA DU PLUS PRÈS AU PLUS LOIN DE LA DESTINATION** — sa demande le
  justifie lui-même : « la fin du trajet entre le parking et la destination se
  fera logiquement à pied ». Les parkings viennent d'OpenStreetMap, autour de
  la destination DEMANDÉE (l'adresse), pas de la fin du tracé (la route). Les
  privés et réservés sont écartés : un parking privé n'est pas une suggestion,
  c'est une contravention. Les grands P bleus se posent sur la carte.
- **« PLACES », JAMAIS « PLACES LIBRES ».** La capacité est cartographiée — on
  l'affiche quand elle l'est. La disponibilité en temps réel n'a AUCUNE source
  nationale gratuite et sans clé : chaque exploitant expose la sienne, ville
  par ville, quand il en expose une. En brancher une poignée ferait un service
  qui marche à Paris et ment partout ailleurs — et toute dérogation demande
  une décision d'Armelin. Le panneau DIT cette limite.
- **« SE GARER » REPLANIFIE** depuis la position courante vers le parking, par
  le chemin ordinaire du calcul — et garde la destination D'ORIGINE.
- **« FINIR À PIED » (point 9)** : à l'arrivée au parking, un bouton vert
  propose — il ne bascule rien tout seul — de continuer en piéton vers la
  destination d'origine, nommée sur le bouton.

Tests : 7 unitaires (le tri par distance, la capacité qui n'est un nombre ou
rien, payant/gratuit/inconnu, le privé écarté, le plafond), 3 E2E — le P qui
paraît sans rien demander, la liste triée et le recalcul mesuré sur l'URL, et
la bascule piéton vers la destination d'origine. 1007 unitaires, 301 E2E.

DÉFAUT ATTRAPÉ PAR UN PARCOURS AVANT LA LIVRAISON : un libellé d'arrivée VIDE
(trajet venu de l'URL) passait le test d'affichage (`!== null`) mais tombait
au test de vérité du clic (`!''`) — le bouton se montrait et ne faisait rien,
le pire des deux mondes. Les deux gardes disent désormais la même chose.

## [1.4.0] — 2026-08-31 — BORNES-3 : chercher « McDonald » trouve les bornes du parking McDonald's (PR #149)

- **LA RECHERCHE VOIT LE NOM, L'ENSEIGNE ET L'EXPLOITANT.** Armelin : « je ne
  peux toujours pas taper McDonald pour n'afficher que les bornes du réseau
  Izivia McDonald, Burger King […] Carrefour […] certains réseaux ont leurs
  bornes dans des parkings d'enseignes, qu'il faut pouvoir distinguer
  séparément. »
- **MESURÉ SUR LE JEU RÉEL, ET C'EST POURQUOI ÇA RATAIT** : « Carrefour » ne
  vit QUE dans l'enseigne (« Carrefour Energies ») pendant que le nom de
  station porte la VILLE (« SETE ») — chercher le nom seul ratait les 4 931
  stations Carrefour. Izivia écrit inversement le site dans le nom de station
  (« IZIVIA FAST - McDonald's - Fronton »). Les trois champs sont désormais
  cherchés, en OU, côté index local COMME côté service.
- Taper « McDonald » n'affiche que les bornes des parkings McDonald's ;
  « Burger King » distingue le sous-réseau Allego Burger King des autres
  bornes Allego. C'est la distinction demandée, sans changer le groupement
  des réseaux cochables — qui reste par exploitant, pour les raisons mesurées
  le 26/08.

Tests : 5 unitaires sur l'index (les trois cas qu'il cite, l'exploitant, et
la station sans enseigne qui ne fait pas tomber la recherche), 1 unitaire sur
la clause service en OU. 1005 unitaires, 300 E2E.
## [1.3.0] — 2026-08-31 — TRAFIC-2 : des dessins au lieu de ronds de couleur (PR #148)

- **UNE COULEUR SE DÉCODE, UN DESSIN SE RECONNAÎT.** Armelin : « les accidents
  Bison Futé sont représentés sous forme de rond rouge, ce qui n'est pas
  visuellement parlant […] Il faut que ça parle de suite visuellement, avec
  des logos un peu plus grands. » Chaque type d'événement porte désormais son
  pictogramme : la voiture et l'éclat de collision pour l'accident, la
  dépanneuse à flèche levée avec son point d'exclamation pour le véhicule
  arrêté, la file entre ses bords de voie pour le bouchon, la barrière pour la
  coupure, le nuage de pluie, l'anneau barré, le camion dans l'anneau, le feu
  tricolore, le « i ».
- **LE CHANTIER EST UN TRIANGLE JAUNE BORDÉ DE ROUGE**, comme demandé — la
  silhouette du panneau AK5 que tout conducteur français reconnaît, avec son
  ouvrier à la pelle. Un code de formes s'apprend ; une silhouette de la route
  est déjà apprise. (Ce sont des évocations lisibles à 36 pixels, pas les
  pictogrammes réglementaires, qui ne survivraient pas à cette taille.)
- **PLUS GRANDS** : trente-six pixels au zoom serré, contre dix-huit pour
  l'ancien rond. Même grammaire de dessin que les lieux et les commodités —
  toute l'application parle d'un seul trait.
- Un défaut de dessin attrapé sur capture : la file du bouchon, trois
  rectangles empilés, se lisait comme un point d'exclamation. Les bords de
  voie la font lire comme une file.

Tests : 1 E2E qui vérifie la couche au symbole, les dix types chacun avec SON
image, et que chaque clé d'image est réellement dessinée — une clé sans image
ferait un trou. 1000 unitaires, 300 E2E.

## [1.2.0] — 2026-08-31 — BORNES-2 : les bornes du trajet suivent le filtre, et la durée d'arrêt se lit (PR #147)

- **LE FILTRE DE PUISSANCE VAUT AUSSI POUR LES BORNES DU TRAJET.** Armelin :
  « j'ai fait un filtre pour n'afficher que les stations avec des bornes de
  plus de 150 kW, et on voit une station avec des bornes de 50 kW et moins
  apparaître, avec son logo gris et une éclair. » La couche du corridor ne
  filtrait que par réseau — le gris qu'il a vu est le palier 1 (jusqu'à
  50 kW). L'AFFICHAGE SEUL est filtré : les candidates du PLAN restent
  entières, parce qu'un arrêt de 50 kW peut sauver un trajet, et les
  pastilles numérotées des arrêts RETENUS s'affichent toujours — cacher une
  étape du plan serait cacher le plan. Le panneau reste la source unique des
  filtres ; le planificateur les LIT, il ne les copie pas.
- **LA DURÉE D'ARRÊT SUR UNE PILULE, PLUS SUR UN HALO** (ARRET-1) :
  « c'est affiché en petit en bleu avec un halo blanc, ce qui nuit à la
  lisibilité ». Le halo laissait le fond de carte traverser entre les
  lettres — illisible sur du satellite. L'image s'ÉTIRE autour du texte
  (stretchX/stretchY MapLibre) : « 18 min » et « 1 h 05 » ont chacun leur
  panneau blanc bordé du bleu des arrêts, lisible sur tout fond.

Tests : 1 E2E qui pose la 50 kW dans le corridor, active le filtre 150, et
vérifie qu'elle disparaît de l'affichage PENDANT que les pastilles du plan
restent. 1002 unitaires, 299 E2E.
## [1.1.0] — 2026-08-31 — FICHE-2 : la fiche se lit, en sombre comme en clair (PR #146)

- **LE TON SUR TON EST MESURÉ, ET CORRIGÉ.** Armelin, sur téléphone : « il est
  affiché dans un encart blanc avec une écriture claire […] c'est écrit ton
  sur ton. » Mesuré en thème sombre : fond rgb(255,255,255) — le blanc EN DUR
  de maplibre-gl.css, qu'aucune de nos règles ne peignait — sous un texte
  rgb(240,242,245) venu de nos variables. Le défaut ne se voyait qu'en
  sombre : sur son téléphone, pas dans mes captures claires. La bulle prend
  les couleurs du thème, pointe et croix de fermeture comprises, et un
  parcours mesure désormais le CONTRASTE réel, pas la présence d'une règle.
- **LES HORAIRES EN TABLEAU** : « une sorte de tableau avec un jour par ligne
  et les horaires associés ». Chaque bloc de l'expression OSM est déjà « des
  jours et leurs plages » — c'est la ligne naturelle. La phrase d'une seule
  ligne reste ce que la voix dirait.
- **LES PASTILLES DU FILTRE PORTENT LE DESSIN DE LA CARTE** : « les POI
  associés sont encore écrits avec un rond de couleur au lieu de leur logo
  dédié ». Les chemins Path2D sont du chemin SVG : un seul jeu de dessins
  sert la toile ET le document — deux jeux se seraient désaccordés au premier
  motif retouché. Le panneau est enfin la légende, trait pour trait.

Tests : 2 unitaires (les lignes d'horaires, et la phrase qui reste leur
jointure), 2 E2E — le contraste mesuré en luminance, et les quatorze pastilles
qui portent un SVG. 1002 unitaires, 300 E2E.
## [1.0.0] — 2026-08-31 — Passage en version 1.0 (PR #145)

**LA DÉCISION EST CELLE D'ARMELIN**, le 31/08 : « Passe en v1.0.0 ». Je
l'avais laissée ouverte en restant en 0.10x — un passage en 1.0 dit au public
« ceci est fini et tenu », et ce n'est pas à l'outil d'en décider.

Ce que 1.0 recouvre, au moment du passage : la carte souveraine (IGN, BAN,
zéro tracking), le planificateur avec recharge et conditions, le suivi avec
guidage vocal, panneaux, giratoires et affectation par voie, le copilote, les
lieux avec fiches et pictogrammes, les favoris en listes avec import Google
Maps, et l'export RGPD. 1000 tests unitaires, 298 parcours de bout en bout.

La suite se numérote en 1.x : une fonctionnalité visible incrémente le
mineur, une correction seule le correctif — semver, comme le mandat l'exige.

## [0.115.0] — 2026-08-31 — FAVORIS-3 : importer ses favoris Google Maps (PR #144)

- **RIEN NE PART CHEZ GOOGLE, ET C'EST LE POINT.** Armelin : « cela serait
  bien de pouvoir exporter et importer ses favoris Google Maps […] recréer une
  structure similaire sous forme de liste ». Le fichier vient de Google
  Takeout, l'usager le télécharge lui-même, et TOUT se lit dans le navigateur.
  Interroger l'API de Google pour compléter ce qui manque serait exactement ce
  que le mandat interdit : envoyer les lieux favoris de quelqu'un chez un tiers
  pour les lui rendre. Un parcours COMPTE les requêtes sortantes pour le
  prouver.
- **DEUX FORMATS, parce que Takeout en rend deux** : le GeoJSON « Lieux
  enregistrés », qui porte les coordonnées, et le CSV d'une liste, qui ne porte
  que des liens. Le format se devine au CONTENU, pas à l'extension : un fichier
  renommé doit passer quand même.
- **LE NOM DU FICHIER FAIT LA LISTE** : « Envie d'y aller.csv » devient la
  liste « Envie d'y aller ». C'est la « structure similaire » demandée, et elle
  ne coûte aucune saisie.
- **CE QU'ON NE SAIT PAS SITUER EST DIT, JAMAIS DEVINÉ.** Certains liens Google
  ne portent qu'un identifiant interne (`cid`, `ftid`) que seul Google sait
  résoudre. Ces entrées ne sont pas importées, et leurs titres sont affichés
  avec la raison. Les géocoder sur le seul titre placerait « Chez Marcel » sur
  un homonyme à trois cents kilomètres — **un favori faux est pire qu'un favori
  manquant, parce qu'on le croit**.
- **ET LES LIGNES QU'ON NE SAIT MÊME PAS LIRE SE COMPTENT** : une ligne décalée
  dont le titre vient après le lien ne donne pas un nom de confiance. Le
  compte-rendu dit les trois nombres — importés, sans position, illisibles.
  Taire les deux derniers ferait croire à un import complet.

Tests : 22 unitaires (les trois formes de lien, le refus des identifiants
internes, le CSV à guillemets, les en-têtes français ET anglais dans n'importe
quel ordre, le GeoJSON, et le nom de liste), 2 E2E dont un qui vérifie
qu'AUCUNE requête ne part chez Google. 981 unitaires, 297 E2E.

DÉFAUT ATTRAPÉ AU PASSAGE, ET C'EST LE TROISIÈME DU GENRE : le champ de
fichier de l'export n'avait pas de nom, et un parcours le désignait par son
TYPE. L'arrivée d'un second champ a cassé le sélecteur. Un élément qu'un
parcours doit atteindre se nomme, dès qu'il existe.

UN PARCOURS INSTABLE STABILISÉ, AUSSI : celui de l'en-tête hors ligne mesurait
le décalage des volets AVANT que le `ResizeObserver` ait publié la nouvelle
hauteur. Il a lâché deux fois sur quatre passes complètes, jamais isolément —
il fallait une machine chargée pour que l'observateur prenne du retard. Même
défaut que le témoin d'attente des lieux d'exception : on ne mesure pas un
état qui n'a pas fini de s'établir.

## [0.114.0] — 2026-08-31 — LIEUX-1 : une fiche, pas une étiquette (PR #142)

- **CE QU'ON SAIT DU LIEU, ET CE QU'ON PEUT EN FAIRE.** Armelin : « quand on
  clique sur un POI à l'écran, il y a juste écrit un texte pour indiquer le nom
  de l'enseigne ou le type de POI, mais ce serait bien d'afficher une fenêtre
  avec du détail sur le POI ainsi qu'un bouton permettant de configurer
  directement un trajet pour y aller ou pour l'ajouter en favoris. »
- **LE DÉTAIL NE COÛTE AUCUNE REQUÊTE** : adresse, horaires, téléphone, site,
  accès fauteuil et cuisine étaient DÉJÀ dans la réponse d'Overpass. On les
  jetait après avoir lu le nom ; il suffisait de ne pas jeter.
- **RIEN N'EST INVENTÉ.** Chaque rubrique n'existe que si la carte la porte :
  une fiche pleine de rubriques vides ferait croire à un lieu mal renseigné
  alors que c'est la donnée qui manque. La source est dite, comme partout.
- **LES HORAIRES SONT MIS EN FRANÇAIS, MAIS ON NE CONCLUT JAMAIS « ouvert ».**
  `opening_hours` est un petit langage à lui seul ; répondre juste demanderait
  les jours fériés, les exceptions de dates et les semaines paires — et une
  réponse fausse sur ce point fait faire un détour pour rien. « Mo-Fr
  08:00-12:00,14:00-19:00; Su off » devient « du lundi au vendredi de 08 h 00 à
  12 h 00 et de 14 h 00 à 19 h 00 · dimanche fermé ». L'usager lit, et décide.
- **LE NUMÉRO SE COMPOSE D'UN DOIGT** : en voiture, recopier dix chiffres n'est
  pas une option. Et un lien externe ne partage rien — `noreferrer` empêche le
  site d'apprendre d'où vient la visite.
- **« Y ALLER » PASSE PAR LA MÊME PORTE QUE LA FICHE DE BORNE** : un seul
  chemin vers le planificateur, pas un second à maintenir. Sans planificateur
  branché, le bouton ne paraît pas — un bouton qui ne fait rien est pire qu'un
  texte.

Tests : 19 unitaires (l'adresse recomposée, le téléphone appelable, les
schémas d'URL refusés, l'accès fauteuil qui se tait quand il est inconnu, et
les horaires en français), 1 E2E qui ouvre la fiche et presse les deux
boutons. 934 unitaires, 284 E2E.
## [0.113.0] — 2026-08-31 — FAVORIS-2 : des listes pour ranger ses lieux (PR #143)

- **UN NOM, UN ÉMOJI, UNE COULEUR.** Armelin : « pouvoir l'enregistrer dans une
  catégorie custom de ses POI en indiquant soi-même un nom, un émoji et couleur
  dédiée […] ou en sélectionnant une liste prédéfinie comme sur Google Maps qui
  possède déjà des listes de favoris prédéfinies pour les restaurants, les
  lieux favoris et les lieux à visiter (Drapeau vert). »
- **LES TROIS LISTES QU'IL CITE EXISTENT D'EMBLÉE** : ⭐ Lieux favoris,
  🚩 À visiter, 🍽️ Restaurants. Une application qui s'ouvre sur « créez votre
  première liste » demande un travail avant de rendre un service.
- **RANGER N'EST PAS JETER.** Supprimer une liste rend ses lieux à « Lieux
  favoris » — perdre ses favoris parce qu'on a supprimé une catégorie serait
  une trahison du contrat. Et les trois listes livrées ne s'effacent pas :
  elles sont le fond du meuble.
- **RANGER COÛTE UN GESTE** : le choix de liste vit DANS la ligne du favori,
  pas dans un écran de plus. Sur téléphone, la ligne passe à deux étages
  plutôt que de déborder — mesuré à 430 px, le dernier bouton sortait de
  l'écran.
- **CE QUI EST BORNÉ, ET POURQUOI** : un nom vide rendrait une liste invisible
  dans son propre panneau ; un émoji de dix signes casserait l'alignement (on
  n'en garde qu'un, mesuré en GRAPPES — « 🇫🇷 » et « 👍🏽 » ne se coupent pas en
  deux) ; une couleur libre pourrait être illisible sur la carte, donc dix
  teintes de la palette des familles, et le choix se voit à l'anneau, pas
  seulement à la couleur.
- **LES FAVORIS D'AVANT REJOIGNENT « Lieux favoris » à la lecture**, sans
  migration ni réécriture : une base qu'on réécrit est une base qu'on peut
  perdre.

Tests : 18 unitaires (les bornes, les émojis composés, les couleurs refusées,
les listes livrées qu'on ne peut pas usurper), 6 E2E — la création complète, le
refus d'une liste sans nom, le rangement d'un favori, et la suppression qui
NE supprime pas les lieux. 951 unitaires, 294 E2E.

DÉFAUT ATTRAPÉ PAR UN PARCOURS : j'avais caché les listes vides pour éviter
l'encombrement — mais une liste qu'on vient de créer est vide par définition,
et la création paraissait donc sans effet. Une liste existe parce que
quelqu'un l'a voulue ; elle se voit.

## [0.111.0] — 2026-08-31 — ACCENTS-1 : rendre leurs accents aux noms de voies (PR #141)

- **LA VOIX PRONONÇAIT « Proph-eu-te ».** Armelin : « mon adresse "Avenue du
  prophète" est écrite "Avenue du Prophete" sans accent. Du coup, la lecture
  vocale prononce le nom tel quel et phonétiquement, ça fait tache […] Si les
  vrais accents étaient présents, la lecture vocale serait de meilleure
  qualité. »
- **LA SOURCE LES A PERDUS, PAS NOUS** — mesuré le 31/08 sur l'API : la
  BD TOPO rend « IMP DU PROPHETE », « R DOCTEUR LEON PERRIN », « AV DE LA
  MARECHALE », en majuscules et abrégé. La BAN elle-même a perdu l'accent sur
  certaines de ces voies.
- **UN DICTIONNAIRE FERMÉ DE 139 ENTRÉES**, et c'est un choix, pas une
  facilité. Deviner les accents du français en général est impossible sans se
  tromper : « cote » et « côte », « mure » et « mûre » sont des mots
  différents. Une règle automatique ferait des fautes AILLEURS pour en
  corriger ici — et une faute inventée est pire qu'une lettre manquante. Seuls
  les mots listés reçoivent leurs accents ; tout le reste passe intact.
- **LES MOTS AMBIGUS SONT ÉCARTÉS EXPRÈS**, et la liste des écartés est écrite
  dans le code : « marche » n'y est pas (« place du Marché » est fréquent, mais
  la Marche est une région), « cote » non plus. Des parcours vérifient
  précisément qu'on ne les accentue PAS.
- **LA MÊME CORRECTION SERT L'ÉCRAN ET LA VOIX** : le nom passe par le même
  chemin. Un parcours mesure ce qui part RÉELLEMENT à la synthèse — « Prophète »,
  et plus aucune forme sans accent.

Tests : 23 unitaires — la liste d'Armelin, ce que le dictionnaire refuse de
deviner, la casse d'origine rendue, et les voies inconnues qui ressortent
comme avant. 1 E2E qui écoute la voix. 919 unitaires, 283 E2E.

## [0.110.0] — 2026-08-31 — CORRIDOR-1 : le couloir suivait la corde, pas la route (PR #140)

**LE DÉFAUT LE PLUS GRAVE TROUVÉ À CE JOUR, et il était totalement muet.**
Armelin, le 31/08 : « un rond-point où le GPS m'a demandé de tourner à droite
au lieu de m'indiquer un schéma de rond-point et me demander de tourner à
gauche à la troisième sortie ».

- **CE N'ÉTAIT PAS LE DÉTECTEUR DE GIRATOIRES.** Sur les données réelles du
  trajet, il trouve les deux anneaux, rangs 4 et 1. C'était la REQUÊTE qui ne
  rapportait rien.
- **LE TRACÉ ÉTAIT SIMPLIFIÉ À UN POINT TOUS LES 300 m**, et `around`
  d'Overpass mesure la distance à la POLYLIGNE qu'on lui donne. En ville, la
  corde coupe les virages et s'écarte de la vraie route bien au-delà des 25 m
  cherchés : la route n'est plus dans le couloir. MESURÉ sur une rue de
  banlieue de 820 m : **4 points, ZÉRO anneau, ZÉRO limite**. Avec la
  simplification garantie : **6 points, CINQ anneaux, UNE limite**.
- **TOUT LE CORRIDOR DISPARAISSAIT AVEC** : limites de vitesse, numéros de
  sortie, destinations de bretelles, schémas de rond-point, affectation par
  voie. Sur autoroute la route est droite et la simplification ne coûtait
  rien — le défaut ne se voyait qu'EN VILLE, là où la conduite est la plus
  exigeante, et c'est pourquoi le panneau de vitesse marchait parfois.
- **DOUGLAS-PEUCKER PLUTÔT QU'UN PAS FIXE** (`lib/simplifier.ts`). Un pas
  assez fin pour les virages produirait des milliers de points sur les lignes
  droites, et une requête trop grosse expire. La simplification garantie borne
  l'écart à 8 m : les droites d'autoroute retombent à deux points, les virages
  en gardent autant qu'il en faut. Mesuré : elle coûte MOINS de points qu'avant
  en ville (9 contre 11 sur 5 km) et sur route (186 contre 217 sur 75 km).
- **ET LE SILENCE EST LEVÉ.** L'appelant écrivait `catch(() => {})` : sans
  corridor, l'usager ne voyait AUCUNE différence avec une route qui n'aurait ni
  limite ni rond-point. Le suivi vaut toujours sans ces repères — on ne
  l'interrompt pas — mais leur absence se dit désormais, une fois, discrètement.
- **LE MÊME TRIPLET QUE LES FEUX ET LES PÉAGES** est appliqué ici : découpage
  en paquets, lecture du `remark` d'expiration, et délai client SUPÉRIEUR au
  budget serveur. Le corridor coupait à 45 s pour un budget de 45 s.

**VÉRIFIÉ CONTRE LE SERVICE RÉEL**, sur un vrai giratoire : avant, « Au bout de
la voie, tournez à droite » sans schéma ; après, **« Prenez la 4e sortie »**
avec le schéma, puis « Prenez la 1re sortie » au giratoire suivant — les rangs
exacts que la fonction pure calculait.

- **ET LA LIGNE DU BAS NE TOUCHE PLUS LE BORD DE L'ÉCRAN.** « Les textes sont
  tellement bas que ça touche presque la bordure de mon écran. » La règle
  téléphone écrivait `padding: 10px 12px` — un RACCOURCI, qui remettait le bas
  à dix pixels et effaçait la marge d'encoche, précisément sur les appareils
  qui en ont une. Mesuré : les chiffres s'arrêtaient à 12 px du bas quand le
  bouton d'arrêt voisin en gardait 24. Ils en gardent 24 à leur tour.

- **ET L'ON RENONCE VITE QUAND LE SERVICE EST MORT.** Le découpage a un
  revers : un trajet en dix paquets face à un service muet passerait dix fois
  le délai d'attente à échouer. On s'arrête après deux échecs de suite — pas
  au premier, parce qu'une requête peut échouer seule.

Tests : 19 unitaires sur la simplification — dont la garantie d'écart MESURÉE
à quatre tolérances, la droite qui retombe à deux points, et un tracé de trente
mille points qui ne fait pas déborder la pile. 5 E2E : le couloir qui ne quitte
plus la chaussée dans les virages (écart mesuré en mètres), le découpage,
l'expiration qui ne se lit pas « route sans repères », le suivi qui vaut
toujours, et la ligne du bas mesurée en pixels. 890 unitaires, 285 E2E.
## [0.109.0] — 2026-08-31 — POI-4 : un motif au lieu d'un rond (PR #139)

- **LE MOTIF DIT LE TYPE, LA COULEUR DIT LA FAMILLE.** Armelin, le 31/08 :
  « pour chaque catégorie de POI, au lieu de faire un rond de couleur
  différente, ce serait bien de faire un rond de couleur un peu plus gros,
  mais avec un motif clairement identifiable », suivi d'une liste : couverts,
  lit, croix, tasse, verre à cocktail, P, caddie, haltères, grande roue, clé,
  cintre, avion, train, dent, patte de chat.
- **SA LISTE EST PLUS FINE QUE LES FAMILLES**, et c'est ce qui rendait la
  demande délicate : une tasse pour un café et un verre pour un bar, alors que
  les deux vivent dans la même famille. Une famille par dessin aurait fait
  vingt pastilles à cocher — ce que POI-2 refusait à bon droit. **On sépare
  donc les rôles** : la couleur reste grossière parce qu'elle doit se retenir ;
  le motif est aussi précis que la donnée le permet, parce qu'il n'a rien à
  retenir — il se reconnaît. Vingt-quatre motifs pour quatorze familles.
- **TROIS CATÉGORIES DE SA LISTE N'EXISTAIENT NULLE PART** : salles de sport,
  gares et aéroports. Elles sont désormais cherchables. Et « Pharmacies »
  devient « Santé » pour que le dentiste et le vétérinaire le soient aussi —
  on cherche un soin, pas un métier, et chacun garde son propre motif.
- **DESSINÉS PAR LE CODE, JAMAIS COMMITTÉS**, comme les pictos de commodités :
  aucun binaire au dépôt, aucun logo d'enseigne. Une image par couple
  (motif, couleur), fabriquée une seule fois — une vue de centre-ville porte
  des centaines de lieux pour une vingtaine de dessins.
- **ET PLUS GROS**, comme demandé : mesuré à l'écran, sous vingt-cinq pixels
  le caddie et la clé ne se distinguent plus.

Tests : 25 unitaires — la liste d'Armelin dessin par dessin, la séparation des
rôles, et le silence permis quand la donnée ne dit rien de précis. 2 E2E : le
café et le bar qui partagent la couleur sans partager l'image, et les quatorze
familles. 893 unitaires, 278 E2E.

DEUX DÉFAUTS ATTRAPÉS PAR LES TESTS AVANT L'USAGER : mon fourre-tout
« boutique » passait avant les règles précises — une pharmacie qui vend des
cosmétiques recevait une devanture au lieu de sa croix ; et une étiquette VIDE
comptait comme une valeur (`!== undefined` est vrai pour `''`). Le même défaut
dormait dans le classement en familles depuis le 30/08.

## [0.108.0] — 2026-08-31 — VÉHICULE-2 : le rayon d'action dit à quelle charge il répond (PR #138)

- **UN CHIFFRE JUSTE ET INEXPLICABLE VAUT UN CHIFFRE FAUX.** Armelin : « dans
  le menu de la voiture, l'autonomie du rayon d'action affiché ne correspond
  pas à l'autonomie configurée dans les paramètres du véhicule. » Il saisissait
  480 km en ville et lisait 384. **Le calcul était juste** — 480 × 80 % de
  charge — mais il s'affichait sous un titre « autonomie constatée à PLEINE
  CHARGE » sans que rien ne dise qu'on répondait à la charge COURANTE. Un
  chiffre qu'on ne peut pas expliquer ne se distingue pas d'une panne, et il
  fait douter de tout le reste.
- **LA PHRASE VIENT AVANT LES CHIFFRES**, parce qu'elle les qualifie :
  « Rayon d'action à 80 % de charge — pas à pleine charge ». La santé de la
  batterie s'y ajoute quand elle joue aussi.
- **ET LE RAPPROCHEMENT AVEC LA SAISIE EST À PORTÉE DE SURVOL** : « soit
  480 km à pleine charge ». C'est exactement la question qu'il s'est posée, et
  la réponse tient sur une ligne.
- **À PLEINE CHARGE, IL NE S'EXCUSE DE RIEN** : à 100 %, il n'y a rien à
  expliquer, et une phrase de plus serait du bruit.

Tests : 3 unitaires (les facteurs, leur bornage, et le retour de l'affichage à
la saisie), 2 E2E — la phrase qui manquait, et son absence quand elle serait
inutile. 858 unitaires, 275 E2E.

## [0.107.0] — 2026-08-31 — RELEVÉS-1 : les feux et les péages tiennent enfin leur promesse (PR #137)

Armelin, le 31/08 : « quand je clique sur afficher les feux tricolores d'un
trajet, ça me met un message m'indiquant que les feux n'ont pas pu être relevés
et ça m'invite à réessayer plus tard. Idem pour les péages. » Deux
fonctionnalités livrées qui ne fonctionnaient pas. **TROIS CAUSES, TOUTES
MESURÉES** le 31/08 sur Paris–Marseille (775 km) :

1. **UNE SEULE REQUÊTE POUR TOUT LE TRAJET.** Le couloir `around` de 775 km
   épuise le budget d'Overpass : expiration serveur à **26 s** pour les péages,
   **45,7 s** pour les feux. Ce n'était pas une panne du service, c'était une
   demande déraisonnable de ma part.
2. **LE CLIENT ABANDONNAIT AVANT LE SERVEUR.** Péages : coupure à 15 s pour un
   budget serveur de 25 s — on renonçait à une réponse qui arrivait. Feux :
   coupure à 45 s pour un budget de 45 s, une course perdue d'avance.
3. **UNE EXPIRATION SE LISAIT « ZÉRO ».** Overpass qui renonce rend
   `elements: []` **avec** un champ `remark` que personne n'inspectait. Le pire
   des trois défauts : silencieux. Un trajet s'affichait sans péage là où il en
   traverse quarante-huit.

**LE REMÈDE, MESURÉ AUSSI** (`lib/troncons.ts`) : le trajet est découpé en
tronçons de 130 km interrogés **à la file**, jamais en parallèle. Les péages
passent d'une emprise par tronçon plutôt que d'un couloir — et l'on filtre au
tracé exact **localement**, ce qui ne coûte rien à personne.

- **PÉAGES : 48 gares en 17 s**, avec leurs noms et leurs kilomètres, là où
  l'on lisait « Les péages ne sont pas disponibles pour le moment ».
- **FEUX : 55 carrefours en 122 s**, annoncés comme un **minimum** parce qu'un
  tronçon sur six n'a pas répondu. C'est long, et c'est dit : l'attente se
  compte en tronçons à l'écran.
- **UN RELEVÉ PARTIEL S'ANNONCE PARTIEL.** Un compte tronqué qui se présente
  comme complet vaut moins qu'un minimum avoué.
- **ON RESPIRE ENTRE DEUX TRONÇONS** (600 ms). Mesuré : six requêtes lourdes
  enchaînées sans pause se font limiter par le service — le relevé des feux
  échouait ENTIÈREMENT quand il suivait celui des péages, alors qu'isolé il
  aboutissait. Et un garde-fou plafonne le nombre de tronçons : un tracé
  aberrant ne lancera pas une rafale sur un service bénévole.

UN FAUX SOUPÇON ÉCARTÉ, ET C'EST POURQUOI ON MESURE : je croyais
l'échantillonnage du couloir trop lâche (un point tous les 300 m pour un rayon
de 20 m). Faux — `around` traite une liste de coordonnées comme un COULOIR, pas
comme des disques isolés : 11 points rendent les mêmes 43 feux que 55. J'ai
failli « corriger » ce qui marchait.

Tests : 12 unitaires sur le découpage, l'emprise, la lecture de l'aveu du
service et le délai client ; 5 E2E sur l'honnêteté — l'expiration qui ne se lit
pas « zéro », le relevé partiel annoncé comme minimum, le découpage effectif,
l'attente qui se compte. 855 unitaires, 276 E2E.

## [0.106.0] — 2026-08-31 — POI-3 : le filtre se passe de son bouton (PR #136)

- **LA RECHERCHE SUIT LA CARTE.** Armelin : « ce serait bien que les POI
  sélectionnés s'affichent tout seuls, dès lors où le niveau de zoom est
  suffisant […] Cela évitera d'avoir à cliquer sur un bouton de recherche.
  Plus c'est simple pour l'utilisateur et plus facile sera l'adoption. » Il a
  raison : un bouton de recherche est un péage payé à chaque rue.
- **MA RÉSERVE D'HIER APPELAIT UNE GARDE, PAS UN REFUS.** J'avais écrit que le
  filtre ne chercherait JAMAIS tout seul, parce qu'Overpass est un commun
  bénévole. La contrainte était juste, la conclusion trop courte. Quatre
  gardes rendent l'automatisme gratuit pour le service : le zoom minimal, la
  **mémoire des zones déjà couvertes** (`lib/couverture.ts` — revenir sur ses
  pas ne redemande RIEN), une recherche **plus large que la vue** pour
  absorber les petits déplacements, et le repos (on n'agit qu'à l'arrêt de la
  carte, jamais deux fois dans la même seconde et demie). Traverser une ville
  coûte quelques requêtes, pas une par image.
- **LES LIEUX S'ACCUMULENT** au lieu de clignoter : le restaurant repéré ne
  disparaît plus au premier glissement du doigt.
- **LA LIGNE D'ÉTAT NE SE TAIT PLUS.** Elle disait le zoom manquant, puis le
  choix manquant, puis se vidait une fois le choix fait — au seul moment où
  l'usager attend qu'on lui dise ce qui se passe. Un panneau muet se prend
  pour un panneau en panne. Une panne du service se dit, et se REDIT au
  déplacement suivant : une carte vide sans explication passe pour une carte
  sans lieux.
- **IL NE CHEVAUCHE PLUS LE PLANIFICATEUR** (« en mode desktop, le bouton de
  filtre est superposé sur le bouton itinéraire »). Mon `top`/`left` en dur
  visait exactement la place d'un contrôle « top-left » de MapLibre — celle du
  planificateur. Confié au même empilement, il se range dessous tout seul, sur
  tous les écrans. C'est MESURÉ en pixels par un parcours, pas confié à une
  règle CSS.
- **UN ENTONNOIR** à la place des trois barres, qui se lisaient comme un
  réglage de son.

Tests : 13 unitaires sur la mémoire des zones, 8 E2E dont trois nouveaux — la
recherche qui part seule, l'aller-retour qui ne redemande rien, et la ligne
qui ne se tait jamais. 855 unitaires, 273 E2E.

DÉFAUT PAYÉ, ET C'EST LE MÊME QUE LA VEILLE AU QUATRIÈME DEGRÉ : pour lever
la collision de `.poi-etat`, j'avais passé le renommage sur TOUT le fichier
CSS. Les règles du panneau des services ont suivi alors qu'elles ne me
concernaient pas : il est resté sans style pendant deux versions, et ma propre
ligne héritait d'un positionnement absolu qui n'était pas le sien — la
bandelette flottante visible sur les captures. Un renommage se fait par
sélecteur, pas par fichier.

## [0.105.0] — 2026-08-30 — POI-2 : le filtre des lieux, sur la carte (PR #135)

- **LE FILTRE S'ATTEINT EN UN GESTE, DEPUIS LA CARTE.** Armelin : « ce serait
  bien d'afficher quelque part sur la carte une icône pour afficher les POI
  comme un filtre, avec Restaurants, Shoppings, Supermarchés, Vêtements,
  Cafés, Hôtels, Bars, Attractions, Musées, Cinémas, Centres commerciaux, DAB,
  Parkings, Lavage auto, Garages auto, Pharmacie, Pressing, etc., de manière
  ergonomique. » Il fallait auparavant ouvrir le planificateur, descendre dans
  « Recharge et services », cocher, puis revenir à la carte.
- **DOUZE FAMILLES, PAS DIX-SEPT CASES.** Dix-sept étiquettes ne tiennent pas
  sur un téléphone, et personne ne cherche « cinémas » sans chercher
  « musées ». On regroupe donc par famille — ce qu'on cherche d'un même
  geste — en gardant CHAQUE étiquette de sa liste dans le filtre de sa
  famille : rien n'est perdu, tout tient en douze boutons. Le « etc. » de sa
  demande est honoré au passage (théâtres, auberges, points de vue, bureaux
  de change, coiffeurs).
- **UNE SEULE REQUÊTE POUR TOUTES LES FAMILLES COCHÉES.** Overpass est tenu
  par des bénévoles : douze requêtes là où une union suffit seraient douze
  fois trop. Le plafond de lieux vaut pour l'union, sans quoi une vue de
  centre-ville rendrait mille points illisibles.
- **ET IL NE CHERCHE JAMAIS TOUT SEUL** : ni au déplacement, ni au zoom, ni au
  clic d'une pastille. Seul « Chercher dans cette vue » interroge le service,
  et l'état DIT toujours pourquoi il ne rend rien — trop loin, rien de coché,
  ou la vue a bougé depuis la dernière recherche. Le choix des familles
  survit au rechargement : c'est un réglage, pas un geste de session.
- **LA COULEUR DU POINT EST CELLE DE SA FAMILLE**, lue sur ses étiquettes :
  la réponse d'une requête à douze filtres ne dit pas lequel a répondu, c'est
  donc un tableau ordonné qui tranche (une pharmacie qui vend des cosmétiques
  reste une pharmacie). Le panneau devient ainsi la légende de la carte.
- **UNE CONSÉQUENCE ASSUMÉE** : le volet « Recharge et services » du
  planificateur montre les mêmes douze familles — une seule liste, deux
  endroits. « Boulangeries » n'y est plus une case à part : elle est entrée
  dans « Commerces ».

Tests : 12 unitaires (classement par famille, ordre de priorité, union
d'URL, plafond), 6 E2E (ouverture en un geste, aucun appel spontané, l'état
qui dit pourquoi, l'union en un seul appel, la vue qui a bouge, la survie au
rechargement). 842 unitaires, 271 E2E.

DÉFAUT PAYÉ, TROISIÈME DE LA SÉRIE : `.poi-etat` nommait déjà autre chose
dans le panneau des services, et un parcours a buté dessus avant l'usager.
Après `.bg-voie` et `recharge-reserve`, le préfixe se choisit d'avance.

DEUXIÈME DÉFAUT, LU DANS LA CI DE main : le parcours des lieux d'exception
attendait un témoin d'attente qui avait déjà cédé la place au résultat quand
l'assertion arrivait — la CI a rougi sur main le 30/08 pour cette seule
raison. Le parcours tient désormais la réponse simulée, mesure, puis relâche :
on ne court pas après un état fugace en espérant arriver à temps.

## [0.104.0] — 2026-08-30 — COPILOTE-1 : le copilote montre au lieu de faire cliquer (PR #132)

- **LES COMMODITÉS SONT STRUCTURÉES, comme dans la fiche de borne.** Armelin :
  « dans Copilote, les informations sont affichées sous forme de texte alors
  que sur une borne elles sont structurées, ligne par ligne, avec la distance
  et un logo. Ce serait bien de faire le même principe. » La fiche avait ce
  rendu depuis le 27/08 : on l'EXTRAIT (`carte/liste-commodites.ts`) plutôt
  que de le recopier — deux écritures du même affichage se seraient séparées
  à la première retouche.
- **LE PROFIL ET LA MÉTÉO PARAISSENT SANS UN CLIC DE PLUS.** « Ce serait bien
  de les afficher directement dans Copilote, sans avoir à cliquer sur un
  bouton. » Ouvrir le copilote EST le geste ; un second clic par section
  était un péage. L'appel reste UNIQUE par trajet — la réponse survit aux
  fixes suivants, et deux parcours le vérifient en comptant les appels.
- **LE VÉHICULE SE VOIT SUR LE PROFIL.** « Un petit rond de couleur pour
  indiquer où en est le véhicule sur le tracé. » Il s'y trouve, et il se
  DÉPLACE d'un fixe à l'autre sans redemander le profil. Le calcul vit dans
  lib/altimetrie.ts, avec les MÊMES marges que la courbe : un rond calculé
  autrement flotterait à côté d'elle.
- **ET LE NOM NE SE CLIQUE PAS DANS LE COPILOTE** : la carte y est occupée
  par la route. Un bouton qui ne ferait rien serait pire qu'un texte.

Tests : 5 unitaires sur le placement du rond (échelle, marges, interpolation,
bornes, profil plat), 2 E2E réécrits — l'un mesure que la liste porte logo et
distance et qu'elle est triée par distance, l'autre que rien n'attend un
clic. 836 unitaires, 265 E2E.

## [0.103.0] — 2026-08-30 — ERGO-3 : des dessins au lieu d'un formulaire (PR #131)

Armelin : « les textes Ma position, domicile, travail, favoris sont affichés
sous forme de texte. L'ergonomie fait trop formulaire. »

- **DOMICILE PORTE UNE MAISON OCRE, TRAVAIL UN IMMEUBLE GRIS, FAVORIS UNE
  ÉTOILE JAUNE.** « Ma position » reste en toutes lettres, comme demandé.
- **LE MOT RESTE À CÔTÉ DU DESSIN.** Deux icônes seules se confondent — une
  maison et un immeuble, à vingt pixels, ne se distinguent qu'à la couleur —
  et le nom accessible ne remplace pas ce que l'œil cherche. C'est ce que
  font les cartes du commerce.
- **LES AUTONOMIES PRENNENT LA COULEUR DE LEUR ANNEAU.** « Ce serait bien
  d'ajouter un peu plus de couleur pour l'autonomie constatée […] ce qui
  permettra aux gens de mieux comprendre le cercle du rayon d'action, qui
  n'est pas accompagné d'une légende. » C'est exactement cela : la couleur
  n'est pas un ornement, c'est LA LÉGENDE qui manquait. Vert en ville, ambre
  sur route, rouge sur autoroute — les teintes EXACTES des cercles, prises
  dans lib/vehicule.ts et non redéfinies : deux jeux de couleurs se seraient
  désaccordés au premier changement.
- **ET LA COULEUR NE PORTE PAS L'INFORMATION SEULE** : le libellé la dit, et
  le titre nomme l'anneau correspondant. Un daltonien lit la même chose.

Tests : 2 unitaires sur les couleurs de la légende (unicité, format), 1 E2E
qui vérifie le dessin ET sa teinte calculée sur le bouton Domicile. Trois
parcours mis à jour (« Favoris… » devient « Favoris »). 831 unitaires, 265 E2E.

## [0.102.0] — 2026-08-30 — VOIX-2 : les arrêts de recharge annoncés (PR #130)

Armelin : « fais les annonces vocales de recharge ».

- **DEUX PALIERS, ET PAS TROIS.** Dix kilomètres — le moment où l'on décide
  encore de s'arrêter avant, ou de pousser — puis un kilomètre, celui du
  clignotant. Entre les deux, il n'y a rien à décider, et une voix qui répète
  est une voix qu'on coupe.
- **QUAND, OÙ, COMBIEN DE TEMPS**, dans l'ordre où la question se pose au
  volant : « Arrêt recharge dans 10 kilomètres, Ionity Beaune-Tailly,
  24 minutes de charge ». Le réseau ne se répète pas quand le nom le porte
  déjà.
- **LA MANŒUVRE PASSE D'ABORD**, comme pour le trafic : un arrêt à dix
  kilomètres attendra la fin du virage.
- **ET L'ARRÊT PASSE AVANT LE TRAFIC** dans les blancs : il demande une
  DÉCISION, quand le trafic informe.
- **UN DÉFAUT TROUVÉ PAR LE PARCOURS** : sans feuille de route, AUCUNE
  annonce ne sortait — pas même le trafic ni la recharge, qui n'en dépendent
  pas. Or la feuille manque plus souvent qu'on ne croit : service
  d'instructions en panne, itinéraire rejoué depuis un lien.

Tests : 7 unitaires (paliers, garde de manœuvre, formulation, arrêt suivant),
1 E2E qui parcourt un tiers du trajet fixe par fixe et vérifie que l'annonce
tombe UNE fois, ni avant ni deux. 829 unitaires, 265 E2E.

## [0.101.0] — 2026-08-30 — ERGO-2 : cinq retours du volant, dont deux de mes défauts (PR #129)

- **LA VOITURE EST ENFIN BASSE DANS L'ÉCRAN.** « Elle est toujours centrée au
  milieu ; j'avais demandé qu'elle apparaisse plus bas. » Mon premier calcul
  visait deux tiers de la carte VISIBLE — ce qui, avec une barre de deux
  cents pixels, retombe pile au milieu de l'ÉCRAN. Le calcul était juste, la
  cible était mauvaise. À 78 %, la voiture se pose à cent quarante pixels
  au-dessus de la barre. MESURÉ cette fois, pas typé.
- **LA BOUSSOLE BASCULE VRAIMENT, ET DANS LES DEUX SENS.** « Ça ne
  fonctionne pas. » Deux défauts, tous deux de moi : j'avais remis le lissage
  du cap à zéro le matin même — perdant le dernier cap connu — et mon
  recentrage ne NOMMAIT pas le cap, alors qu'`easeTo` fige ce qu'il ne nomme
  pas. À l'arrêt, le récepteur ne donne aucun cap (il en faut 7 km/h) : la
  carte restait donc au nord indéfiniment. Le dernier cap connu est
  désormais rendu tout de suite. L'écouteur passe aussi par DÉLÉGATION : la
  boussole est refaite à chaque changement de fond.
- **ELLE PORTE SES POINTS CARDINAUX** — N en rouge, E, S, O. Deux pièges
  payés au passage : la classe est `maplibregl-ctrl-icon` et non
  `compass-arrow`, et MapLibre écrit un sélecteur à 0-3-1 qu'une règle à
  0-2-0 ne peut pas battre. Une règle CSS qui ne s'applique pas ne se plaint
  jamais.
- **LE BOUTON DE VUE DIT « 2D » OU « 3D »** au lieu d'un parallélogramme :
  « pour que l'utilisateur comprenne qu'il faut appuyer de nouveau ».
- **LA PASTILLE DE VITESSE SE DÉCOLLE DE L'ÉCHELLE** (dix-huit pixels au lieu
  de dix) : « le rectangle blanc est littéralement collé au cercle ».
- **ET LA BULLE DES LIENS NE L'ATTEINT PLUS.** Trois approches essayées, deux
  jetées : un `:has()` écrit, chargé, matché — et sans effet ; puis une
  classe posée d'après l'état interne de MapLibre, dont la logique est
  INVERSÉE (`open` marque le replié, `compact-show` l'ouvert). La retenue :
  la bulle s'arrête à 62 % de la largeur, côté droit. Ce qui n'a pas d'état
  ne peut pas se désynchroniser.

Tests : 6 E2E dédiés, dont deux qui mesurent la position de la voiture en
pixels et la bascule de la boussole SANS nouveau fixe. 822 unitaires, 264 E2E.

## [0.100.0] — 2026-08-30 — FEUX-2 : les feux du trajet sur la carte (PR #128)

<!-- 0.100.0 ET NON 1.0.0 : passer en 1.0 dit « le produit est stable et
     complet », et c'est une décision d'Armelin, pas une conséquence
     mécanique du compteur. 0.100.0 est un numéro semver valide ; le 1.0
     attendra qu'il le prononce. -->

Armelin : « fais l'affichage des feux sur la carte ».

- **UNE CASE À COCHER, À CÔTÉ DU COMPTAGE** : même donnée, même question. Les
  feux se posent sur la carte, un point rouge cerclé de sombre par carrefour.
- **À LA DEMANDE, ET UNE SEULE FOIS PAR TRAJET.** Overpass est un commun
  bénévole : rien n'est relevé tant que personne ne demande, et décocher puis
  recocher ne redemande rien. Un parcours le vérifie en comptant les appels.
- **UN POINT PAR CARREFOUR, PAS UN PAR TÊTE DE FEU** — la même règle que le
  comptage. La carte et le chiffre doivent dire la même chose : deux nombres
  qui se contredisent valent moins qu'un seul.
- **SEULEMENT LES FEUX DU TRAJET.** Afficher ceux de toute la vue serait une
  autre fonctionnalité, plus lourde, et qui ne répond pas à la question
  posée — « optimiser mon trajet ».
- **PAS AVANT LE ZOOM 11** : un trajet urbain porte cent carrefours, et cent
  points à l'échelle d'une région font une tache, pas une information.
- **SOUS LES ARRÊTS DE RECHARGE ET LES LIEUX**, dans l'ordre de pose : ce qui
  est planifié passe devant ce qui est seulement rencontré.

Tests : 1 E2E — rien sans demande, trois carrefours pour quatre nœuds, la
couche posée, l'effacement, et un seul appel Overpass. 822 unitaires, 258 E2E.

## [0.99.0] — 2026-08-30 — FEUX-1 : les feux comptés sur les trois variantes (PR #127)

Armelin : « existe-t-il un moyen d'afficher les feux rouges sur la carte, afin
de pouvoir optimiser les trajets les plus courts avec le moins de feux ? »
Puis, après mesure : « fais le comptage des feux sur les trois variantes ».

- **ON NE SAIT PAS OPTIMISER, ON SAIT COMPTER — ET C'EST DIT.** Le service
  d'itinéraire ne prend aucun coût personnalisé et ne rend pas
  d'alternatives : on ne peut pas lui demander « le trajet avec le moins de
  feux ». La comparaison A/B/C affiche donc le nombre de carrefours à feux de
  chaque tracé, compté sur la géométrie réelle.
- **« LA MOINS ARRÊTÉE » SE DÉSIGNE**, comme la plus rapide et la plus
  courte — mais seulement si le minimum est UNIQUE et qu'il y a un écart :
  trois itinéraires à douze feux n'ont pas de vainqueur, et deux à égalité au
  plus bas non plus. Couronner l'une serait un tirage au sort présenté comme
  un conseil.
- **UN CARREFOUR, PAS SES QUATRE TÊTES DE FEUX.** C'est le piège du module :
  un croisement porte un nœud par branche d'accès. Les compter un par un
  donnerait un chiffre faux d'un facteur trois — et ce chiffre sert à choisir
  entre deux itinéraires. On regroupe donc LE LONG DU TRAJET, à quarante
  mètres.
- **UN SEUL APPEL OVERPASS POUR LES TROIS**, dont la réponse est attribuée
  par la géométrie : les corridors se recouvrent largement.
- **SON ÉCHEC EST BÉNIN** : la comparaison garde ses durées, ses distances et
  ses arrêts de recharge — on ne perd pas trois calculs d'itinéraire pour un
  chiffre d'appoint.
- **UNE LIMITE ASSUMÉE ET ÉCRITE** : un feu traversé deux fois ne compte
  qu'une fois. Le dire vaut mieux que le laisser croire.

Tests : 12 unitaires (le carrefour contre ses têtes de feux, le feu de la rue
parallèle, le regroupement le long du trajet et non à vol d'oiseau, la requête
unique), 1 E2E où les trois tracés diffèrent vraiment. 822 unitaires, 257 E2E.

## [0.98.0] — 2026-08-30 — ROND-2 : une sortie interdite n'est pas une sortie (PR #126)

Armelin, au volant : « je suis entré dans un rond-point et le GPS m'a indiqué
la deuxième sortie. Le schéma était bon, sauf que la PREMIÈRE sortie était un
sens interdit. Techniquement, le GPS aurait dû m'indiquer la première sortie
AUTORISÉE. »

- **IL A RAISON, ET C'ÉTAIT UN DÉFAUT DE COMPTAGE** : on comptait toutes les
  branches de l'anneau, y compris celles où l'on ne peut pas s'engager. Un
  rang faux dans un rond-point envoie dans la mauvaise rue.
- **LE RAISONNEMENT EST CELUI DU CONDUCTEUR.** Une branche à double sens est
  toujours une sortie. Une branche à sens unique ne l'est que si la
  circulation s'en ÉLOIGNE de l'anneau : si elle y arrive, s'y engager serait
  un sens interdit. On regarde donc par quel bout elle touche l'anneau, et
  dans quel sens OpenStreetMap l'a numérisée — `oneway=yes` va du premier
  point au dernier, `-1` l'inverse.
- **DANS LE DOUTE, ON COMPTE.** Si les deux bouts touchent l'anneau, on ne
  tranche pas : mieux vaut une sortie de trop qu'une sortie réelle effacée.
- **LA BRANCHE INTERDITE NE SE DESSINE PLUS** non plus : le schéma montre ce
  qu'on peut prendre.

Tests : 2 unitaires (la sortie interdite décale les rangs, la sortie à sens
unique compte), 1 E2E. 810 unitaires, 256 E2E.

## [0.97.0] — 2026-08-30 — TERRAIN-1 : six retours du volant (PR #125)

Armelin a roulé avec l'application et envoyé ses retours, captures à l'appui.
Six corrections, dont deux qui retirent de l'écran ce qui ne servait pas.

- **LE PANNEAU DE LIMITATION NE COUPE PLUS LA VITESSE EN DEUX.** « Il
  apparaît par-dessus l'indicateur de vitesse GPS. » Mesuré sur sa capture :
  seize pixels de recouvrement, pile sur les chiffres. Les deux pastilles
  partagent désormais un repère nommé une seule fois.
- **LA VOITURE SE POSE AUX DEUX TIERS DE L'ÉCRAN**, plus au milieu. « Tous
  les GPS du marché la positionnent vers le bas, afin d'afficher plus
  d'éléments au loin. » C'est juste : au volant, ce qu'on regarde est DEVANT.
  La réserve de cadrage tient compte de la barre du bas — la voiture ne la
  touche pas, ce qui était la seconde moitié de la demande.
- **LE PANNEAU VA JUSQU'AU BORD DROIT ET GROSSIT** de trois points et demi.
  « Le téléphone est posé loin des yeux du conducteur. » Un panneau de 300 px
  sur un écran de 400 laissait un tiers d'écran vide à côté de l'information
  la plus vitale.
- **IL PORTE LE NOM DE LA RUE OÙ L'ON TOURNE.** Il était là depuis le début —
  le service le rend — mais ne servait qu'à nommer la rue COURANTE, en bas.
  L'ÉLISION SE RECOLLE au passage : le service livre « R DU CHATEAU D EAU »,
  qui se lisait « Rue du Chateau D Eau ». Un « d » ou un « l » seul est une
  élision.
- **LES BARRES MUETTES DISPARAISSENT.** « J'ai eu des panneaux blancs avec
  des petits rectangles gris et noirs. Je n'ai pas du tout compris à quoi ils
  servaient. Si l'information n'est pas compréhensible du premier coup, elle
  devient inutile. » Il a raison : un rectangle un peu plus clair ne dit pas
  « mettez-vous à droite ». Le conseil de placement reste DIT — voix et
  lecteur d'écran — mais il ne se DESSINE plus. Seule reste la chaussée
  fléchée d'AFFECT-1, qui se lit sans mode d'emploi.
- **UN SEUL BOUTON D'ORIENTATION, celui de la carte.** « Le bouton en forme
  de boussole doit orienter vers le nord quand on appuie, et remettre dans le
  sens de la voiture quand on appuie à nouveau. » C'est fait ; le bouton de
  la barre est supprimé, et la « vue libre » avec lui — elle n'existait que
  pour ce cycle à trois états.
- **DEUX DÉFAUTS TROUVÉS EN CHEMIN, par des parcours.** Le clic sur la
  boussole suspendait le suivi (MapLibre passe le clic d'origine à sa remise
  au nord, et l'émet à la frame SUIVANTE) ; et le recentrage figeait la carte
  de travers en interrompant cette rotation — `easeTo` tient ce qu'il ne
  nomme pas. Le lissage du cap repart aussi de zéro au retour du mode nord :
  sans cela, un cap réel de 200° donnait 148° au premier fixe.

Tests : 808 unitaires, 255 E2E — trois parcours réécrits pour dire ce que
l'écran montre DÉSORMAIS, et non ce qu'il montrait.

## [0.96.0] — 2026-08-30 — TRAFIC-1 : les annonces de trafic parlées (PR #124)

Armelin, le 30/08 : « fais les annonces de trafic parlées ».

- **LA RÈGLE QUI MANQUAIT : on n'interrompt pas, on attend.** Tant qu'une
  manœuvre est à moins d'un kilomètre, le trafic se tait — une annonce de
  travaux qui couvre « tournez à droite » est pire qu'une annonce de travaux
  qui n'existe pas.
- **TROIS KILOMÈTRES POUR LA VOIX, DIX POUR L'ÉCRAN.** L'œil lit quand il
  veut, la voix s'impose : elle attend d'être utile. À 130 km/h, trois
  kilomètres font quatre-vingts secondes — le temps de décider sans avoir
  oublié à l'arrivée.
- **UNE FOIS PAR ÉVÉNEMENT**, dans la même mémoire que les manœuvres : deux
  mémoires séparées auraient deux fois les mêmes défauts.
- **« SIGNALÉ », ET LE MOT COMPTE** : Bison Futé rapporte des déclarations,
  pas des mesures. À l'écran la source est écrite ; à l'oreille, l'adjectif
  la remplace.

Tests : 8 unitaires (portée, garde de manœuvre, formulation, mémoire), 2 E2E
avec une synthèse espionnée et un événement Bison Futé en Lambert-93 — dont
un qui vérifie le SILENCE quand une manœuvre approche. 808 unitaires, 255 E2E.

## [0.95.0] — 2026-08-30 — VOIX-1 : le guidage vocal (PR #123)

Armelin, le 30/08 : « fais le guidage vocal ».

- **LA VOIX EST CELLE DU NAVIGATEUR, ET D'AUCUN SERVICE.** `speechSynthesis`
  est dans le navigateur : gratuite, présente depuis dix ans, et rien ne
  quitte l'appareil. Une synthèse en ligne — il en existe d'excellentes —
  enverrait à un tiers l'itinéraire complet de l'usager, phrase après phrase.
  C'est exactement ce que ce projet refuse.
- **UNE RÉSERVE MESURÉE, ET ELLE EST PUBLIQUE.** Toutes les voix ne sont pas
  locales : la spécification expose `localService`, et certains navigateurs
  proposent des voix de SERVEUR. On préfère TOUJOURS une voix locale et l'on
  ne se rabat sur une voix distante que si l'appareil n'en a aucune autre.
  C'est écrit sur la page « Vie privée », comme la règle du projet l'exige.
- **ELLE SE TAIT TANT QU'ON NE LA DEMANDE PAS**, et le choix survit à la
  fermeture (IndexedDB, sur l'appareil).
- **TROIS PALIERS, JAMAIS DEUX FOIS LE MÊME** : mille mètres, trois cents,
  cinquante. Un GPS qui parle sans cesse finit coupé, et un GPS coupé ne
  prévient plus de rien. Et jamais un palier plus loin que l'étape elle-même,
  sans quoi deux annonces se contrediraient.
- **ON SE TAIT SUR CE QUI NE SE JOUE PAS.** « Continuez tout droit » sur
  quinze kilomètres userait l'attention qu'il faudra avoir à la sortie. Sauf
  dans un giratoire, où « tout droit » veut dire « la deuxième sortie ».
- **ELLE DIT CE QUE L'ÉCRAN MONTRE** — le rang du giratoire, le numéro de
  sortie, les villes desservies, la route visée — parce qu'elle lit le MÊME
  contexte : ils ne peuvent pas se contredire.
- **ELLE RÉPOND EN S'ALLUMANT** : s'il y a une manœuvre à annoncer, elle
  l'annonce ; sinon elle se présente. On ne découvre pas au premier virage
  que la voix ne marche pas.
- **UN DÉFAUT TROUVÉ PAR UN TEST** : la recherche du palier parcourait la
  liste à l'endroit et rendait « loin » jusqu'au dernier mètre — la voix
  n'aurait jamais dit « dans 300 mètres ».

Tests : 24 unitaires (paliers, formulation, mémoire des annonces, choix de la
voix locale), 7 E2E avec une synthèse vocale espionnée — les phrases
RÉELLEMENT prononcées, pas un état interne. 801 unitaires, 253 E2E.

## [0.94.0] — 2026-08-30 — AFFECT-1 : l'affectation par voie (PR #122)

Armelin, le 30/08 : « fais l'affectation par voie ».

- **CHAQUE FILE PORTE SES FLÈCHES, et celles qui servent restent en clair.**
  C'est le panneau des GPS du commerce — et cette fois la donnée le permet.
- **TROISIÈME NOTE PRISE EN DÉFAUT DANS LA JOURNÉE, MÊME ERREUR.** Il était
  écrit qu'« il n'existe pas de `turn:lanes` ici ». Vrai du service
  d'itinéraire, faux d'OpenStreetMap, où c'est l'étiquette standard. Relevé :
  503 chemins dans Paris intra-muros, 30 le long d'un trajet de 16,5 km, et
  5 manœuvres sur 17 (29 %) avec une affectation à moins de 60 m.
- **PLUSIEURS VOIES PEUVENT SERVIR**, ce que la déduction ne savait pas
  faire : là où VOIE-1 disait « la plus à gauche », le marquage dit « les
  deux premières ».
- **UNE CASE VIDE VAUT « TOUT DROIT », ET SEULEMENT POUR TOUT DROIT.** Sur le
  périphérique, `|||slight_right|slight_right` se lit « trois voies qui
  continuent, deux qui sortent » : une voie qui tourne est fléchée, une voie
  qui continue ne l'est pas toujours. Pour un virage, une case vide ne dit
  rien — on ne montre alors rien.
- **ON REGROUPE PAR CÔTÉ, PAS PAR MOT EXACT** : le moteur dit « tournez à
  droite » là où OSM peint `slight_right`.
- **LE SENS COMPTE, ET C'EST LE PIÈGE** : sur une route à double sens,
  prendre `turn:lanes:forward` au lieu de `:backward` afficherait les voies
  du trafic d'en face — pire qu'un écran vide. On compare notre cap au sien.
- **DEUX NIVEAUX, JAMAIS MÉLANGÉS** : sans affectation — sept fois sur dix —
  on retombe sur le conseil de placement de VOIE-1, qui DÉDUIT un côté et
  n'éclaire qu'une voie. L'un est relevé, l'autre déduit.
- **AUCUN APPEL DE PLUS** : `turn:lanes` et ses deux variantes de sens
  entrent dans la même requête Overpass que tout le reste du corridor.

Tests : 22 unitaires (découpage du format, familles de mouvements, cases
vides, sens de parcours, chevauchement de tronçons), 6 E2E dont deux sur le
repli. 777 unitaires, 245 E2E.

## [0.93.0] — 2026-08-30 — ROND-1 : le schéma de rond-point (PR #121)

Armelin, le 29/08 : « pourquoi pas afficher des schémas complexes pour
indiquer un rond-point » ; le 30/08 : « fais le schéma de rond-point ».

- **UN SCHÉMA DESSINÉ AUX VRAIS ANGLES**, pas choisi dans une bibliothèque
  d'images : l'anneau, l'entrée en bas, les branches à leur position réelle,
  notre sortie fléchée et son rang au centre. Un dessin générique mentirait
  sur la forme du carrefour — qui est justement ce qu'on cherche à
  reconnaître en arrivant dessus.
- **IL REMPLACE CE QUE DIT LE MOTEUR, il ne s'y ajoute pas.** L'instruction
  devient « Prenez la 2e sortie » et la flèche de manœuvre s'efface : laisser
  « tournez à droite » à côté du schéma serait se contredire à l'écran.
- **LE MOTEUR NE SAIT TOUJOURS RIEN DES GIRATOIRES, revérifié sur les DEUX.**
  osrm et valhalla traversant le même giratoire de Chartres : neuf étapes
  d'un côté, sept de l'autre, aucune ne le nomme. Tout vient donc de l'anneau
  `junction=roundabout` d'OpenStreetMap et de NOTRE TRACÉ — l'entrée, la
  sortie, le sens de rotation (mesuré, pas présumé : un anneau mal numérisé
  compte quand même juste) et le rang.
- **DEUX CHAUSSÉES D'UNE MÊME ROUTE COMPTENT POUR UNE SORTIE.** Les compter
  deux fois décalerait tous les rangs suivants — l'usager sortirait une
  sortie trop tôt.
- **QUAND LA GÉOMÉTRIE NE TRANCHE PAS, ON NE COMPTE PAS.** Sans branche
  correspondante, le schéma se dessine quand même (l'anneau et notre sortie
  restent vrais) mais n'annonce aucun rang.
- **AUCUN APPEL DE PLUS** : les branches voyagent dans la même requête
  Overpass que les limites, les sorties et les destinations — le service
  accepte plusieurs `out` dans une requête (0,45 s, 18 Ko mesurés).
- **DEUX DÉFAUTS VUS SUR CAPTURE, PAS DÉDUITS** : la première sortie partait
  à GAUCHE (repère en miroir), et le schéma tombait à la ligne au lieu de
  prendre la place de la flèche.
- **CE QUI SE LIT EST PLUS COURT QUE CE QUI SE DIT** : « Prenez la 1re
  sortie » à l'écran (la version longue faisait passer le cartouche de route
  à la ligne), la phrase entière pour le lecteur d'écran.

Tests : 18 unitaires sur la géométrie — l'ordre des sorties en conduite à
droite (à droite = 1re, tout droit = 2e, à gauche = 3e), la mesure du sens,
la fusion des chaussées, le refus de compter — et 6 E2E dont un qui vérifie
que la sortie part bien vers la droite. 755 unitaires, 239 E2E.

## [0.92.0] — 2026-08-30 — SORTIE-1 : le numéro de sortie et la destination (PR #120)

Armelin, le 30/08, après avoir lu le tableau de ce qui manquait : « fais le
numéro de sortie et la destination. »

- **LE PANNEAU PORTE « SORTIE 14 » ET LES VILLES DESSERVIES.** « Lyon · Évry
  · Fontainebleau », comme sur la tôle.
- **UNE MESURE EN CORRIGE UNE AUTRE, POUR LA DEUXIÈME FOIS DANS LA JOURNÉE.**
  Il était écrit que ces deux données étaient « absentes ». C'était vrai du
  service d'itinéraire, et faux d'OpenStreetMap — que ce projet consomme
  déjà pour les limites de vitesse. La note avait cherché la donnée là où
  elle n'était pas. Relevé le 30/08 sur un corridor Paris → Melun : 18 nœuds
  de sortie numérotés sur 46, et 82 bretelles annonçant leurs villes.
- **DEUX OBJETS, DEUX LECTURES.** Le numéro est le `ref` du nœud de
  divergence, POSÉ sur la manœuvre (fenêtre symétrique de 150 m) ; les
  villes sont l'étiquette `destination` de la bretelle, qui COMMENCE sur la
  manœuvre (fenêtre vers l'avant).
- **TROIS VILLES AU PLUS.** Les bretelles en annoncent jusqu'à six ; un
  panneau réel en aligne trois ou quatre. Les trois premières sont les plus
  structurantes — c'est l'ordre du panneau qu'OpenStreetMap reprend.
- **À DÉFAUT DE VILLES, LE NOM DE LA SORTIE** : « Châtillon-la-Borde » dit
  où l'on va, et vaut mieux que le vide.
- **LA COUVERTURE EST PARTIELLE, ET L'APPLICATION SE TAIT.** Un numéro
  absent n'est pas un numéro faux : c'est un panneau qui n'en porte pas.
- **UN SEUL APPEL OVERPASS POUR TOUT LE CORRIDOR** (nouveau
  `lib/corridor.ts`) : limites de vitesse, sorties et destinations vivent
  toutes dans OpenStreetMap le long du même tracé. Les demander séparément
  ferait deux requêtes de vingt secondes à un service tenu par des
  bénévoles — ce que le CLAUDE.md interdit.
- **`nat_ref` ÉCARTÉ APRÈS VÉRIFICATION** : présent sur 82 % des bretelles,
  il ressemble à un numéro mais n'en est pas un (`89A901905CD_1D`).
- **UN DÉFAUT TROUVÉ PAR UN TEST** : un `null` dans la réponse d'Overpass
  faisait tomber le relevé entier. La donnée vient d'un service ; elle ne
  doit jamais lever.

Tests : 19 unitaires (couture des deux objets, refus d'un `ref` qui n'est pas
un numéro, coupe à trois villes, fenêtres, requête unique, tri de la
réponse), 6 E2E dont deux qui vérifient qu'Overpass n'est appelé QU'UNE FOIS
et que la requête demande bien les trois relevés. 737 unitaires, 233 E2E.

## [0.91.0] — 2026-08-30 — EURO-1 : le cartouche vert européen (PR #119)

Le dernier cartouche de l'IISR que la donnée permettait, et qui attendait
depuis PAN-1 : le type E41, vert à chiffres blancs.

- **IL S'AJOUTE AU CARTOUCHE NATIONAL, il ne le remplace pas.** Sur l'A6 on
  lit « A6 » en rouge ET « E15 » en vert, comme sur la route.
- **UN TRONÇON PEUT EN PORTER DEUX.** Le service rend « E15/E50 » (valeur
  réelle, relevée le 30/08) : ce sont deux cartouches, pas un. Deux au plus
  s'affichent — le panneau fait trois cents pixels et porte déjà
  l'instruction, qui est vitale.
- **AUCUN APPEL DE PLUS.** Le numéro voyage dans la MÊME requête que le
  nombre de voies : le service accepte dix attributs, et chaque requête
  coûte seize secondes au service public. Deux coutures, un seul appel.
- **IL SE LIT LÀ OÙ L'ON VA**, comme l'écusson national qu'il accompagne :
  les relevés sont consultés cinquante mètres après la manœuvre — de quoi
  être sur le tronçon suivant sans dépasser le premier.
- **UN TRONÇON SANS NOMBRE DE VOIES N'EST PLUS JETÉ.** Il peut porter le
  numéro européen, et le refuser pour un champ absent perdait l'autre. Zéro
  veut dire « je ne sais pas » : la couture des voies le refuse, celle des
  numéros n'en a pas besoin.

Tests : 12 unitaires de plus (couture européenne, lecture, URL de la seconde
requête, relecture défensive de la réponse), 3 E2E (deux cartouches verts
mesurés à la couleur calculée, absence sans donnée, libellé lu). 718
unitaires, 227 E2E.

## [0.90.0] — 2026-08-30 — VOIE-1 : la chaussée, et où s'y placer (PR #118)

Armelin, le 29/08 : « des flèches pour préciser où se placer sur la chaussée
pour tourner à une intersection ou pour indiquer où se situer pour sortir
d'une autoroute » ; puis, le 30/08, après la mesure : « fais les flèches de
voies avec les deux itinéraires. »

- **LES FILES DE LA CHAUSSÉE, SOUS L'INSTRUCTION, ET CELLE OÙ SE METTRE EN
  CLAIR.** Trois voies sur autoroute, la droite éclairée pour une sortie à
  droite ; deux voies sur départementale, la gauche éclairée pour un virage
  à gauche.
- **CE N'EST PAS LE PANNEAU D'AFFECTATION PAR VOIE des GPS du commerce, et
  l'écart est de fond.** La donnée dit COMBIEN de voies porte la chaussée,
  jamais ce que chaque voie autorise — il n'existe pas de `turn:lanes` ici.
  Le côté est donc DÉDUIT de la manœuvre (on sort à droite par la droite),
  et le libellé lu à voix haute le dit. UNE SEULE file s'éclaire, la plus
  extérieure : en éclairer deux laisserait croire à une affectation que la
  donnée ne porte pas.
- **QUATRE CONDITIONS, AUCUNE DÉCORATIVE.** Rien ne s'affiche si la manœuvre
  n'a pas de côté (tout droit, rond-point), si elle est à plus de 900 m, si
  la chaussée n'a qu'une voie, ou si l'on ne connaît pas leur nombre.
- **DEUX ITINÉRAIRES, ET UNE COUTURE FONDÉE SUR UNE MESURE.** Le guidage
  reste sur la ressource des manœuvres ; une seconde requête part sur celle
  des attributs après le démarrage (16,7 s et 658 Ko sur un Paris-Lyon —
  d'où l'arrière-plan, comme les limites cartographiées). Les tronçons sont
  recousus par projection sur le tracé suivi : les deux moteurs rendent le
  MÊME trajet (466 km de part et d'autre, écart médian NUL, 98,1 % des
  points sous 60 m). Les 1,9 % restants sont JETÉS, pas approchés — un
  nombre de voies pris sur la chaussée d'en face serait un mensonge.
- **L'ÉCHEC DE LA SECONDE REQUÊTE EST BÉNIN** : sans elle, le suivi est
  celui d'avant. Un parcours le vérifie.
- **UNE COLLISION DE CLASSE ÉVITÉE DE JUSTESSE.** Le premier jet nommait les
  barres `.bg-voie` — nom déjà porté par le nom de rue de la barre du bas.
  Un parcours a compté QUATRE barres sur une chaussée à trois. Renommé en
  chaussée et files. C'est la deuxième collision de ce genre en deux jours.
- **LES 18 PANNEAUX ENGENDRÉS PAR GPT-6** (fournis par Armelin) sont rangés
  dans docs/panneaux/ et VÉRIFIÉS fichier par fichier : six couleurs en
  tout, exactement celles de la règle, zone de dessin et listel conformes,
  texte resté du texte. Ils illustrent, ils ne sont pas chargés par
  l'application — le panneau affiché reste du CSS.

Tests : 13 unitaires sur la couture et les refus, 6 E2E dont un qui vérifie
que les DEUX ressources sont interrogées, chacune pour ce qu'elle sait, et
que la lourde ne part qu'une fois. 706 unitaires, 224 E2E.

## [0.89.0] — 2026-08-30 — PAN-1 : de vrais panneaux de direction (PR #117)

Armelin, le 30/08 : « dans les rectangles annonçant les directions, ce serait
bien que les cartouches s'affichent sous forme de vrais panneaux
d'autoroute. »

- **LA RÈGLE OFFICIELLE, PAS UN GOÛT.** L'IISR (arrêté du 24 novembre 1967,
  cinquième partie) a été relevée avant d'écrire une ligne : fond BLEU sur
  autoroute, VERT sur les grandes liaisons, BLANC ailleurs — le JAUNE étant
  réservé au temporaire, on ne s'en sert pas. Et la règle d'encre, qui se
  code : fond bleu ou vert, inscriptions ET listels blancs ; fond blanc,
  tout en noir. La flèche et la distance sont des inscriptions : elles la
  suivent aussi.
- **LE CARTOUCHE DE NUMÉROTATION A SA PROPRE COULEUR**, et ce n'est pas
  celle du panneau : ROUGE sur autoroute et nationale (type E42), JAUNE
  chiffres noirs sur départementale (E43). C'est ce qu'on lit sur la route.
- **LE LISTEL EST UN FILET EN RETRAIT, pas une bordure.** Dessiné en ombre
  intérieure : collé à l'arête, il ne ressemblait à rien.
- **CE QUE ÇA CHANGE POUR LES DÉPARTEMENTALES.** L'orange demandé le 29/08
  n'existe pas dans la signalisation française : une départementale se
  signale sur fond BLANC, et c'est son cartouche qui est jaune. Le jaune
  reste donc à l'écran, là où il est réglementaire. Revenir à l'orange est
  une ligne de CSS — mais ce ne serait plus un vrai panneau.
- **LES COULEURS NE SUIVENT PAS LE THÈME SOMBRE**, seules de toute
  l'application : sur la route, un panneau est rétroréfléchissant — la nuit
  il est plus lumineux, pas moins. Un parcours le vérifie.
- **UNE MESURE EN CORRIGE UNE AUTRE.** Il était écrit que « aucun champ de
  voies n'existe » : c'était vrai de la réponse, faux du service. Le
  catalogue liste `nombre_de_voies`, `cpx_classement_administratif` et
  `cpx_numero_route_europeenne` — mais sur la ressource `bdtopo-pgr`, qui ne
  rend AUCUNE instruction de manœuvre (mesuré : 203 tronçons, zéro
  instruction). On ne bascule donc pas ; le cartouche vert européen et le
  découpage « E15/E50 » attendent, prêts. Tout est dans docs/apis.md.
- **DOCUMENT NOUVEAU : docs/panneaux.md** — la règle, ce qui manque et
  pourquoi, et le prompt à donner à GPT-6 pour des planches d'illustration.

Tests : 9 unitaires sur la règle (fond, encre, cartouche, découpage
européen), 6 E2E qui mesurent la couleur CALCULÉE des quatre classes, de la
flèche, de la distance et du thème sombre. 693 unitaires, 218 E2E.

## [0.88.0] — 2026-08-30 — BIS-1 : l'itinéraire bis (PR #116)

Armelin, le 30/08 : « quand on est en mode navigation et qu'on a un obstacle
ou une route fermée non prévue, ce serait bien d'avoir dans la barre d'état
une icône pour calculer automatiquement un itinéraire bis avant d'arriver à
l'obstacle. »

- **UNE ICÔNE DANS LA BARRE, ET UNE RÉPONSE EN CLAIR.** Un bouton en forme
  de bifurcation, dans les commandes de la barre de suivi. Il répond sur sa
  propre ligne : « Itinéraire bis : sortie dans 2,7 km, 4 h 10 jusqu'à
  l'arrivée » — la sortie est dite, car c'est elle qui permet de décider.
- **CE QU'IL NE PROMET PAS, ET POURQUOI.** Le service public d'itinéraire
  n'a AUCUN paramètre « éviter ce tronçon » (capacités relevées le 21/08,
  reconfirmées le 28/08) : on ne peut pas lui dire où est l'obstacle. Le
  bouton ne prétend donc pas l'éviter — il cherche une route qui QUITTE
  celle-ci dans les six kilomètres.
- **QUATRE CALCULS RÉELS, PUIS UNE MESURE.** Chacun passe par un point posé
  de côté — 2,5 km et 5 km, à gauche et à droite : le moteur accroche ce
  point à la route la plus proche, ce qui force un vrai détour. On mesure
  ensuite, sur les tracés rendus, lequel s'écarte le plus tôt du tracé
  actuel ; à sortie comparable (500 m près), le plus rapide gagne.
- **IL REFUSE PLUTÔT QUE DE MENTIR.** Si aucun candidat ne s'écarte —
  vallée unique, île, route littorale — il le DIT : « toutes les routes
  essayées repassent par ici ». Un « bis » qui ramène dans l'obstacle en
  promettant de l'éviter serait pire que pas de bis du tout.
- **L'ADOPTION PASSE PAR LE CHEMIN ORDINAIRE.** Le point latéral devient une
  étape et le calcul repart de la position : plan de recharge, feuille de
  route et reprise du suivi se refont seuls, sans second chemin à maintenir.

Tests : 15 unitaires sur la logique pure (point latéral, divergence mesurée,
troncature, tracé devant soi, choix et refus), 3 E2E (une route qui s'écarte,
une qui repasse par ici, un service muet). 684 unitaires, 212 E2E.

## [0.87.0] — 2026-08-30 — CAT-1 : le catalogue se cherche et se replie (PR #115)

Armelin, le 30/08 : « le choix des véhicules est trop long à scroller quand il
y a trop de véhicules électriques dans la liste. Il faudrait les replier par
marque […] on clique sur une marque pour déplier et voir les modèles
existants, et ajouter une barre de recherche pour un modèle ou une marque
spécifique. »

- **TRENTE-DEUX MARQUES REPLIÉES, PLUS CENT TRENTE-SEPT MODÈLES À LA FILE.**
  La liste s'ouvre sur les seules marques ; on déplie la sienne, et elle
  seule. Ce qui se déroulait sur plusieurs écrans tient désormais dans un.
- **UNE BARRE DE RECHERCHE, ET DEUX RÉPONSES SELON CE QU'ON CHERCHE.**
  Chercher une MARQUE la rend entière et dépliée — l'avoir nommée, c'est
  avoir demandé à voir ses modèles. Chercher un MODÈLE ne rend que les
  modèles qui correspondent. Accents et majuscules sont ignorés : « zoe »,
  « ZOÉ » et « Zoe » trouvent la même voiture. Une recherche vide le DIT et
  laisse la saisie à la main — le catalogue propose, il ne barre pas.
- **CHOISIR NE REFERME PLUS LA MARQUE.** Le premier jet redessinait la liste
  après le choix, ce qui refermait la marque sous le doigt de l'usager.
  Seul le modèle choisi change d'état désormais, et il se marque comme tel.
- **LA LISTE ENTIÈRE VIT DANS UNE BOÎTE FERMÉE, la recherche au-dessus
  reste toujours visible.** Le premier jet posait les trente-deux marques à
  même le formulaire : elles repoussaient le choix du repère à 1 500 px,
  hors de vue à l'ouverture — ce que FEN-6 interdit. Lui donner un ascenseur
  propre était l'autre issue, et FEN-6 l'interdit aussi (« deux ascenseurs,
  un dans l'autre »). La CI l'a attrapé : le parcours FEN-6 existait déjà.
  La boîte s'ouvre d'elle-même dès la première lettre tapée.
- **LE <select> RESTE, MASQUÉ À L'ŒIL SEULEMENT.** Il porte le nom
  accessible, la navigation clavier native et l'état choisi : un lecteur
  d'écran y retrouve la liste entière. Les marques repliées sont sa peau,
  pas son remplacement — un E2E le vérifie explicitement.

Tests : 5 unitaires sur la recherche pure (`chercherModeles`), 5 E2E sur le
repli, l'ouverture par la recherche, la recherche par marque, la recherche
par modèle et la recherche infructueuse. 669 unitaires, 209 E2E.

## [0.86.0] — 2026-08-30 — PLAN-1 : le plan reste le vôtre (PR #114)

Six retours d'Armelin du 30/08 au soir, tous sur ce que le plan et la barre
racontent.

- **UN ARRÊT AJOUTÉ NE FAIT PLUS SAUTER LES SUIVANTS.** « Je ne veux pas de
  recalcul automatique si j'ajoute une borne entre deux arrêts par souci de
  commodité. » Ajouter est désormais une COMMODITÉ : la borne s'insère à son
  kilomètre comme arrêt de courtoisie — zéro kilowattheure, zéro minute, ce
  qu'elle est — et le plan calculé ne bouge pas. RETIRER, lui, refait le
  plan : une borne écartée change ce qui est atteignable. Un bouton
  « Recalculer les arrêts en gardant les miens » rend la main au calcul
  quand on le veut.
- **PLUS DE DERNIER ARRÊT D'UNE MINUTE.** Le calcul est glouton : à chaque
  borne il charge JUSTE ce qu'il faut, ce qui donne parfois un dernier arrêt
  dérisoire. On écarte alors cette borne et l'on refait le plan — privé
  d'elle, le calcul charge davantage à l'arrêt d'avant. Si ce second plan
  échoue ou coûte plus d'arrêts, on garde le premier : une minute vaut mieux
  qu'un refus.
- **« ARRIVÉE », PAS « AVEC CHARGES ».** « Je ne sais pas s'il s'agit du
  temps restant ou de l'heure d'arrivée. » Un libellé qui qualifie le CALCUL
  laisse douter de ce que le nombre EST.
- **LES ARRÊTS PASSENT DEVANT LES LIEUX D'EXCEPTION.** C'était STRUCTUREL :
  les lieux étaient des marqueurs du DOM, posés au-dessus du canevas, quand
  les arrêts sont peints DANS le canevas — aucun z-index ne pouvait les
  départager. Les lieux deviennent un calque de carte, inséré sous la
  pastille des arrêts.
- **LE TEMPS AUTANT QUE LES KILOMÈTRES** avant la prochaine borne, dans la
  barre dépliée.
- **UN SEUL CHAMP DE RECHERCHE** pour le réseau ET le nom de station. Les
  deux cherchaient bien deux choses différentes — l'exploitant, le site —
  mais rien ne le disait et l'un paraissait mort. Fondus : on tape
  « McDonald », la liste des réseaux se réduit à ceux qui en ont, et la
  carte ne montre plus que ces stations-là.

664 tests unitaires (+3), 203 parcours E2E (+1).

## [0.85.0] — 2026-08-30 — PEAGE-1 : le coût des péages, là où la donnée existe (PR #113)

« Est-ce possible d'afficher une estimation du coût en péage sur chaque
tronçon avant de choisir d'éviter les autoroutes ? » (Armelin, 30/08). Oui —
sur un seul réseau, et c'est dit.

- **Le relevé des gares porte maintenant un PRIX** : total, tronçon par
  tronçon, classe 1 (voiture particulière).
- **Grille AREA seulement**, engendrée en index de 16 Ko et chargée à la
  demande : A41, A43, A48, A49, A51 nord.
- **CE QU'ON NE SAIT PAS CHIFFRER EST NOMMÉ, gare par gare.** Un total
  partiel présenté comme un total serait pire que pas d'estimation : c'est
  sur lui qu'on déciderait d'éviter l'autoroute.
- **APRR ÉCARTÉ, MESURE À L'APPUI** : son fichier est corrompu à la source —
  6 911 « gares de sortie » distinctes pour environ 200 gares réelles. Une
  reconstruction a été tentée ET REJETÉE : la structure du fichier permettait
  de la vérifier, et elle ne rend que 10 738 paires distinctes sur 18 915
  attendues. Vinci, Sanef, SAPN et ATMB ne publient rien. Tout est consigné
  dans docs/apis.md.

661 tests unitaires (+11), 204 parcours E2E (+1).
## [0.84.0] — 2026-08-30 — ITI-3 : trois itinéraires A, B, C (PR #112)

« Quand je planifie un itinéraire, je souhaite avoir un itinéraire A, B et
C pour voir les routes alternatives empruntées » (Armelin, 30/08).

- **TROIS ITINÉRAIRES RÉELS**, pas trois sorties d'un même optimiseur : le
  service public n'expose aucun paramètre « alternatives » (mesuré en
  PR #6, reconfirmé le 29/08). On lui pose donc TROIS QUESTIONS
  différentes — le plus rapide (A), le plus court (B), sans autoroute (C) —
  ce qui est plus honnête qu'un classement inventé, et souvent plus utile :
  on voit ce que chaque consigne coûte.
- **Trois appels EN PARALLÈLE** : l'attente est celle de la plus lente, pas
  leur somme. Un échec isolé ne perd pas les autres — la variante qui ne se
  calcule pas est NOMMÉE, les deux autres restent.
- **On les VOIT** : les trois tracés se posent sur la carte en trait fin
  pointillé, sous le tracé principal.
- **On en PREND une** : chaque bloc porte son bouton, qui applique la
  consigne et relance le calcul — plan de recharge compris.
- Le classement se lit d'un coup : « la plus rapide » et « la plus courte »
  sont désignées, et ce ne sont pas toujours les mêmes. Avec un véhicule
  renseigné, le total compté est ROUTE + CHARGES : le plus rapide sur la
  route peut perdre en tout s'il oblige à un arrêt de plus.

645 tests unitaires, 200 parcours E2E.
## [0.83.0] — 2026-08-30 — ZOOM-1 : la carte se rapproche à l'intersection (PR #111)

« Est-ce que l'algorithme peut effectuer automatiquement un zoom lors de
l'arrivée à une intersection […] pour revenir ensuite à la vue initiale
quand l'obstacle est passé ? » (Armelin, 30/08). Oui.

- **À 260 m d'un virage, la carte passe au zoom 17,2** — de quoi voir les
  voies et l'amorce des rues qui partent, sans perdre d'où l'on vient.
- **C'est la VUE D'AVANT qui revient**, pas une valeur par défaut : le zoom
  trouvé en entrant dans l'approche est gardé et rendu en sortant. Le
  réglage que l'usager vient de poser lui appartient.
- **DEUX SEUILS, ET C'EST NÉCESSAIRE** : on entre à 260 m, on ne ressort
  qu'au-delà de 420. Avec un seuil unique, l'imprécision du récepteur
  autour de la limite ferait entrer et sortir la carte plusieurs fois par
  seconde — un battement insupportable au volant. Un test rejoue exactement
  cette suite de mesures tremblantes.
- **Seules les vraies manœuvres comptent** : virages, ronds-points,
  arrivée. « Tout droit » n'en est pas une — zoomer pour une ligne droite
  ferait respirer la carte sans raison.

650 tests unitaires (+5), 203 parcours E2E (+1).

## [0.82.0] — 2026-08-30 — NAV-4 : la barre dit qu'elle s'ouvre, et se tait de loin (PR #109)

Deux retours d'Armelin du 30/08 sur la barre de suivi.

- **RIEN NE DISAIT QU'ON POUVAIT LA DÉPLIER.** « Il n'y a aucune indication
  visuelle laissant penser à l'utilisateur qu'il peut appuyer sur la barre
  d'état ou la scroller pour avoir des informations complémentaires. » Une
  poignée — la même que les feuilles basses — et un chevron qui pivote :
  deux signes que tout le monde a déjà vus.
- **TRAVAUX ET RECHARGE S'ANNONCENT À DIX KILOMÈTRES**, plus à cinquante.
  Une barre qui prévient une demi-heure à l'avance occupe l'écran pour
  rien ; à dix kilomètres, elle prévient au moment où l'on peut encore
  décider. RIEN N'EST PERDU : dépliée, la barre reprend sa portée de
  cinquante kilomètres — et rejoue le dernier fixe pour répondre TOUT DE
  SUITE, sans quoi le geste n'aurait d'effet qu'à la position suivante
  (donc jamais, à l'arrêt ou dans un tunnel).

645 tests unitaires, 197 parcours E2E (+1).

## [0.81.0] — 2026-08-30 — MOB-1 : plus rien ne se recouvre en bas d'écran (PR #108)

Quatre chevauchements relevés sur capture par Armelin le 30/08.

- **Le rond de vitesse GPS couvrait l'échelle.** Les deux vivent en bas à
  gauche : le rond monte d'une hauteur d'échelle, MESURÉE (elle dépend de
  la police et du fuseau) comme l'en-tête et l'attribution. La barre
  d'échelle n'est pas décorative : c'est elle qui donne le sens des
  distances qu'on lit.
- **Les trois chiffres s'enroulaient sur deux lignes**, et c'est l'heure
  d'arrivée qui disparaissait de la vue. Trois colonnes égales qui cèdent
  avant le texte, et « charges comprises » devient « avec charges » sous
  l'heure — le détail complet reste dans la phrase lue par les lecteurs
  d'écran.
- **La barre du trajet se posait sur « Recentrer ».** Elle lui laisse la
  place, qu'il soit là ou non : une barre qui saute quand un bouton paraît
  serait pire que le chevauchement.
- **Les liens légaux ont rejoint la bulle du « i »**, avec l'attribution
  IGN — c'est leur place. Le pied de page autonome s'efface dès que la
  carte est là, et RESTE dans le HTML pour qui n'a pas JavaScript : les
  mentions légales ne sont pas négociables. Sur téléphone la bulle part
  REPLIÉE (390 px de large ne portent pas quatre liens plus une source) ;
  sur grand écran on n'y touche pas — l'attribution de la Géoplateforme est
  la contrepartie de la licence, pas un ornement qu'on range parce qu'il
  gêne.

645 tests unitaires, 195 parcours E2E.
## [0.80.0] — 2026-08-30 — MEM-1 : ce qui était réglé se souvient (PR #107)

Trois oublis signalés par Armelin le 30/08, trois causes différentes.

- **Le véhicule oubliait masse et bridages thermiques.** « Je dois les
  saisir à chaque fois. » Ils ÉTAIENT écrits — l'enregistrement porte le
  véhicule entier — mais la relecture reconstruisait l'objet CHAMP PAR
  CHAMP et en oubliait trois. Un objet reconstruit à la main perd ce qu'on
  ajoute ailleurs : les trois manquants sont relus, et un parcours les
  nomme pour que l'oubli ne se refasse pas.
- **Les réglages d'arrêt ne survivaient pas au trajet.** Ils décrivent une
  MANIÈRE DE ROULER (charge voulue à l'arrivée, réserve, plafond, pauses,
  détour des lieux), pas un trajet : ils se gardent désormais sous une clé
  commune. AU PASSAGE, UN DÉFAUT PLUS PROFOND : la classe
  `recharge-reserve` nommait DEUX choses sans rapport — le `<select>` du
  formulaire et un paragraphe d'explication. La relecture tombait sur le
  paragraphe, échouait silencieusement, et TOUS les réglages suivants
  restaient à leur défaut. Une classe ne nomme qu'une chose ; et la
  relecture vérifie maintenant le type de l'élément avant de l'écrire.
- **Les recherches « dans la vue » avaient l'air actives sans l'être.**
  « Les boutons Pharmacie, restaurants… ne fonctionnent pas », « quand je
  tape McDonald, il ne se passe rien ». Elles fonctionnaient : mais au zoom
  d'un trajet entier (mesuré : 6,1) il n'y a rien à interroger, et rien ne
  le disait tant qu'on n'avait pas cliqué. Les boutons et le champ sont
  désormais DÉSACTIVÉS sous le zoom 12, avec la raison écrite, et
  redeviennent vivants dès qu'on se rapproche — sans recharger.

645 tests unitaires, 200 parcours E2E (+3).

## [0.79.0] — 2026-08-29 — FEN-6 : un seul ascenseur, un repère qu'on trouve, une attente qu'on voit (PR #106)

Trois retours d'Armelin du 29/08 au soir :

- **UN SEUL ASCENSEUR PAR FENÊTRE.** « La fenêtre s'ouvre avec une double
  barre d'ascenseur, ce qui n'est pas joli ni ergonomique » — mesuré :
  `.iti-corps` 574/648 ET `.veh-corps` 567/860. Le plafond du rail était
  écrit en descendance libre : il attrapait aussi les panneaux nichés DANS
  une page. Il ne désigne plus que le volet porté par le rail.
- **LE CHOIX DU REPÈRE VIENT EN TÊTE** de « Mon véhicule ». « Il faut
  scroller tout en bas pour voir apparaître la personnalisation du repère ;
  si l'utilisateur ne scrolle pas, impossible de savoir que l'option
  existe. » Un réglage qu'on ne trouve pas n'existe pas.
- **L'ATTENTE DES LIEUX D'EXCEPTION SE VOIT.** « Il y a un recalcul en
  arrière-plan, mais rien affiché à l'écran […] l'utilisateur peut quitter
  la fenêtre avant même que le résultat ne s'affiche. » Le message existait
  — mais il n'avait pas le temps d'être PEINT : au deuxième passage le
  fichier vient du cache, l'attente réseau est nulle, et le calcul des
  détours (14 350 monuments contre la polyligne) bloque le fil principal
  sans qu'un seul rendu ait eu lieu. Deux trames sont désormais rendues
  avant le calcul, et un point qui bat accompagne la phrase : un texte seul
  peut passer pour un résultat.

645 tests unitaires, 197 parcours E2E (+1).

## [0.78.0] — 2026-08-29 — NAV-3 : la barre de suivi réduite à ce qu'on lit en roulant (PR #105)

Armelin, le 29/08 : « la barre de navigation en bas sur mobile est beaucoup
trop grande et les informations les plus indispensables sont écrites en trop
petit […] les seules informations qui doivent apparaître pendant la
navigation, c'est : le nombre de kilomètres restants, le temps restant,
l'heure d'arrivée estimée, un bouton pour arrêter ».

- **TROIS CHIFFRES, EN GRAND** (22 px au lieu de 13, chacun sous son
  libellé) : ce qui reste, le temps de route, l'heure d'arrivée. La phrase
  complète demeure pour qui écoute la page — masquée à l'œil, jamais
  retirée de l'arbre d'accessibilité.
- **UNE CROIX ROUGE** de 48 px remplace le bouton « Arrêter le suivi » : on
  la cherche parfois dans l'urgence.
- **LE RESTE SE DÉPLIE**, par les deux gestes qu'Armelin a décrits : un
  appui sur la barre, ou un glissement vers le haut. Le bouton « Réduire »
  disparaît — la barre EST repliée, ce qui était son intention.
- **DES ICÔNES À LA PLACE DES PHRASES** : la boussole « en mode pressoir »
  (son dessin change avec les trois états : cap, nord, libre), la vue
  inclinée ou à plat, le copilote. Le nom accessible porte l'état en toutes
  lettres — l'icône parle à l'œil, la phrase à qui écoute.
- **LES BOUTONS + ET − DISPARAISSENT** : « ils n'ont pas leur place sur un
  écran tactile où tout le monde zoome avec les doigts ». Ils coûtaient
  aussi le chevauchement signalé. La boussole reste : aucun geste ne la
  remplace, et c'est elle qui redresse une carte tournée par erreur.
- **LA BARRE DU TRAJET NE COUPE PLUS RIEN** : les commandes de vue et
  l'attribution IGN s'écartent de sa largeur (mesuré : 346 contre 354).
- Le picto de vue inclinée a été refait après capture — le premier se
  lisait « A » à vingt-deux pixels. Et les pictos portent désormais leur
  nom en classe : un bouton pressoir doit dire LEQUEL il affiche.

645 tests unitaires, 196 parcours E2E.

## [0.77.0] — 2026-08-29 — GUID-3 : le guidage avait une manœuvre de retard (PR #104)

Armelin, au volant le 29/08, captures à l'appui : « le GPS confond sa gauche
et sa droite pendant la navigation ». Il ne les confondait pas : IL AVAIT UN
TOUR DE RETARD — et c'est le défaut le plus grave trouvé jusqu'ici.

- **CE QUI ARRIVE, PAS CE QU'ON VIENT DE FAIRE.** Le service rend
  l'instruction du DÉBUT de chaque étape et la longueur qui SUIT (vérifié
  sur une réponse réelle : `depart` puis 30 m, `turn sharp left` puis 46 m,
  `turn right` puis 205 m…). Le bandeau affichait l'instruction de l'étape
  COURANTE — donc la manœuvre déjà exécutée — avec la distance de la
  PROCHAINE : « tournez à droite dans 200 m » quand la route tournait à
  gauche. C'est désormais la manœuvre à venir qui s'affiche, et six tests
  unitaires figent ce contrat.
- **DEUX VOIES, QUI NE SONT PAS LA MÊME** : le cartouche annonce la voie où
  l'on VA (avec son écusson et sa couleur), la barre du bas nomme celle où
  l'on EST. Les confondre revenait à écrire le nom de la rue qu'on quitte
  au-dessus de la flèche qui en sort.

Et le recalcul automatique, « trop tardif » (rond-point fait en entier sans
réaction) :

- **Le seuil hors-route descend de 150 m à 80 m.** À 150, on a le temps de
  prendre une rue entière. 80 reste au-dessus du tremblement d'un récepteur
  en rue encaissée (30 à 50 m) : on n'annonce pas « vous avez quitté
  l'itinéraire » à quelqu'un qui roule droit.
- **Quatre secondes de constat au lieu de huit, quinze de repos au lieu de
  trente.**
- **LE DEMI-TOUR EST VU** : après un tour de rond-point on repart sur la
  même route, à deux mètres du tracé — l'écart ne voit rien, mais
  l'avancement RECULE. Cent cinquante mètres de recul ne sont pas du bruit :
  le trajet se refait depuis la position, et le bandeau le dit.

645 tests unitaires (+11), 196 parcours E2E.

## [0.76.0] — 2026-08-29 — FEN-5 : la fenêtre se pose AU CENTRE (PR #103)

« La colorimétrie est revenue mais je n'ai toujours pas de fenêtre
flottante » (Armelin, 29/08). Il avait raison : FEN-4 avait bien décroché
la page de sa colonne… pour la reposer douze pixels plus loin, au même
endroit qu'avant. Une fenêtre ancrée là où le tiroir se trouvait RESTE un
tiroir à l'œil, quels que soient son rayon et son ombre.

- **La page se pose au centre de l'écran**, sur la carte voilée, 460 px de
  large, avec une ombre qui porte plus loin (une fenêtre posée au milieu
  flotte plus haut qu'un panneau adossé à un bord) et cent vingt
  millisecondes d'arrivée — coupées pour qui a demandé moins de mouvement.
- **Une fenêtre se ferme** : la tête de page porte désormais une croix à
  côté de la flèche. La flèche remonte d'une page, la croix congédie tout.
  C'est ce geste, autant que la position, qui fait lire une fenêtre.
- **DEUX FAMILLES DE PAGES, ET LA MESURE QUI LES A SÉPARÉES.** Posées au
  centre, TOUTES les pages devenaient des fenêtres franches — et douze
  parcours E2E se sont mis à échouer, tous pour la même raison : ils
  cliquent la CARTE pendant que la page est ouverte, et une fenêtre
  centrée recouvre exactement l'endroit qu'on vise. Ce n'était pas un
  défaut de test mais un usage réel : on coche un filtre de bornes POUR
  regarder la carte changer. Une page qui COMMANDE la carte (« Recharge et
  services », « Arrêts de recharge », et le menu des réglages) garde donc
  sa colonne — et son voile avec, puisque voiler la carte qu'on règle
  reviendrait à éteindre ce qu'on cherche à voir. Les autres (« Mon
  véhicule », « Options », « Feuille de route », « Partager », « Lieux
  d'exception ») se posent au centre.

634 tests unitaires, 196 parcours E2E.

## [0.75.1] — 2026-08-29 — FEN-4 : la fenêtre du bureau, et le voile qui la grisait (PR #102)

Armelin, le 29/08, sur ordinateur : « quand je clique sur les options
d'itinéraire, la fenêtre est grisée dans tous les menus et un éclairage qui
diminue, et je n'ai toujours pas les fenêtres flottantes ». DEUX défauts en
un seul symptôme :

- **Le voile se peignait PAR-DESSUS le panneau.** La montée du conteneur
  porteur — les conteneurs MapLibre sont des contextes d'empilement, le
  rang d'un volet reste enfermé dans le sien — ne vivait que dans le bloc
  téléphone. Sur grand écran, le voile (rang 9) recouvrait donc le panneau
  (rang 2) : la fenêtre se grisait elle-même. La règle vaut maintenant sur
  TOUS les écrans, et le parcours E2E compare les deux rangs.
- **FEN-2 n'avait détaché que le téléphone.** Au bureau, la page restait
  collée sous la pastille du rail, dans la colonne — un tiroir à coins
  arrondis. Elle s'en décroche : posée sur la carte, écartée du bord et de
  sa pastille, 420 px de large, la carte visible tout autour. Le menu des
  réglages fait de même, à droite. L'ACCUEIL, lui, reste le volet latéral
  qu'il a toujours été.
- **Le voile s'allège au bureau** (0,16 au lieu de 0,34) : sur téléphone la
  fenêtre couvre presque l'écran, au bureau elle en couvre un cinquième —
  il suffit qu'il détache la fenêtre, pas qu'il éteigne la carte.
- Toutes les fenêtres partagent désormais le rayon 18 des cartouches.

634 tests unitaires, 196 parcours E2E (+1).

## [0.75.0] — 2026-08-29 — FEN-3 : toutes les surfaces flottantes parlent la même langue (PR #101)

La suite de « poursuivre […] les fenêtres flottantes » : les pages et le
menu l'étaient devenues (FEN-2), les cartouches de détail et le copilote
gardaient l'ancien habit.

- **Fiches de borne et de lieu, panneau du copilote** : même rayon de 18,
  même ombre de fenêtre. Deux surfaces qui flottent côte à côte ne peuvent
  pas se dessiner autrement l'une de l'autre.
- **Le voile s'étend aux cartouches** — mais JAMAIS pendant le suivi : au
  volant, assombrir la carte pour un cartouche serait l'inverse de ce qu'il
  faut.
- DEUX PIÈGES DÉJÀ CONNUS, RETROUVÉS ICI et corrigés : le voile (rang 9)
  passait par-dessus la fiche (rang 5) — une fenêtre qui s'assombrit
  elle-même ; et le pied de page traversait la fiche (vu sur capture : « À
  propos / Professionnels » au travers d'un monument), parce qu'il vit dans
  `<body>` et se peint après `#carte`. Il se tait sous un cartouche, comme
  il se taisait déjà sous une feuille.
- **MESURE CONSIGNÉE** (docs/apis.md) sur les schémas de manœuvre demandés
  le 29/08 : le service n'expose AUCUN champ de voies (deux itinéraires,
  zéro occurrence) — le placement sur la chaussée reste impossible ; et il
  n'émet JAMAIS `roundabout` ni `rotary` (quatre itinéraires traversant des
  giratoires — rocade de Rennes, Niort, Chartres, Vannes, 63 étapes) : un
  schéma de rond-point serait du code mort. L'écusson de route, lui, est
  livré (GUID-2).

634 tests unitaires, 195 parcours E2E (+1).
## [0.74.0] — 2026-08-29 — PIC-2 : les options portent leurs pictos (PR #100)

« Poursuivre les autres améliorations graphiques […] notamment les icônes
pour les options » (Armelin, 29/08). La page Options n'était que des mots.

- **Six pictos de plus**, dans la même famille au trait que les onze de
  PIC-1 : piéton, chronomètre (le plus rapide), ligne droite entre deux
  points (le plus court), chaussée (autoroutes), voûte (tunnels), arc
  (ponts). Le mode voiture reprend celui de « Mon véhicule » — un objet,
  un dessin.
- **L'état coché se voit deux fois** : le libellé ET son picto passent à
  l'accent.
- PIÈGE ÉVITÉ, ET CONSIGNÉ : le picto se glisse ENTRE la case et le
  libellé, ce qui rompait le sélecteur de frère ADJACENT (`+ span`) qui
  peignait l'état coché — un réglage qui ne se voit plus n'est plus un
  réglage. Passé en frère général (`~ span`), et le parcours E2E mesure
  désormais la couleur de bordure des deux états.
- Le picto du pont a été REFAIT après capture : le premier dessin (tablier
  et deux appuis) se lisait « table » à dix-sept pixels.

634 tests unitaires, 194 parcours E2E.

## [0.73.0] — 2026-08-29 — PHOTO-1 : les lieux d'exception ont leur photo (PR #99)

Armelin, le 29/08 : « quand on clique sur un lieu, on a juste le nom du
lieu et ses caractéristiques. Ne serait-ce pas possible d'y afficher une ou
plusieurs photos ? » — puis, l'étude rendue : « OK pour Wikimedia ».

- **La fiche d'un monument porte sa photographie**, tirée de Wikimedia
  Commons via Wikidata (référence Mérimée P380 → image P18). Mesuré le
  29/08 : 23 monuments classés sur 24.
- **DEUXIÈME ÉCART DE SOUVERAINETÉ DU PROJET**, traité comme le premier
  (Open-Meteo) : décision explicite d'Armelin ET mention publique — la page
  « À propos » porte désormais deux sections d'exception, celle-ci
  expliquant la mesure qui l'a décidée (Panoramax couvre 75 % mais en vues
  de rue ; la base Mémoire ne répond pas et n'est pas libre de droits).
- **L'attribution est obligatoire** : auteur, licence et lien vers le
  fichier sous chaque image. Ces photos sont libres, elles ne sont pas
  anonymes. Auteur et licence arrivent en HTML de l'API : ils entrent dans
  la page par `textContent`, jamais par `innerHTML`.
- **Frugal, et abandonnable** : deux appels à l'OUVERTURE d'une fiche,
  jamais en lot pour une liste de trente monuments ; l'appel en vol est
  abandonné dès qu'une autre fiche s'ouvre ou que celle-ci se ferme. Ce qui
  part est la référence du ministère — jamais la position, jamais
  l'identité. Sans photo, la fiche reste une fiche : aucun message.

634 tests unitaires (+13), 194 parcours E2E (+1).
## [0.72.0] — 2026-08-29 — GUID-2 : l'instruction devient une fenêtre, la barre du bas se vide (PR #98)

Quatre retours d'Armelin du 29/08 sur le mode navigation, tous tenus :

- **La barre du bas est COLLÉE EN BAS** — elle flottait au-dessus de
  l'attribution IGN. C'est l'attribution et les commandes de vue qui
  remontent désormais : le bandeau publie sa hauteur mesurée, elles s'en
  dégagent d'autant. « Cette barre masque de suite les boutons de zoom et
  de géolocalisation » : plus maintenant, et l'attribution reste lisible —
  ce n'est pas un ornement, c'est la contrepartie de la licence.
- **Elle est MINIMALE** : la voie courante (« le nom de la rue sur laquelle
  on se déplace »), le restant, et les boutons. La flèche, l'instruction et
  la distance en sont sorties ; les deux textes d'explication (« pas de
  navigation guidée », légende des couleurs) ont rejoint le copilote — on
  les lit à l'arrêt, jamais au volant.
- **UN CARTOUCHE FLOTTANT EN HAUT À GAUCHE** porte la manœuvre : flèche,
  phrase, distance, et l'écusson du numéro de route.
- **Il prend la couleur de la route** — bleu autoroute, vert nationale,
  orange départementale (la convention est celle d'Armelin). La classe se
  lit sur le numéro fourni par le service : MESURÉ le 29/08, `cpx_numero`
  rend « D39 », « D415 », « D606 ». Tout ce qui n'est pas une route
  numérotée reste neutre : un cartouche bleu sur une avenue serait un faux
  panneau.
- CE QUI N'EST PAS PROMIS, ET POURQUOI : les schémas de placement sur la
  chaussée. La réponse du service ne contient AUCUN champ de voies
  (cherché sur deux itinéraires réels le 29/08) — on ne dessine pas ce
  qu'on ne sait pas.

621 tests unitaires (+7), 193 parcours E2E (+1).

## [0.71.0] — 2026-08-29 — FRISE-2 : la barre du trajet passe à droite, et porte le trafic (PR #97)

Trois retours d'Armelin du 29/08, tous tenus :

- **À DROITE** — « le panneau de vitesse à gauche est coupé en deux par la
  barre verticale ». Elle libère le côté gauche.
- **Plus longue, plus épaisse** — elle monte jusque sous l'en-tête (52 vh au
  plus) et son trait triple d'épaisseur.
- **Elle porte le trafic** — vert, orange, rouge. AVEC UNE RÉSERVE ÉCRITE
  SOUS LE BANDEAU : le vert ne dit pas « ça roule », il dit « AUCUN
  INCIDENT SIGNALÉ ». Bison Futé publie des événements ponctuels, pas un
  débit par tronçon (c'est ce qui avait fait écarter une barre de fluidité
  le 27/08) ; un événement peint donc une bande d'un kilomètre de part et
  d'autre, et le pire l'emporte quand deux se chevauchent. Restrictions,
  interdictions poids lourds et informations ne colorent RIEN : elles ne
  disent rien du temps de parcours d'une voiture.
- **Seuls les arrêts planifiés y portent une pastille** — « on ne devrait
  afficher sur cette barre que les éléments planifiés ». Les losanges
  d'événements ont cédé la place à la couleur de la piste : elle les
  explique au lieu de les juxtaposer.
- **Un drapeau à damier au sommet** marque l'arrivée — deux dégradés
  croisés, aucune image à héberger.

614 tests unitaires (+10), 192 parcours E2E.
## [0.70.0] — 2026-08-29 — NAV-2 : la voiture a enfin un curseur (PR #96)

Armelin, le 29/08, après un essai au volant : « il n'y a pas d'icône
représentant ma voiture au milieu de la carte sur le trajet. C'est un objet
fantôme qui se déplace et on ne peut pas savoir où on est. » Le point bleu
de MapLibre n'existe QUE si l'on a pressé « Me localiser » — au volant,
personne ne le fait : la carte glissait sous un curseur absent.

- **Un curseur posé sur la carte pendant tout le suivi**, orienté vers la
  route : cap GPS quand il en donne un, cap DÉDUIT de deux fixes sinon
  (`heading` reste nul à l'arrêt, sur un ordinateur, à la sortie d'un
  tunnel). Il tourne AVEC la carte, et ne dépend d'aucun service : il
  paraît même si feuille de route, météo et relief sont tombés.
- **Trois formes au choix** — flèche, voiture, point —, choisies dans « Mon
  véhicule » sur des vignettes qui MONTRENT ce qu'elles proposent, gardées
  sur l'appareil (clé à part : c'est un goût d'affichage, il survit au
  changement de modèle). Dessinées par le code, comme les éclairs et les
  pictos : rien de binaire au dépôt. Le jour où des images plus travaillées
  arriveront, seule la table des formes changera.
- Liseré blanc et ombre portée : sur un fond satellite ou une autoroute
  grise, un aplat bleu sans contour disparaît.

604 tests unitaires (+7), 192 parcours E2E (+1).

## [0.69.0] — 2026-08-29 — FEN-2 : les pages et le menu deviennent des fenêtres (PR #95)

Armelin, le 29/08, après essai : « quand je clique sur un pictogramme, je
n'ai toujours pas de fenêtre flottante pour la configuration » — FEN-1
n'avait habillé que le volet, pas ses pages. Et : « ce serait mieux
d'afficher le menu sous forme de fenêtre flottante ».

- **Toute page du planificateur** (mon véhicule, options, arrêts…) se
  détache en FENÊTRE : décollée des quatre bords, arrondie partout, haute
  comme son seul contenu, posée sur un voile qui dit que le reste attend.
  L'ACCUEIL garde la feuille basse demandée le 28/08 (BS-1) : c'est le
  panneau qu'on ouvre et referme sans cesse, le pouce l'atteint.
- **Le menu des réglages est une fenêtre** lui aussi — et deux défauts
  tombent avec : le « grand vide noir en haut » (la poignée s'étirait sur
  72 px mesurés dans un corps en grille) et le sous-menu **Fonds** qui
  tombait sous l'écran (mesuré : y = 852 px sur un écran de 844). Il
  reprend sa place dans le flux : on le voit à l'instant du clic.
- Une fenêtre ne se tire pas : la poignée disparaît, et revient avec la
  feuille au retour à l'accueil.

597 tests unitaires, 191 parcours E2E (+1).

## [0.68.0] — 2026-08-29 — Le partage passe par la feuille du système (PR #93)

La demande des amis d'Armelin (29/08) : « le même type de partage que sur
mobile Android ». C'est `navigator.share`, l'API standard — la feuille de
partage de l'APPAREIL, avec ses deux niveaux : les applis (messagerie,
courriel, Drive, Bluetooth, Signal, SMS…), puis Copier / Imprimer /
Enregistrer. Aucun service tiers, rien ne part de chez nous.

- **« Partager… »** en tête de la page Partage : le lien du trajet calculé
  part dans la feuille du système. Le bouton n'apparaît QUE là où l'API
  existe — un bouton qui ne ferait rien serait un mensonge. Quand il est
  là, « Copier le lien » redevient un bouton secondaire.
- **GPX et KML par la feuille aussi** (Web Share niveau 2) quand l'appareil
  sait la remplir de fichiers — c'est là qu'on les envoie vers un Drive, un
  courriel ou « Enregistrer ». Sinon : le téléchargement d'avant, intact.
- Refermer la feuille sans choisir est un CHOIX (AbortError) : ni message,
  ni téléchargement que personne n'a demandé.

597 tests unitaires, 190 parcours E2E (+3).

## [0.67.0] — 2026-08-29 — PIC-1 : les pictogrammes de menu, variante A (PR #92)

La seconde livraison validée par Armelin le 29/08 sur la maquette — et il a
retranché le 29/08 : « tu livreras la variante A. Si cela ne me convient
pas, on partira sur la variante B ».

- **Onze pictos au trait** (1,9 px, couleur accent), dessinés PAR LE CODE
  dans `icone-menu.ts` — le précédent des éclairs et des commodités : aucun
  binaire au dépôt, jamais un émoji, jamais un logo.
- **Sept rangées du planificateur** (véhicule, recharge et services,
  options, arrêts, lieux d'exception, feuille de route, partager) et
  **quatre pastilles** (Itinéraire, Fonds, Trafic, Favoris) reçoivent leur
  picto À CÔTÉ du texte : l'œil accroche l'ancre avant de lire, le libellé
  reste entier — la variante B (grille compacte) est écartée pour le menu
  principal, ses libellés tronqués perdaient leur sens.
- **Décoratifs par contrat** : aria-hidden, hors tabulation, aucune couleur
  en dur (le test unitaire l'exige) — les lecteurs d'écran ne voient rien
  changer, le mode sombre non plus.

597 tests unitaires (+4), 187 parcours E2E (+1).

## [0.66.0] — 2026-08-29 — FEN-1 : le volet devient une fenêtre flottante (PR #91)

Proposition maquettée puis VALIDÉE par Armelin le 29/08 (« valide les deux,
livre FEN-1 et PIC-1 ») — le volet du planificateur cessait d'être un tiroir
collé à l'écran :

- **Borné à 680 px de haut** quel que soit l'écran : au-delà, le contenu
  défile DANS le volet (ascenseur fin), plus jamais un panneau qui court du
  haut en bas de la carte.
- **Détaché visuellement** (à partir de 641 px de large) : coins arrondis
  16 px, ombre de fenêtre portée (`--ombre-flottante`, déclinée sombre),
  respiration de 10 px sous le bandeau-résumé. Les réglages d'affichage
  (bas-droite) reçoivent le même habillage.
- **Le pied de page reste cliquable ET le volet aussi** : la réserve basse
  compte désormais le pied de carte (~80 px), qui se peint PAR-DESSUS le
  volet (#carte est le contexte d'empilement racine) — un bouton du volet
  glissé dessous devenait incliquable, l'E2E « effacer depuis une page »
  l'a prouvé.

593 tests unitaires, 186 parcours E2E (+1).

## [0.65.0] — 2026-08-29 — Le mode « arrivée réelle » (PR #90)

La DERNIÈRE décision du §4 du triage. Deux mensonges d'heure corrigés :

- **En suivi, l'heure d'arrivée compte les charges restantes** — elle ne
  comptait que la ROUTE : deux arrêts de trente minutes devant soi, une
  heure de mensonge. Le bandeau et le copilote affichent l'arrivée réelle,
  et le DISENT : « arrivée vers 11:18, charges comprises ».
- **« Départ à » au planificateur** : vide, on part maintenant ; réglée
  (une heure passée vise demain), elle décale l'heure d'arrivée affichée au
  résumé — « arrivée vers 18:40 », « demain » dit quand le jour change —
  ET les relevés météo du plan : partir à 6 h ou à 18 h ne donne pas le
  même plan d'hiver (la fixture E2E au gel vespéral le prouve, bridage et
  consommation suivent).
- Le résumé porte l'arrivée réelle dans TOUS ses états : route seule
  (« hors recharge »), aucun arrêt nécessaire, ou total charges comprises.

LE §4 DU TRIAGE DU 28/08 EST ENTIÈREMENT SOLDÉ : bottom sheets (#78),
pauses humaines (#81), copilote (#82), routines (#88), arrivée réelle (#90).

593 tests unitaires, 185 parcours E2E (+2).

## [0.64.0] — 2026-08-29 — Finitions : pastilles, logo mobile, barre noire, ascenseurs (PR #89)

Le solde des retours visuels d'Armelin du 29/08 :

- **Les pastilles d'arrêts changent de couleur ET de taille** : le vert
  #1E9E5A était EXACTEMENT celui du palier « charge très rapide » — les
  arrêts passent au bleu marque (#0C447C), rayon 18 au lieu de 15, et la
  durée s'écrit À DROITE de la pastille, en plus grand. La frise du suivi
  parle la même couleur.
- **La barre noire du haut de l'écran mobile** : c'était le theme-color
  #0F1B2D — la barre du navigateur suit désormais le FOND de l'application
  (blanc en clair, sombre en sombre), l'écran de lancement PWA aussi.
- **Le logo revient en mobile** : la marque reste sous 400 px, en petit.
- **Un ascenseur, pas trois** : le rail gauche ne défile plus — la PAGE
  ouverte du planificateur défile, seule.

593 tests unitaires, 183 parcours E2E.

## [0.63.0] — 2026-08-29 — Les routines locales (PR #88)

La décision d'Armelin du 29/08 (§4 du triage). Le bon trajet au bon
moment, appris ICI et nulle part ailleurs :

- **Les repères déclarés d'abord** : « → Au travail » un matin de semaine,
  « → À la maison » le soir — proposés en tête du planificateur, un geste
  et le trajet part (allerVers).
- **Les habitudes apprises** : trois trajets calculés vers le même endroit
  dans la même tranche (matin, après-midi, soir — la nuit ne suggère rien)
  font une routine, proposée avec son MOTIF (« habituel le matin »). Deux
  allers chez le dentiste n'en font pas une. Trois suggestions au plus.
- **RGPD by design, et VISIBLE** : nom et point de la destination, rien
  d'autre — ni départ, ni tracé, ni durée ; quarante habitudes au plus ;
  le volet Favoris les compte (« retenues sur cet appareil, jamais
  ailleurs ») et les efface d'un bouton. Une routine qu'on ne peut ni voir
  ni effacer serait un mouchard.
- Le choix est PUR et testé à sec (l'heure entre en paramètre, jamais lue
  d'une horloge cachée) ; les parcours E2E pilotent l'horloge du
  navigateur. Et un piège CSS payé une troisième fois : `[hidden]` doit
  gagner sur `display: flex`.

593 tests unitaires (+8), 183 parcours E2E (+2).

## [0.62.0] — 2026-08-29 — Le recalcul automatique hors-route (PR #87)

La demande d'Armelin du 29/08 : « un mode de recalcul automatique si on
s'est trompé de route. »

- **Le bandeau CONSTATE, le planificateur CALCULE** : huit secondes d'écart
  au-delà de cinquante mètres (le tunnel et le GPS qui divague sont
  écartés), et l'itinéraire se refait depuis la position — arrivée,
  évitements et optimisation tenus, étapes encore DEVANT conservées,
  étapes passées abandonnées. Le suivi REPART sur le nouveau tracé sans un
  geste ; le plan de recharge se refait tout seul (PR #84). Trente secondes
  de silence entre deux demandes.
- **Le texte d'honnêteté suit** : « aucune voix — mais si vous quittez la
  route, l'itinéraire se recalcule tout seul. »
- Deux pièges payés : performance.now() démarre AVEC la page (un garde-fou
  initialisé à zéro interdisait tout recalcul les trente premières
  secondes) ; #demarrerSuivi est une bascule — la relance la traverse.
- En passant, un défaut de la PR #77 : la feuille de route du démarrage
  suivait fastest même en « le plus court » — l'optimisation rétablie.

585 tests unitaires, 181 parcours E2E (+1).

## [0.61.0] — 2026-08-29 — Les repères se définissent par adresse (PR #86)

(Consignée ICI, avec la PR #87 : l'entrée s'était perdue dans une fusion
avortée — la PR #86 est partie sans elle, l'écart est réparé.)

Le retour d'Armelin du 29/08 : « si on est chez soi pour la première
utilisation, il n'est pas possible de saisir l'adresse du boulot ; il
faudrait obligatoirement se rendre sur place et cliquer Définir ici. »

- **« Par adresse… »** sur chaque repère (domicile, travail) : on tape, la
  BAN propose, le repère est posé — d'où qu'on soit. Le bouton existe aussi
  quand le repère est défini : on déménage, on change de bureau.
- « Définir ici » (centre de la carte) et l'appui long restent.

## [0.60.0] — 2026-08-29 — Le menu du planificateur s'allège (PR #85)

Les retours d'Armelin du 29/08 sur les « menus à rallonge » :

- **« Sur le trajet » est RETIRÉ** — la carte montre déjà toutes les bornes
  et stations du corridor, la page listait ce qu'on voyait.
- **« Météo à l'arrivée » est RETIRÉE du planificateur** — elle vit dans le
  COPILOTE pendant le suivi, à l'heure d'arrivée réelle, là où elle sert.
- **« Profil altimétrique » DÉMÉNAGE dans le copilote** — même dessin, mêmes
  dénivelés, sur demande, la réponse survit aux fixes. (Le relief COMPTE
  déjà dans le plan de recharge depuis la PR #80 — la page ne faisait que
  montrer.)
- **« Lieux d'exception » REMONTE** en deuxième position du menu des
  détails : « tout en bas d'un menu interminable, on peut vite l'oublier ».
- Le menu des détails descend de sept entrées à quatre : Arrêts de
  recharge, Lieux d'exception, Feuille de route, Partager ou exporter.

585 tests unitaires, 179 parcours E2E (cinq pages retirées ; le copilote reprend leurs vérifications).

## [0.59.0] — 2026-08-29 — Le plan de recharge se calcule tout seul (PR #84)

Trois retours d'Armelin du 29/08 soldés d'un coup :

- **« Il faut cliquer sur Arrêts de recharge pour que le planificateur
  calcule — pas intuitif. »** Un trajet calculé avec un véhicule renseigné
  déclenche le plan TOUT SEUL, une seconde après le calme (les rafales de
  recalcul — cases, étapes — ne coûtent qu'un calcul). Sans véhicule,
  silence : l'invite n'a de sens que quand on ouvre la page.
- **« Il faut attendre sans aucune barre de chargement. »** Le résumé DIT
  ce qui se passe : « 390 km — 3 h de route — calcul des arrêts de
  recharge… », puis le total charge comprise.
- **Un véhicule modifié INVALIDE le plan** : capacité, autonomie ou
  bridage changés, le plan décrivait une autre voiture — il se refait tout
  seul (défaut débusqué par le parcours hiver, que l'automatisation avait
  mis au jour : le plan se figeait sur le profil d'avant la saisie).
- **Le DOUBLON des réseaux** : les réseaux cochés dans « Recharge et
  services » (le filtre carte, persisté) arrivent COCHÉS dans le plan de
  chaque nouveau trajet — et restent modifiables pour ce trajet-là.

585 tests unitaires, 189 parcours E2E (+1).

## [0.58.0] — 2026-08-29 — Retrait des transports en commun (PR #83)

Décision d'Armelin, confirmée après essai le 29/08 : « je ne vois aucun
véhicule circuler sur la carte. Pour alléger les menus, il faut mieux
supprimer cette section. » La roadmap le prévoyait en toutes lettres depuis
le 27/08 : « si Armelin le confirme après un essai, on retirera le tout
proprement. » C'est fait :

- **Retrait complet** : le panneau, la couche carte, le décodeur GTFS-RT,
  l'annuaire des réseaux temps réel, leurs 45 tests unitaires et leurs 13
  parcours E2E. Une couche qu'on ne voit pas vivre alourdit le menu sans
  informer. Le code reste dans l'histoire git si le besoin renaît.
- Le menu des réglages descend à trois sections : Affichage (fonds,
  trafic), Mes lieux (favoris).

585 tests unitaires (−45), 188 parcours E2E (−13).

## [0.57.0] — 2026-08-28 — Le mode copilote (PR #82)

La troisième décision tranchée du §4 du triage. Sans serveur, pas de second
appareil : le cadrage honnête est UN PANNEAU POUR LE PASSAGER sur l'appareil
du suivi — consulter et préparer pendant que le conducteur conduit.

- **Un bouton « Copilote » au bandeau** ouvre un panneau au-dessus de lui,
  borné à la moitié de l'écran — la route reste la moitié de l'information.
  Il dit d'emblée pour qui il est : « Pour le passager — le conducteur garde
  les yeux sur la route. »
- **Recharges à venir** : chaque arrêt restant du plan — nom, réseau,
  distance restante vivante, SOC prévus (arrivée → départ), durée — et ses
  **commodités sur place à la DEMANDE** (un bouton, un appel, la réponse
  survit aux fixes suivants : elle se raccroche par clé à la
  reconstruction).
- **Sur la route** : TOUS les événements Bison Futé encore devant, avec
  leur distance — le bandeau n'annonce que le prochain, le copilote lit la
  suite.
- **À l'arrivée** : restant, durée, heure estimée — et la **météo à
  l'arrivée sur demande** (Open-Meteo à l'heure d'arrivée ; au-delà de
  l'horizon de prévision, on le dit — la règle de la page météo).
- Tout le reste est LOCAL : ouvrir le panneau n'appelle rien (mesuré par un
  parcours), et il se reconstruit à chaque fixe tant qu'il est ouvert.
- Les arrêts annoncés au bandeau portent désormais position et SOC prévus —
  c'est ce qui rend le panneau possible sans un appel de plus.

630 tests unitaires, 201 parcours E2E (+2).

## [0.56.0] — 2026-08-28 — Les profils de pauses humaines (PR #81)

La deuxième décision tranchée du §4 du triage. Un trajet électrique
s'arrête de toute façon : autant que l'arrêt serve AUSSI les humains à
bord. Trois réglages sur la page « Arrêts de recharge » :

- **« Chaque arrêt dure au moins » (20/30/45 min)** — et LA PAUSE PAIE LA
  CHARGE : si le besoin tient en moins, on remplit ce que le temps permet
  (plafond respecté, dichotomie sur la courbe non linéaire au-dessus de
  80 %) — on repart plus chargé, jamais du temps perdu.
- **« Une pause au moins toutes les » (2 h / 3 h de route)** — l'intervalle
  se convertit en mètres à la vitesse de CE trajet et force l'arrêt même
  quand la batterie tiendrait ; quand c'est LUI qui borne, le refus le
  nomme (« la limite de votre réglage de pause »), pas la réserve.
- **« Autour des arrêts, privilégier » : Famille (aire de jeux) / Animal
  (espace vert) / Repas (restauration)** — chaque profil HONORÉ PAR UNE
  MESURE (corridor Paris-Lyon, 28/08 : ≥ 293 aires de jeux, ≥ 220 espaces
  verts, ≥ 1 400 restaurants à 600 m du tracé). Une PRÉFÉRENCE, jamais un
  filtre : bonus de vingt points au choix de borne, et l'arrêt DIT sa
  trouvaille (« aire de jeux à 151 m »).
- **La forme de la requête est une mesure aussi** : la recherche corridor
  SATURAIT Overpass (timeouts relevés) ; une UNION de disques de 500 m
  autour des seules bornes candidates répond en ~7 s — UN appel par
  (trajet, profil), jamais au réglage, échec bénin et dit.

630 tests unitaires (+10), 199 parcours E2E (+1).

## [0.55.0] — 2026-08-28 — Le plan de recharge sent la météo, le relief et la vitesse (PR #80)

La demande d'Armelin du 28/08 : l'algorithme d'autonomie doit prendre en
compte le véhicule, le SOCE, la température aux deux bouts, le dénivelé, la
vitesse du parcours — et le bridage BMS par batterie trop froide ou trop
chaude (« sur mon VF8 : 60 kW à chaud, 30 kW sous 0 °C »).

- **Un module pur, testé à sec** (src/lib/conditions.ts) : vitesse moyenne
  du parcours (la durée du moteur IGN PORTE déjà les limites tronçon par
  tronçon — traînée en v², bornée), température à la CONVENTION DES ANNEAUX
  d'autonomie (+1,2 %/°C sous 20, +0,5 % au-dessus — deux modèles diraient
  deux autonomies), dénivelé en KILOWATTHEURES (m·g·h, traction 85 %,
  récupération 60 % — un col ne coûte pas un pourcentage), et bridage
  thermique : sous 0 °C ou dès 35 °C d'air, la charge plafonne aux valeurs
  DÉCLARÉES du véhicule — le choix de borne aussi (une 350 kW bridée à 60
  ne vaut plus mieux qu'une 60).
- **Les relevés, UNE fois par itinéraire** : Open-Meteo aux deux bouts
  (départ maintenant, arrivée à l'heure estimée — la dérogation du 22/08
  couvre cet usage), altimétrie IGN pour D+/D−, vitesse sans aucun appel.
  Chaque source peut échouer SEULE ; cocher une case ne rappelle rien.
- **Le profil véhicule s'étend** (facultatif) : masse, charge max sous
  0 °C, charge max en canicule. Le catalogue porte les bridages du VF 8 —
  la SOURCE est le relevé d'Armelin sur son véhicule, seuls des relevés y
  entrent. Le SOCE comptait déjà (capacité réelle).
- **Tout est DIT, provenance comprise** : « Pourquoi ce plan ? » énonce les
  degrés, les facteurs, les kWh du relief, le bridage — et la limite de la
  méthode : la température de l'AIR, pas celle de la batterie. Deux
  mensonges d'affichage débusqués par le parcours hiver : la ligne d'arrêt
  disait « à 150 kW retenus » sous un plan bridé à 30, et l'aveu final
  prétendait calculer « à plat » — les deux suivent désormais le calcul.
- Sans conditions relevées, RIEN ne change : le contrat est un test.

620 tests unitaires (+22), 198 parcours E2E (+2).

## [0.54.0] — 2026-08-28 — Le partage de favoris (PR #79)

La seconde demande d'Armelin du 28/08 : « exporter les favoris si on change
de téléphone ou d'ordinateur. Et même un partage. » L'export/import JSON
existait (PR #10) — le neuf, c'est le LIEN.

- **« Partager mes favoris »** dans le volet Favoris : un lien qui porte les
  favoris seuls (fragment `#favs=`, jamais envoyé à un serveur — de la main
  à la main, comme le partage de trajet). Sur téléphone, la feuille de
  partage du système (navigator.share) ; sinon le lien se copie. 100 lieux
  au plus — au-delà, le refus nomme le remède : l'export.
- **Les repères — domicile, travail — ne voyagent JAMAIS par lien** :
  partager « chez moi » d'un geste distrait doit être impossible, pas
  improbable. Le fichier d'export reste l'outil du déménagement complet ;
  la note du volet distingue les deux gestes.
- **La réception DEMANDE avant d'écrire** : boîte de confirmation (dialog
  natif) listant les lieux, « Ajouter » / « Ignorer » ; un lien forgé rend
  null (jamais un lot partiel), les doublons s'écartent par la POSITION à
  cinq décimales — renommé, un lieu reste le même endroit. Le fragment
  s'efface aussitôt : recharger ne repose pas la question.
- Et un défaut débusqué au passage : le reset `* { margin: 0 }` écrasait le
  centrage natif des dialogues modaux — les deux boîtes (choix de favori,
  réception) collaient en haut. `margin: auto` redonné, vu sur capture.

598 tests unitaires (+7), 196 parcours E2E (+5).

## [0.53.0] — 2026-08-28 — Les feuilles basses (PR #78)

Armelin a tranché la première décision du triage : « commence par les bottom
sheets ». Sur téléphone, le planificateur et le menu deviennent des FEUILLES
ancrées en bas — la carte respire au-dessus, le pouce atteint tout. Sur
grand écran, RIEN ne change.

- **Une mécanique, plusieurs volets** (src/carte/feuille-basse.ts) : poignée
  (aria-hidden — un confort du doigt, le clavier passe par le bouton comme
  avant), mi-hauteur par défaut, plein écran au tirer (88 % : l'en-tête et
  un liseré de carte restent TOUJOURS visibles), fermeture au geste franc
  vers le bas. Le palier d'arrivée est une fonction PURE testée à sec : un
  flick décide seul (± 0,5 px/ms, vitesse lue sur le DERNIER segment du
  geste), un lâcher lent va au palier le plus proche.
- **Trois pièges d'empilement mesurés puis réglés** : la feuille MapLibre
  pose `transform: translate(0)` sur chaque contrôle (le fixed s'ancrait
  DANS la pastille) ; les conteneurs MapLibre sont des contextes (les
  contrôles bas-droite passaient par-dessus — le conteneur PORTEUR monte) ;
  `#carte` en position fixed est un contexte à lui seul (le pied de page,
  peint après, restait dessus — il s'efface sous une feuille ouverte).
- Les fiches de borne et de lieu — déjà ancrées en bas — suivront si
  l'essai convainc (BS-2).

591 tests unitaires (+4), 191 parcours E2E (+4).

## [0.52.0] — 2026-08-28 — « Le plus rapide / Le plus court » (PR #77)

Le dernier candidat du triage du 28/08 — les « profils de trajet » — CADRÉ
PAR LA MESURE (getcapabilities du 28/08) : le moteur public IGN ne connaît
que DEUX optimisations, fastest et shortest. « Économe » n'a pas de modèle
de consommation côté service, « Sans péage » pas de contrainte de péage —
les exposer serait des étiquettes vides. On expose ce qui EST.

- **« Le plus rapide / Le plus court »** en pilules sur la page Options,
  sous Voiture / À pied ; le recalcul part au changement. Les évitements
  (autoroutes, tunnels, ponts) couvraient déjà le reste du levier réel.
- **Le réglage voyage dans le lien partagé** (`;opt=shortest`) : un trajet
  « le plus court » rejoué en « rapide » serait un autre trajet sous le même
  lien. `fastest` reste absent du fragment — les liens déjà partagés restent
  identiques à eux-mêmes, et rejouent en `fastest` comme toujours.
- La feuille de route et « Comparer avec et sans autoroute » lisent le
  CLICHÉ, optimisation comprise : ils décrivent le trajet tracé.

587 tests unitaires (+2), 187 parcours E2E (+1).

## [0.51.0] — 2026-08-28 — La frise du trajet en suivi (PR #76)

La candidate « après NAV-1 » du triage du 28/08 : la « barre verticale » du
mandat, rendue avec ce que la donnée PERMET.

- **Une frise verticale sur le bord gauche en suivi** — départ en bas,
  arrivée en haut : pastilles vertes numérotées des arrêts de recharge (les
  mêmes numéros que la carte et la liste), losanges ambre des événements
  Bison Futé posés à leur kilomètre, curseur-voiture qui avance à chaque
  fixe. Reconstruite au fixe : quelques dizaines de spans par seconde ne
  coûtent rien, et la frise reste juste sans invalidation à gérer.
- **Jamais un dégradé de fluidité** : Bison Futé publie des événements
  ponctuels (mesure du 27/08), la frise montre des événements ponctuels.
- Décorative au sens strict (aria-hidden) : tout ce qu'elle montre est déjà
  DIT en texte dans le bandeau — prochain arrêt, prochain événement.

585 tests unitaires, 186 parcours E2E (+1).

## [0.50.0] — 2026-08-28 — La recherche par catégories (PR #75)

Septième et dernière PR du découpage initial du mandat UX du 28/08 (POI-1).

- **Cinq catégories « dans la vue, à la demande »** — Pharmacies,
  Restaurants, Boulangeries, Supermarchés, Toilettes — dans la page
  « Recharge et services ». PAS une couche : une couche suit la carte et
  rappelle le service à chaque glissement ; ici UN clic fait UN appel
  Overpass (le miroir français, comme les commodités), et la liste ne bouge
  plus — le contrat est écrit sous les boutons. Recliquer efface.
- **Frugalité stricte, mesurée par les parcours** : aucun appel sous le
  zoom 12 (refus motivé — cent lieux au hasard sur la France seraient un
  mensonge), aucun appel au déplacement, plafond de 100 résultats annoncé
  quand il tronque. Overpass saturé : message français, état réarmé.
- Les lieux en cercles violets, nom OpenStreetMap au clic (textContent,
  règle du projet), survivants d'un changement de fond.
- Et une leçon payée une DEUXIÈME fois (après `.iti-demarrer`) : la feuille
  MapLibre pose un fond de survol sur `.maplibregl-ctrl button:hover`
  (0-3-1) — le bouton actif survolé devenait blanc sur gris 5 %. Mesuré à
  la couleur calculée, corrigé à 0-4-0.

585 tests unitaires (+6), 185 parcours E2E (+3).

## [0.49.0] — 2026-08-28 — L'orientation à trois états (PR #74)

Sixième PR du mandat UX du 28/08 (NAV-1).

- **Un bouton d'orientation dans le bandeau de suivi**, à trois états qui se
  cyclent : **Cap en haut** (défaut — la route devant soi), **Nord en haut**
  (redressée au clic, le nord TENU sous les fixes), **Vue libre** (la carte
  suit la voiture sans toucher à la rotation posée au doigt — easeTo fige ce
  qu'il ne nomme pas, et c'est ici une vertu). Le choix tient la session.
- **Le cap se LISSE** (src/lib/orientation.ts, pur et testé à sec) : 35 % de
  l'écart par mesure, arc le plus court — 350° vers 10° fait +20°, jamais un
  tour complet ; les écarts sous 3° sont du tremblement, ignorés. Le premier
  cap est pris entier : la carte ne part pas de travers.
- **À l'arrêt, la boussole prend le relais** — DeviceOrientation ouvert
  APRÈS un geste (« Démarrer », ou le passage en mode cap), permission iOS
  demandée à ce moment-là, jamais d'office. Seuls les alphas ABSOLUS sont
  convertis (360 − alpha) : un alpha relatif pointerait sur la position
  d'ouverture de la page. Refusée : le cap GPS seul, comme avant.

579 tests unitaires (+11), 182 parcours E2E (+2).

## [0.48.0] — 2026-08-28 — Réglages élargis, durée sur les pastilles (PR #73)

Cinquième PR du mandat UX du 28/08 (EV-1).

- **Le plafond de charge descend à 50 %** (50/60/70 rejoignent 80/90/« au
  besoin ») : sous 80 %, la charge reste dans la zone rapide de la courbe —
  certains préfèrent trois arrêts éclair à un plein. Le modèle borne déjà à
  [50, 100] ; un plafond intenable reste refusé avec son remède, et les
  commandes restent pour revenir en arrière.
- **Le détour des lieux d'exception monte à 30 min** — Nomadio va jusque-là.
- **La durée de charge s'écrit SOUS chaque pastille** du plan sur la carte
  (« 18 min », halo blanc ; « sans recharge » pour un arrêt imposé sans
  besoin) : le « 2 » dit l'ordre, pas le prix — 18 et 45 minutes ne se
  valent pas quand on choisit lequel sauter. Rendu vérifié par capture.

568 tests unitaires, 180 parcours E2E (+2, un étendu).

## [0.47.0] — 2026-08-28 — « Pourquoi ce plan ? » (PR #72)

Quatrième PR du mandat UX du 28/08 (UX-4). Un plan de recharge qui ne
s'explique pas se subit ; celui qui invente des raisons — « plus fiable »,
« meilleur choix » — ment. Le volet n'explique qu'avec ce que le calcul SAIT.

- **Un volet discret sous le résumé du plan** : les consignes de l'usager
  reprises en toutes lettres (SOC de départ, réserve, plafond — seulement
  s'il existe —, cible d'arrivée) ; ses choix quand il y en a (réseaux
  cochés, arrêts imposés, bornes écartées au « − ») ;
- **chaque arrêt motivé** avec le critère que le planificateur calcule
  vraiment (compromis distance gagnée / puissance / détour — lib/arrets.ts),
  le SOC d'arrivée, la charge et son plafond, la puissance RETENUE (minimum
  borne/véhicule, l'écart nommé quand la borne offre plus), le détour ;
- **l'aveu du modèle en clôture** : à plat, à consommation constante — ni
  relief, ni vent, ni trafic, ni courbe de charge réelle.

568 tests unitaires, 178 parcours E2E (+1).

## [0.46.0] — 2026-08-28 — La fiche de destination (PR #71)

Troisième PR du mandat UX du 28/08 (UX-2, état « destination sélectionnée »).
Choisir une adresse dans la recherche posait un marqueur MUET : pour en faire
quelque chose, il fallait retrouver le lieu dans le planificateur ou par
appui long.

- **Une fiche compacte s'ouvre sur le lieu choisi** — nom BAN, contexte, et
  les quatre gestes qu'on vient faire : **Y aller** (le volet s'ouvre, la
  destination porte son nom, le départ se déduit de la position connue ou se
  demande en toutes lettres — mécanique `allerVers` existante), **Ajouter
  aux favoris** (le nom est déjà tranché : aucune attente, contrairement à
  l'appui long qui résout d'abord l'adresse), **Photos de rue** (Panoramax,
  sur demande seulement) et **Copier les coordonnées**.
- Rien de nouveau ne part sur le réseau : les quatre gestes réutilisent des
  mécaniques déjà mesurées (PR #10, #46).

568 tests unitaires, 177 parcours E2E (+3).

## [0.45.0] — 2026-08-28 — La planification allégée (PR #70)

Deuxième PR du mandat UX du 28/08 (UX-3). La capture d'Armelin montrait le
volet Itinéraire : jusqu'à SIX favoris répétés sous CHAQUE champ, et un
« Effacer le trajet » offert alors qu'aucun trajet n'existe.

- **Les favoris quittent les champs** : un bouton « Favoris… (n) » par champ
  ouvre un `<dialog>` NATIF — focus piégé, Échap, arrière-plan inerte sans
  une ligne de plomberie — avec recherche qui filtre sur le nom et
  l'adresse. Reconstruit à chaque ouverture : les favoris bougent. Seuls
  « Ma position », Domicile et Travail restent en ligne.
- **« Effacer le trajet » ne paraît que s'il y a matière** — un point, une
  étape ou un trajet ; il se range de lui-même une fois le volet vierge.
- **« ⇅ Inverser »** échange départ et destination — points, libellés,
  champs — et recalcule dans l'autre sens. Le test lit les COORDONNÉES de la
  requête au moteur : un échange d'étiquettes seules recalculerait le même
  trajet sous d'autres noms. Un point sans libellé (trajet rejoué d'un lien
  partagé) s'affiche en coordonnées plutôt qu'en champ vide.

568 tests unitaires, 174 parcours E2E (+3, un adapté au nouveau parcours).

## [0.44.0] — 2026-08-28 — Le socle mobile du mandat UX (PR #69)

Armelin a testé sur téléphone et transmis un cahier des charges complet de
refonte UX. Il est TRIÉ dans docs/mandat-ux-28-08.md — déjà livré / contredit
par une mesure / à faire / à décider — et cette PR livre son socle :

- **L'en-tête mobile tient sur UNE rangée** (la capture montrait deux rangées
  sur un tiers d'écran) : marque en petit — effacée sous 400 px, elle vit
  dans l'onglet et l'icône —, champ qui prend le reste, et LA PLACE DU MENU
  RÉSERVÉE : à pleine largeur, l'en-tête coupait le bouton (« enu » à
  l'écran, mesuré puis verrouillé par un test de rectangles).
- **Safe areas** : l'en-tête sous l'encoche, les contrôles et bandeaux bas
  au-dessus de la barre de geste (env(safe-area-inset-*), jetons
  --sur-encoche / --sur-barre-basse).
- **Les contrôles bas-droite ne se chevauchent plus** (« Me localiser » posé
  SUR le zoom — capture) : marges explicites par groupe.
- **Les z-index deviennent des JETONS nommés** dans tokens.css : qui
  recouvre qui se lit en un seul endroit.
- **Le bouton contact des Professionnels se lit enfin** : `.page-corps a`
  (0-1-1) écrasait la couleur de `.page-action` (0-1-0) — bleu accent sur
  fond bleu. Le sélecteur devient `a.page-action`, `:visited` couvert, et le
  test lit la couleur CALCULÉE.
- **Le « toucher fantôme » des suggestions : cherché et NON REPRODUIT.** Le
  preventDefault() du pointerdown supprime déjà les événements souris de
  compatibilité (spec Pointer Events). Un correctif a été écrit, SABOTÉ pour
  vérification — le parcours passait dans les deux cas : il n'a pas été
  gardé. Le parcours de recouvrement reste en garde-fou.

568 tests unitaires, 171 parcours E2E (+3 : Menu entier à 320 px sans
défilement horizontal, garde-fou du toucher fantôme, contraste calculé du
bouton contact).

## [0.43.1] — 2026-08-27 — Le prochain événement trafic, annoncé au volant (PR #64)

La seconde candidate des études. La barre de fluidité en dégradé est ÉCARTÉE
avec la mesure (Bison Futé ne publie que des événements ponctuels — six
bouchons nationaux relevés à 20 h) ; ce qui est honnête et utile, c'est
d'ANNONCER : « Travaux dans 12 km (Bison Futé) », dans le bandeau du suivi.

- Les événements EFFECTIFS à moins de 2 km du tracé, projetés à leur
  kilomètre — les PRÉVISIONNELS sont tus : les travaux de mardi ne
  concernent pas le volant. Le prochain DEVANT soi s'annonce, jusqu'à 50 km ;
  derrière soi ou hors route, silence.
- Relevés au démarrage du suivi puis RAFRAÎCHIS toutes les cinq minutes tant
  qu'il tourne — un accident arrive pendant qu'on roule. L'échec est bénin :
  la ligne reste vide.
- La fixture E2E pose ses événements en Lambert-93 (le point calculé par
  inversion numérique de la reprojection du projet), et le beforeEach du
  guidage BOUCHONNE Bison Futé comme Overpass : aucun parcours ne frappe les
  services réels.

568 tests unitaires (+2), 168 parcours E2E (+1).

## [0.43.0] — 2026-08-27 — La vitesse limite cartographiée (PR #63)

La première des deux candidates issues des études : maxspeed OSM couvre 97 à
100 % des axes mesurés — la donnée porte la fonctionnalité.

- **Un disque cerclé de rouge** à gauche du bandeau de suivi, au-dessus de la
  vitesse GPS. CARTOGRAPHIÉE, pas mesurée : travaux et limites variables lui
  échappent — le panneau le dit (title), et jamais « ISA », qui désigne un
  dispositif réglementaire embarqué. Ses couleurs ignorent le thème sombre :
  un panneau routier ne change pas de couleurs la nuit.
- **UN appel Overpass par trajet**, au démarrage du suivi, EN POST (polyligne
  serrée : 300 m de pas, rayon 25 m) ; la lecture est ensuite LOCALE à chaque
  fixe. Et le démarrage N'ATTEND PAS Overpass : les limites arrivent quand
  elles arrivent — mesuré d'abord en bloquant, douze parcours rouges, corrigé.
- **Des intervalles, pas des points** : la première écriture échantillonnait
  les nœuds OSM — un test l'a prise en défaut sur une ligne droite où les
  nœuds s'espacent d'un kilomètre. La route est continue entre ses nœuds.
- **Les routes qui croisent sont écartées par leur empreinte** (deux nœuds
  proches ET cent mètres d'étalement) : le pont à 30 n'affiche pas sa limite
  sur l'autoroute qu'il enjambe. Et l'on SE TAIT hors tronçon connu, hors
  route, et sur les valeurs illisibles — aucun panneau est mieux qu'un
  panneau faux.

566 tests unitaires (+10), 167 parcours E2E (+1).

## [0.42.0] — 2026-08-27 — La fiche des lieux d'exception (PR #62)

Le retour d'Armelin du soir même : « il est impossible de cliquer dessus pour
avoir le détail à l'identique d'une station de recharge ». Le nom volait vers
le lieu, et c'était tout — la liste savait où, jamais quoi.

- **L'index s'enrichit, mesures à l'appui** : référence Mérimée (100 % des
  classés), siècle de construction (85 %), adresse (27 %). 890 Ko → 1,50 Mo
  brut, 0,42 Mo gzippés servis — toujours à la demande, jamais précaché.
- **`<fiche-lieu>`** : le même cartouche que les bornes (mêmes classes, un
  seul langage visuel) — statut « Monument historique classé », identité
  (commune, adresse, siècles), et **la notice officielle Mérimée à un clic**
  (pop.culture.gouv.fr — l'historique complet vit chez le ministère, pas dans
  un index qu'il faudrait décupler). La référence est vérifiée par motif au
  décodage : un index altéré ne fabrique pas d'URL vers n'importe quoi.
- **Trois chemins vers la fiche** : le nom dans la liste, le MARQUEUR sur la
  carte (cliquable, rôle et intitulé accessibles), et depuis la fiche —
  « Itinéraire vers ce lieu », « Passer par là » (étape) et « Voir sur la
  carte ». Les deux cartouches (borne, lieu) se rangent l'un l'autre : une
  seule surface à la fois, la règle de la PR #45.
- La fiche DIT ce qu'elle ignore : horaires et conditions de visite ne sont
  pas au fichier — « renseignez-vous avant le détour ».

556 tests unitaires (+2), 166 parcours E2E (le parcours des lieux s'étend à
la fiche).

## [0.41.4] — 2026-08-27 — Les deux dernières études, verdicts mesurés (PR #61)

Aucun code. Le cadrage navigation mobile est soldé jusque dans ses études
(docs/navigation-mobile.md, §Études) :
- **maxspeed OSM** : 97-100 % de couverture mesurée sur trois types d'axes
  (A6, RCEA, départementales) — la vitesse limite CARTOGRAPHIÉE est faisable,
  un appel Overpass par trajet, lecture locale en suivi. Jamais « ISA » : ce
  sigle désigne un dispositif réglementaire embarqué.
- **La barre de trafic en dégradé est ÉCARTÉE, avec la mesure** : le flux
  Bison Futé du 27/08 à 20 h 05 porte 359 événements nationaux, tous
  PONCTUELS, dont SIX bouchons pour toute la France — aucune fluidité de
  tronçon n'existe dans la donnée, et une barre verte partout presque
  toujours mentirait par sa promesse implicite. L'honnête et utile — annoncer
  les événements du corridor dans le suivi (« Travaux au km 78 ») — est
  consigné comme candidate.

## [0.41.3] — 2026-08-27 — La vue 3D du suivi (PR #60)

La dernière PR du cadrage navigation mobile — ESSAYÉE avant d'être promise,
comme le cadrage l'exigeait : capture du fond Plan IGN incliné à 60° sur
Lyon au zoom du suivi. Verdict : le champ proche reste net, le lointain
rapetisse — c'est la nature d'une perspective, et les étiquettes cuites dans
le raster rapetissent avec elle (un fond vectoriel les garderait à taille
d'écran ; la limite est connue et assumée).

- La carte S'INCLINE À 55° quand le suivi démarre — la vue devant soi.
- « Vue à plat » la refuse d'un bouton : certains lisent mieux à plat, et le
  choix tient la session.
- L'arrêt du suivi REDRESSE la carte, comme il rend le nord : l'inclinaison
  n'a de sens qu'en suivi.
- Une leçon d'animation, mesurée par le parcours E2E avant d'être comprise :
  un easeTo interrompt le précédent et FIGE ce qu'il ne nomme pas — le
  premier fixe GPS gelait l'inclinaison à 2°. Elle voyage désormais avec
  chaque fixe.

554 tests unitaires, 166 parcours E2E (+1).

## [0.41.2] — 2026-08-27 — La prochaine manœuvre en grand (PR #59)

La troisième PR du cadrage navigation mobile : « indiquer les flèches de
direction à chaque intersection ou sortie ».

- La manœuvre OSRM VOYAGE désormais avec chaque étape (`manoeuvreDe`,
  normalisée : huit directions, rond-point, arrivée) — elle mourait jusqu'ici
  dans la traduction en français.
- Le bandeau la DESSINE en grand : UNE flèche, huit rotations — c'est ce qui
  les rend cohérentes entre elles — et des glyphes propres pour le rond-point
  et l'arrivée. Rien de committé, tout se relit (le précédent des éclairs).
- AU DÉPART, TOUT DROIT : le `modifier` du moteur y dit le côté d'engagement,
  pas un ordre — une flèche « à gauche » sous le mot « Départ » se lirait
  comme un ordre. Vu sur les fixtures mêmes du projet.
- La flèche DISPARAÎT hors route ou sans feuille : une flèche qui pointe au
  hasard est pire qu'aucune.

554 tests unitaires (+3), 165 parcours E2E (assertion ajoutée au parcours du
suivi).

## [0.41.1] — 2026-08-27 — Le cap et la vitesse GPS (PR #58)

La deuxième PR du cadrage navigation mobile.

- **La carte s'oriente au cap GPS** pendant le suivi — la direction du
  déplacement en haut, comme toute navigation. JAMAIS sous 7 km/h : le cap
  d'un véhicule immobile est du bruit qui ferait tournoyer la carte au feu
  rouge — on garde l'orientation acquise. L'arrêt du suivi REND LE NORD.
  Aucune permission nouvelle : le cap vient du fixe GPS, pas de
  DeviceOrientation (qui attend son chantier, permission iOS oblige).
- **La vitesse GPS dans un cercle** — cachée quand le récepteur ne la donne
  pas (`speed` nul) : un chiffre figé serait un mensonge. Ce n'est PAS la
  vitesse limite : l'ISA attend l'étude maxspeed OSM, et rien n'est promis
  d'ici là.
- Le parcours E2E instrumente la géolocalisation elle-même (Playwright ne
  simule ni cap ni vitesse) et pousse des fixes complets : mouvement, arrêt
  au feu, mesure absente, arrêt du suivi.

551 tests unitaires, 165 parcours E2E (+1).

## [0.41.0] — 2026-08-27 — Comparer avec et sans autoroute (PR #57)

Le verdict « alternatives » de l'étude appliqué : le moteur public ne rend
pas d'itinéraires A/B/C (mesuré PR #6), et une variante par étape décalée
serait un artifice. On calcule LA variante qui a un sens — l'autre choix
d'autoroute — et on la nomme par ce qu'elle est.

- Page Options, à la demande : UN appel au moteur pour la variante ; les
  plans de recharge des deux tracés se calculent LOCALEMENT quand un véhicule
  est renseigné (l'index est en cache) — car c'est le TOTAL route + charge
  qui décide : une portion gratuite d'autoroute peut battre la nationale une
  fois la charge comptée.
- Les plans comparés sont calculés À NEUF, sans les arrêts imposés ni les
  réseaux préférés du trajet courant — des consignes posées sur un tracé ne
  valent pas pour l'autre, et c'est écrit sous le résultat. Les péages ne
  sont pas comptés : le tarif n'est dans aucune source publique — écrit
  aussi.
- « Prendre cette variante » bascule l'évitement (état ET case cochée) et
  recalcule — la variante devient le trajet.
- En chemin, la lecture du profil véhicule est EXTRAITE (#lireVehicule) :
  le plan de recharge et la comparaison lisaient IndexedDB chacun à sa
  façon — deux lecteurs, une seule interprétation désormais.

551 tests unitaires, 164 parcours E2E (+1).

## [0.40.0] — 2026-08-27 — Les lieux d'exception près du trajet (PR #56)

La demande Nomadio du mandat : « afficher des lieux d'exception à proximité
de son parcours [avec] le détour maximal acceptable en termes de minutes »,
et pouvoir « les ajouter à la planification ». DATAtourisme étant écarté
(clé), la voie souveraine est la base MÉRIMÉE du ministère de la Culture.

- **Les trois mesures d'abord** (46 760 notices du fichier du jour) : 95 %
  de coordonnées exploitables ; 14 990 monuments CLASSÉS contre 31 321
  inscrits seuls — la coupe éditoriale retient les classés, un inscrit est
  souvent une façade privée ; l'index réduit tient en 890 Ko.
- **L'index est ENGENDRÉ et versionné** (scripts/generer-monuments.mjs) : le
  CSV source pèse 100 Mo et ne touche jamais le navigateur ; la CI ne dépend
  pas du seau du ministère ; le fichier servi n'entre ni dans le budget
  bundle ni dans le précache. Un parcours E2E charge l'index RÉEL du dépôt :
  s'il ne trouvait rien entre Paris et Lyon, c'est l'index qui serait cassé.
- **La page « Lieux d'exception »** du planificateur : détour maximal 5/10/
  20 min, calcul LOCAL sur le tracé (même mécanique que les bornes), trente
  lieux au plus — les plus proches du tracé — remis dans l'ordre du chemin,
  marqueurs sur la carte, et « Passer par là » qui fait du monument une
  ÉTAPE du trajet et recalcule. L'approximation est écrite : le détour est
  estimé à vol d'oiseau, la route réelle peut faire plus.

551 tests unitaires (+5), 163 parcours E2E (+2).

## [0.39.1] — 2026-08-27 — Les commodités en puces à pictogrammes (PR #55)

« Restautoroute affiche des informations claires avec de beaux logos toutes
les commodités […] alors que maps.infonovice.fr affiche uniquement une
liste » (Armelin, 27/08). Le chantier était de PRÉSENTATION — les données
sont celles de la PR #29, aucun appel de plus.

- Les commodités d'un arrêt s'affichent en PUCES : pictogramme du type
  DESSINÉ PAR LE CODE (pompe, couverts, tasse, WC — jamais un logo
  d'enseigne, marques déposées ; le nom s'écrit en toutes lettres à côté),
  et la distance qui décide — « 60 m » vaut le détour à pied, « 800 m » non.
- Douze puces au plus, le reste COMPTÉ : une grande aire porte trente
  commodités, et trente puces referaient le mur qu'on voulait abattre.
- Le même picto rejoint la liste de la fiche de borne — une seule famille
  visuelle, vérifiée par capture avant livraison.
- La phrase d'avant (« UNE PHRASE, PAS UNE LISTE ») était le bon choix dans
  un accordéon dense ; le planificateur en pages a la place, et la demande
  du 27/08 est explicite. La décision précédente est remplacée, pas oubliée.

## [0.39.0] — 2026-08-27 — Les péages du trajet, nommés (PR #54)

Le verdict de l'étude du 27/08 appliqué : les péages ne s'évitent pas (le
moteur public n'a pas de clause — mesuré PR #6), ils se RELÈVENT. Un bouton
dans la page Options : « Relever les péages du trajet » — un appel Overpass
au clic, jamais au fil de la carte.

- **Une gare n'est pas un nœud** : OSM cartographie souvent CHAQUE CABINE
  d'une barrière (une par voie). Les cabines à moins de 500 m d'avancement
  fondent en une gare, qui porte le premier nom déclaré du groupe — « 2 gares »
  là où le fichier dit quatorze nœuds.
- **La requête décrit le tracé par une polyligne décimée** (un point par
  kilomètre, plafonnée à 400 points) ; le rayon de 400 m absorbe l'écart des
  cordes dans les courbes, et le filtre EXACT se refait localement sur le
  vrai tracé — la première écriture du parcours E2E a d'ailleurs posé une
  cabine à 6 km de la ligne, et le filtre l'a écartée comme il devait.
- **Les limites en toutes lettres** : source OpenStreetMap (une gare absente
  de la carte n'est pas relevée), et le TARIF n'y figure pas — le promettre
  serait inventer.

546 tests unitaires (+10), 161 parcours E2E (+2).

## [0.38.0] — 2026-08-27 — La caméra rendue à l'usager (PR #53)

La première des quatre PR du cadrage navigation mobile
(docs/navigation-mobile.md), née du retour le plus concret d'Armelin : « je ne
peux plus dézoomer sur la carte car le zoom sur ma position se force
automatiquement ».

- **Un geste suspend la caméra de suivi** — glisser, molette, rotation. Le
  discriminant est l'`originalEvent` de MapLibre : nos propres `easeTo` n'en
  portent pas. La molette a demandé son propre écouteur : pendant l'animation
  du suivi (800 ms sur 1 000), son `zoomstart` est avalé.
- **« Recentrer » flotte sur la carte** quand la caméra est suspendue ; vingt
  secondes d'immobilité la rendent aussi — chaque nouveau geste repousse le
  compteur.
- **L'écran reste allumé pendant le suivi** (Screen Wake Lock) : un téléphone
  qui se verrouille au premier feu rouge n'est pas un suivi. Le verrou est
  repris au retour d'arrière-plan, RENDU à l'arrêt — le même devoir que le
  `clearWatch` — et son échec est bénin (l'écran suit le réglage du
  téléphone, comme avant).
- **Le bandeau se réduit** — « le cartouche en bas prend 1/3 de l'écran » :
  réduit, il garde la manœuvre, le restant et les boutons ; la note de limite,
  lue au démarrage, se range.

536 tests unitaires, 159 parcours E2E (+3 : caméra suspendue et rendue,
verrou compté demandé/rendu, bandeau mesuré plus petit).

## [0.37.0] — 2026-08-27 — « Nom de station contient… » (PR #52)

Le filtre né du cas IZIVIA/McDonald's : « IZIVIA FAST a fait un partenariat
avec McDonald […] ce serait bien de distinguer ces deux types de stations. »
Mesuré d'abord : les stations en restaurant portent bien le nom dans
`nom_station` (~36 lignes sur les 2 484 d'IZIVIA FAST), en graphies
inconstantes — « Mc Donald's », « McDonald's », doubles espaces, espace sans
chasse en fin de nom. D'où un filtre GÉNÉRIQUE par sous-chaîne, et non un cas
spécial McDo :
- au-delà du zoom 12, il part AU SERVICE en `suggest()` — le plein-texte du
  portail, vérifié par appel réel (36 lignes pour « Donald », zéro pour un
  `like` : le portail compare des mots entiers) ; un tri local d'un ensemble
  plafonné à 100 mentirait ;
- en deçà, il s'applique à l'index national en mémoire, APLATI : casse,
  accents et ponctuation ne comptent pas — « mcdonald » trouve les deux
  graphies, « beziers » trouve « Béziers-Frigoulas » ;
- débounce de 400 ms (chaque frappe partirait sinon au portail), persisté
  avec les autres filtres, restauré au chargement.

536 tests unitaires (+4 sur les chaînes réelles du fichier), 156 parcours E2E.

## [0.36.1] — 2026-08-27 — Les six études du mandat, verdicts datés (PR #51)

Aucun code : deux documents qui décident. docs/etudes-mandat-27-08.md rend
ses verdicts — API produits (bibliothèque partagée maintenant, proxy jamais,
API HTTP avec le backend premium seulement), péages (nommer oui, éviter non),
restauration (chantier de présentation), monuments (Mérimée sans clé, trois
mesures avant la PR), badges e-MSP (écarté : aucune source publique),
alternatives (« comparer avec/sans autoroute » plutôt qu'un faux A/B/C).
docs/navigation-mobile.md cadre le suivi téléphone en quatre PR et deux
études, wake lock en tête — sans renier « le suivi refuse de s'appeler
navigation ».

## [0.36.0] — 2026-08-27 — Sept retours d'interface, et un « réservé » qui n'interdit rien (PR #50)

La suite du mandat du 27/08 : les retours d'interface, chacun traité pour ce
qu'il révélait.

- **« Accès réservé » ne veut pas dire « interdit »** : « il y a des bornes où
  je vais charger qui sont taguées accès réservé alors que ça fonctionne très
  bien avec mon badge ». Le schéma IRVE ne connaît que deux états, et
  « réservé » couvre autant la flotte fermée que la borne ouverte à quiconque
  porte le badge de l'opérateur. Le bandeau nomme désormais la condition —
  badge, clientèle ou résidents — et invite à vérifier, au lieu de condamner.
  EN CHEMIN, une mesure : 240 lignes du fichier portent « Accès libre » dans
  QUATRE encodages estropiés (« Accs libre », « Acc¸s libre »…) — producteurs
  en Latin-1 ou Mac-Roman. La comparaison stricte les rendait « non
  déclarés » ; le motif les rattrape, tests sur les chaînes réelles.
- **L'encart d'installation ne se propose qu'au mobile** : sur ordinateur,
  Chrome affiche déjà sa propre icône d'installation — le bouton la doublait.
- **« Télécharger », pas « Charger »** : la liste déroulante de l'étendue du
  réseau national se confondait avec le filtre de puissance. Elle décide de ce
  qu'on TÉLÉCHARGE et garde hors ligne ; le filtre trie ce qui s'AFFICHE. Les
  libellés le disent désormais.
- **Les éclairs harmonisés** : la légende et la fiche affichaient l'émoji ⚡,
  jaune ; la carte dessine des éclairs blancs. Le même tracé SVG partout.
- **Les favoris se renomment** — « un displayname plus facile à visualiser » :
  édition en place (✎, Entrée valide, Échap annule), et l'adresse d'origine
  descend en SOUS-TITRE — « Maison de Mamie » n'aide que si l'on peut encore
  situer où c'est. L'export/import la transporte.
- **Le véhicule dit sa génération et son WLTP** : « un Xpeng G6 2024 n'a pas
  les mêmes caractéristiques que les nouveaux G6 2026 » — exact : le restylé
  passe à 80,8 kWh 5C sous 800 V, 451 kW en crête, 525 km WLTP (sources
  automobile-propre et L'argus, dans le catalogue). Le champ « années » n'est
  rempli QUE là où il est sourcé, la fiche constructeur s'affiche sous le
  choix, et la borne de vraisemblance des tests (400 kW) est relevée à 500 —
  la réalité l'avait dépassée.
- **Le bouton « Transports en commun » reste, ET la question est consignée** :
  Armelin n'en voit pas la plus-value visuelle. La couche montre bien les
  véhicules (cercles aux couleurs des réseaux, zoom ≥ 10, trois réseaux
  cochés au plus) — supprimer un travail mesuré de la PR #16 sur une
  impression demande une contre-mesure : la décision lui revient, écrite dans
  la ROADMAP.

532 tests unitaires, 154 parcours E2E.

## [0.35.2] — 2026-08-27 — Ménage des dépendances (PR #49)

ESLint 10.9.0 et Vite 8.2.2 (mineures Dependabot), vérifiées par toute la
chaîne. TypeScript 7.0.2 essayé et ÉCARTÉ avec la preuve : `tsc` passe sans
une erreur, mais typescript-eslint refuse de démarrer (« does not support
TS 7.0 », support annoncé pour ≥ 7.1). La chaîne de lint est une porte de
CI ; à reprendre quand elle suivra.

## [0.35.1] — 2026-08-27 — Le repère principal rendu aux lecteurs d'écran (PR #48)

`role="application"` posé sur `<main>` écrasait le point de repère principal :
un lecteur d'écran ne trouvait plus « le contenu principal » (audit Lighthouse
du 26/08). Le rôle vit désormais sur un conteneur interne — qui EMPORTE l'id
`#carte` : ni la feuille de style ni les trente parcours E2E qui le désignent
n'ont bougé, et `#carte` reste le nœud que MapLibre reçoit. Un parcours E2E
verrouille la structure : `<main>` sans rôle, l'application DANS le repère.

## [0.35.0] — 2026-08-27 — Le plan se règle, et se choisit sur la carte (PR #47)

Session mandatée « en autonomie » par Armelin, avec une vingtaine de retours
triés dans la ROADMAP. Cette PR livre le premier d'entre eux — le cœur du
planificateur EV.

### Le plafond de charge, et un plafond qui était mort

« Spécifier à combien de pourcentage de recharge maximale on souhaite partir
de la borne. Par exemple, filtré à 80 % maximum. » En l'implémentant, la
relecture a montré que le « plafond de confort » à 80 % du modèle ne tronquait
JAMAIS rien : sa clause d'échappement relevait la limite à 100 dès que le
besoin dépassait 80, et en dessous on chargeait le besoin exact. Du code qui
avait l'air d'une prudence, et qui n'en était pas une. Le nouveau réglage
(« Repartir des bornes au plus à » — 80/90/au besoin) est un plafond DUR : il
peut ajouter des arrêts, et quand il rend le trajet infaisable, le refus le
NOMME — « Vous pouvez aussi relever le plafond de charge. »

Au passage, un epsilon dans la comparaison d'arrivée : chaque charge vise
EXACTEMENT la cible, et l'arithmétique flottante rendait un 9,999 999 99 « en
dessous » d'une cible de 10 — un arrêt de plus réclamé pour un billionième.

### « Arriver aux bornes avec au moins »

Le réglage demandé (« choisir à combien de pourcentage de batterie il souhaite
arriver sur une borne ») EXISTAIT — c'est la réserve — sous l'intitulé « Ne
jamais descendre sous », qui ne répondait pas à la question posée. Renommé, et
enrichi d'un cran à 30 %.

### Le mode trajet : la carte s'assainit

Le plan affiché, « toutes les autres bornes de France disparaissent de la
carte ». Les bornes nationales s'effacent — et leur couche CESSE DE CHARGER,
pas seulement d'afficher : des punaises invisibles qui interrogent un portail
public seraient un gâchis silencieux. Restent le corridor du trajet (icônes de
puissance, cliquables, filtrées par les réseaux préférés — les bornes écartées
au « − » restent visibles : on revient sur un refus, pas sur une borne
invisible) et les arrêts du plan en pastilles numérotées — le « 2 » de la
carte est le « 2. » de la liste. Le volet des couches DIT ce qui se passe.
Effacer ou recalculer le trajet rend la carte.

### La fiche d'une borne commande le plan

« Sélectionner une borne proposée pour en voir son détail et décider de la
retirer » ; « sélectionner une borne non proposée et proposer de l'ajouter ».
Le cartouche de détail porte désormais « Retirer cet arrêt du plan de
recharge » ou « Ajouter au plan de recharge » — sur les bornes du corridor
seulement : hors trajet, aucun bouton qui mènerait à un plan impossible.

530 tests unitaires, 149 parcours E2E.

## [0.34.0] — 2026-08-27 — Un seul bouton, des pages, et 136 véhicules (PR #46)

Sept retours du 26/08. La refonte de l'interface qu'Armelin décrivait est
faite ; ce qui reste — choisir ses arrêts SUR LA CARTE — vient ensuite.

### Le planificateur en pages

« Au lieu d'ouvrir une nouvelle page à chaque fois qui soit propre et sans
nuisance graphique avec un bouton retour. » Cinq volets dépliables dans une
colonne de trois cents pixels formaient un couloir : une feuille de route de
quatre-vingts étapes repoussait la météo hors de l'écran, et retrouver le
résumé demandait de remonter à l'aveugle. **Une page à la fois, un titre, une
flèche.**

### Un seul bouton, plus trois

« Un seul bouton est plus efficace à comprendre que trois boutons où il faudra
se rappeler dans quel menu on peut trouver quelle option. » Le véhicule et les
couches deviennent des **pages** du planificateur. Leur logique ne bouge pas :
seule leur enveloppe disparaît.

Deux menus, parce qu'il y a deux sortes de pages : celles qui ne dépendent pas
d'un trajet — véhicule, couches, options — restent toujours accessibles ; les
autres n'ont rien à montrer tant qu'aucun trajet n'existe.

### « Partager » plutôt que GPX et KML

GPX et KML sont des mots de métier ; partager est un geste. Les deux fichiers
restent derrière, avec une phrase disant à quoi chacun sert.

### La destination suffit

« Une fois qu'on a mis le champ destination, ça calcule automatiquement par
rapport à notre position actuelle. » C'est fait — **mais la position n'est
jamais demandée d'office** : on se sert de ce qu'on a, parce que l'usager a
pressé « Me localiser ». La contrainte 4 du projet ne se négocie pas pour un
confort.

### Le reste des retours

- **Les titres qui se chevauchent** : une balise `legend` est rendue à cheval
  sur la bordure de son `fieldset`. Invisible tant que les cadres étaient
  plats ; depuis qu'ils sont arrondis, la légende sortait de sa carte.
- **« Allego - Burger King Chelles Sud (1) »** : le même défaut que la carte
  avait connu, dans l'autre panneau. J'avais corrigé le regroupement par
  exploitant côté couches et oublié le planificateur.
- **Aucun bouton pour aller vers une borne** : il fallait relever son adresse
  et la retaper, pour un point qu'on désignait du doigt.
- **« Carrefour » sans adresse** : le trajet partait des bonnes coordonnées,
  mais rien ne permettait de le vérifier.
- **Ni position, ni domicile, ni favoris en départ** : des raccourcis
  paraissent sous chaque champ.
- **Le rayon d'action sans position** : j'avais défendu l'inverse. Un rayon
  centré ailleurs que sur la voiture ne répond pas à une autre question — il
  répond à la même, faussement.
- **136 modèles, 32 marques**, groupés sous leur marque.

525 tests unitaires, 144 parcours E2E.

## [0.33.1] — 2026-08-26 — Une seule surface dans la colonne de gauche (PR #45)

Ce que les mesures de texte ne voyaient pas. Le cartouche de détail et les
volets du rail occupent le **même bord de l'écran** : ouverts ensemble, le
premier recouvre le second — les filtres des bornes passaient sous la carte de
détail. Leurs textes ne se recouvrent pas ; c'est la **surface entière** qui
masque l'autre, et c'est aussi un chevauchement.

Les deux sont désormais exclusifs, dans les deux sens : ouvrir le cartouche
referme le volet, ouvrir un volet referme le cartouche. Un parcours mesure le
croisement des rectangles et échoue s'il revient.

515 tests unitaires, 130 parcours E2E.

## [0.33.0] — 2026-08-26 — Quatre retours, et un compte faux (PR #44)

Armelin a rouvert la production. Quatre remarques, dont une qui a fait tomber
**un défaut grave livré la veille**.

### Le compte des points de charge était faux — six fois et demie trop

`nbre_pdc` porte le total de la STATION, répété à l'identique sur chacune de
ses lignes. L'index le SOMMAIT. Mesuré sur « Brico - Hannut » : **6 points de
charge réels, 36 annoncés**. À l'échelle du pays, **496 886 points annoncés
pour 76 024 réels**. Le pire est qu'un tel nombre reste crédible — personne ne
compte les bornes d'une aire pour vérifier. Corrigé en `max(nbre_pdc)`, et
vérifié sur les données réelles : Brico-Hannut affiche 6, la médiane nationale
est de 4 points par station.

### « Plusieurs réseaux que j'ai l'habitude d'utiliser n'y figurent pas »

Deux causes, mesurées.

**La liste s'arrêtait aux douze premiers.** IZIVIA FAST était treizième,
Atlante dix-huitième, ALLEGO vingt-deuxième. Un champ de recherche remplace la
troncature muette, et le panneau DIT combien il en cache.

**Et le regroupement portait sur le mauvais champ.** Sur les 14 133 stations
rapides, `nom_enseigne` forme **1 799 groupes dont 1 314 d'une seule station** :
certains producteurs y écrivent le nom du site — « Fastned Yvré L'Evèque »,
« Atlante - Montauban - Aldi », « IONITY GmbH IONITY Vrigny ». Fastned occupait
ainsi quatre cents entrées d'une station chacune et **n'apparaissait nulle part
sous son nom**. `nom_operateur` en forme **140**. Le filtre groupe donc par
exploitant, et la requête au portail interroge le même champ.

Vérifié sur les vraies données : Fastned France (65), IZIVIA (1 290), R3 (155),
Allego (691), Ionity (301) — tous trouvables, chacun d'un bloc.

### « La carte n'affiche pas toutes les stations électriques de France »

C'était vrai, et le seuil de 50 kW en était la cause. Il reste le défaut — en
deçà on ne s'arrête pas en voyage — mais ce n'est plus une limite imposée :
**« Toutes les bornes » charge les 56 781 stations** (2,5 Mo, une demi-minute,
puis 190 ms en relecture). Le panneau annonce le poids ET l'attente.

Et il donne le point de comparaison, parce qu'il sera fait de toute façon :
l'Avere-France recensait **200 045 POINTS de recharge** au 31 juillet 2026,
quand nous comptons des **STATIONS**. Sans le dire, l'écart passe pour un trou
de quatre-vingt-dix pour cent.

### Les commerces alentour se cliquent

Leur nom mène à la carte, un second bouton au planificateur. Un défaut
découvert en l'écrivant : sans point de départ, le clic ne produisait **rien du
tout**, pas même un message — le garde-fou du calcul rendait la main en
silence. Il le dit maintenant.

### Le suivi dégage la vue

« Trop de cartouches masquent la navigation, comme la recherche d'adresse. »
Volets refermés, recherche d'adresse et pied de page effacés le temps du
trajet ; les boutons restent atteignables, et tout revient à l'arrêt.

### Et les textes qui se chevauchent

Le piège classique de flexbox : un enfant flexible a `min-width: auto`, donc il
refuse de descendre sous la largeur de son plus long mot. Une adresse
d'autoroute débordait de sa colonne au lieu de revenir à la ligne — ce qui
n'arrive qu'avec un texte assez long, d'où sa survie aux relectures. Un
parcours mesure désormais les RECTANGLES de tous les textes du cartouche et
échoue au moindre recouvrement.

515 tests unitaires (497 avant), 129 parcours E2E (124 avant).

## [0.32.1] — 2026-08-26 — Un réseau, une case (PR #43)

Défaut trouvé **dans ce qui venait d'être livré**, en regardant la production :
la liste des réseaux proposait « LIDL (446) » ET « Lidl France (434) ».

**Mesuré sur l'index lui-même** : les 14 133 stations portent **2 615
écritures** d'enseigne, dont **onze groupes** désignent le même réseau sous
deux ou trois orthographes — **2 098 stations, 15 %** du réseau rapide
français. Cocher « LIDL » écartait donc 434 stations Lidl : un filtre qui ment
sans le dire, exactement le défaut que l'index venait de corriger ailleurs.

- Les écritures d'un même réseau **fondent en une case**, sous la variante la
  plus répandue, avec le compte cumulé.
- **La normalisation est volontairement timide** : casse, accents, ponctuation,
  et le seul mot « France ». Fondre à tort deux réseaux distincts serait un
  défaut PIRE que celui qu'on corrige — il ferait espérer une borne
  inaccessible. Vérifié sur les données réelles : 2 615 écritures deviennent
  2 603 groupes, soit exactement les onze fusions attendues et aucune autre.
- « France » est retiré **en tant que mot**, par découpage : une substitution
  de chaîne aurait amputé « Francelec » de ses six premières lettres.
- **Les écritures voyagent avec le libellé.** À partir du zoom 12 les bornes
  viennent du portail, qui compare des chaînes exactes : n'envoyer que le
  libellé canonique aurait simplement déplacé le défaut du local vers le
  distant.

497 tests unitaires, 124 parcours E2E.

## [0.32.0] — 2026-08-26 — Les onze retours du terrain (PR #32)

Armelin a testé la production le 25/08 et rendu onze remarques, captures à
l'appui. Elles sont toutes traitées ici. Trois d'entre elles étaient de vrais
défauts, deux touchaient à la structure de l'interface, et l'ensemble a fait
remonter **six défauts silencieux** que personne n'avait vus.

### Les bornes se voient enfin partout

- « Les points de charge ne s'affichent qu'entre 0 et 1 km de zoom » et « le
  filtre réseau devrait fonctionner quel que soit le niveau de zoom » avaient
  la **même cause** : les portails Opendatasoft plafonnent à 100
  enregistrements. Demander la France entière rendait cent bornes au hasard —
  pire qu'un refus, parce qu'un tel affichage ment sans le dire.
- **UN INDEX NATIONAL** le remplace : 14 133 stations de 50 kW et plus,
  **709 Ko en une seule requête** (mesuré), gardés en local, rafraîchis au
  mois. Sous le zoom 12 la carte les montre en amas ; au-dessus, la couche par
  emprise reprend la main. La liste des réseaux devient nationale et ne bouge
  plus quand la carte bouge.
- L'index est **aussi le choix frugal** : la couche par emprise émet une
  requête par déplacement de carte, lui n'en émet qu'une par mois. Et il répond
  **hors ligne**, ce qui prolonge la promesse de la PR #17.
- Le planificateur s'en sert aussi. Il émettait six requêtes plafonnées à cent
  et pouvait déclarer un trajet infaisable parce que la borne salvatrice était
  la cent-unième de son tronçon.

### Le cartouche de détail d'une borne

- « On ne peut pas cliquer sur un point de charge pour avoir son détail, ni le
  nom de l'opérateur ». La bulle faisait quatre lignes ; le fichier IRVE porte
  quarante champs. Le cartouche en montre six rubriques espacées, sur le modèle
  qu'Armelin a montré.
- **L'accès réservé passe en tête** : 23 901 stations sur 224 541 (11 %) sont
  fermées à une flotte ou à des résidents, et l'ancienne bulle les affichait
  comme les autres — elle envoyait donc vers des bornes inutilisables.
- **Le téléphone de l'opérateur** (renseigné 170 072 fois) devient un lien
  `tel:` : on le cherche quand la borne refuse de démarrer.
- **Les commodités alentour** avec leur distance, triées de la plus proche.
- **Ce qui manque est ÉCRIT** : aucune occupation en direct (aucune source
  publique française ne la diffuse nationalement), et un tarif renseigné sur
  24 % des lignes seulement, en texte libre, rendu tel quel.

### La main sur le plan de recharge

- « Des + et des − pour choisir moi-même les arrêts » et « filtrer par réseaux
  préférés » : les deux y sont, avec la liste complète des bornes du trajet.
- Un arrêt **imposé peut ne rien charger** — on s'arrête aussi pour déjeuner —
  et le plan ne charge plus que ce qu'il faut pour rallier le point de passage
  suivant, là où il visait toujours la destination.

### La durée ne ment plus

- « La durée totale ne précise pas si le temps de charge est compris ». Elle
  affichait le temps de **conduite seul**, sans le dire : sur un trajet
  électrique long, l'écart se compte en heures. Le résumé annonce le total, sa
  décomposition, et « hors recharge » tant qu'aucun plan n'existe.

### Un catalogue de véhicules, et un suivi d'itinéraire

- **Quarante modèles** pré-remplissent le profil. Aucune source publique
  française ne donne les capacités de batterie (691 jeux data.gouv.fr vérifiés,
  ADEME vérifiée) : la liste est écrite à la main et le dit. L'autonomie WLTP
  est annoncée pour ce qu'elle est, et le coefficient autoroutier (0,63) est
  présenté comme une hypothèse du projet, calibrée sur un relevé réel.
- **« Démarrer le suivi »** existe enfin. Il s'appelle SUIVI et non navigation,
  et il l'écrit à l'écran : ni voix, ni recalcul si l'on quitte la route.
  Quitter la route **se dit**, plutôt que de continuer à guider sur une
  instruction périmée. Il annonce le prochain arrêt de recharge — ce qu'aucune
  application de navigation généraliste ne porte.

### L'ergonomie : une frontière déplacée

- « La recherche de point de charge devrait être dans le menu de gauche », et
  « jongler entre les deux menus nuit à l'ergonomie ». Chercher une borne n'est
  pas régler l'affichage de la carte, c'est préparer un trajet : le volet passe
  à gauche, avec les stations-service et les parkings.
- « Tous les menus sont des accordéons qui scrollent » : **un seul sous-volet à
  la fois** dans le planificateur, qui en ouvrait cinq ensemble.
- Les anneaux d'autonomie suivent la **position GPS** et non le centre de la
  carte, et l'interface dit laquelle des deux ancres sert. Domicile et travail
  se posent d'un bouton « Définir ici ». Le haut-droit ne porte plus que le
  menu ; zoom, boussole et localisation descendent.

### Six défauts silencieux, levés en chemin

1. `Number(null)` vaut **zéro** : une ligne sans longitude posait la station au
   large du golfe de Guinée, hors champ d'une carte de France, sans erreur.
2. La restauration IndexedDB du panneau véhicule, asynchrone, **écrasait un
   choix déjà fait** : la case du rayon d'action se recochait toute seule.
3. `#poser()` **abandonnait en silence** quand le style n'était pas prêt :
   décocher les anneaux ne faisait alors rien.
4. Un refus de plan **effaçait les réglages qui l'avaient causé** : l'usager
   voyait le mur et n'avait plus rien pour le contourner.
5. Le volet des bornes **perdait sa nature de surface de travail** en changeant
   de côté, et se refermait à chaque clic sur la carte.
6. **Trois zones de défilement imbriquées** rendaient une case à cocher
   inatteignable : son rectangle existait, mais le clic tombait à côté.

Et une leçon de méthode, consignée : la suite E2E était **verte avant
reconstruction de `dist/`**. Elle ne prouvait rien. Treize parcours ont ensuite
rougi.

**Chiffres.** 490 tests unitaires (386 avant), 124 parcours E2E (100 avant).
Bundle hors MapLibre : 64 Ko gzippés sur 300 autorisés.

## [0.31.1] — 2026-08-26 — Lighthouse : 100 sur les trois axes

- Audit après une journée de changements d'interface, comme le projet l'exige
  (« Lighthouse ≥ 90 »). Départ : 96 / 96 / 100. Arrivée : **100 / 100 / 100**.
- UNE RÉGRESSION À MOI, corrigée : le bouton du menu affichait « Menu » mais
  son nom accessible ne contenait pas ce mot. Critère WCAG « Label in Name » —
  quelqu'un pilotant à la voix aurait dit « Menu » sans rien activer.
- Les liens de l'attribution IGN ne se distinguaient que par leur couleur
  (WCAG 1.4.1) : ils sont soulignés.
- `frame-ancestors` est RETIRÉ des cinq pages. Le navigateur l'ignore quand il
  vient d'une balise `<meta>` — il le dit lui-même dans la console. Il ne
  protégeait donc de rien tout en polluant le journal, ce qui masque les vraies
  erreurs. La protection contre l'encadrement demande un en-tête HTTP, que
  GitHub Pages ne permet pas : limite écrite en commentaire plutôt que déguisée
  en directive inopérante, et un test empêche son retour par bonne intention.

## [0.31.0] — 2026-08-26 — Les panoramas 360 s'explorent (PR #31)

- Les photos Panoramax équirectangulaires ne sont plus affichées à plat : on
  fait glisser pour regarder autour, ou l'on utilise les flèches du clavier.
  C'était une limite inscrite à la ROADMAP depuis la PR #12.
- LA BIBLIOTHÈQUE N'ÉTAIT PAS NÉCESSAIRE : 2 Ko gzippés écrits à la main
  (bundle 40,5 → 42,5 Ko sur 300 autorisés), contre environ deux cents pour un
  visualiseur du commerce. Même arbitrage que le décodeur protobuf de la PR #16.
- Une photo ORDINAIRE ne passe pas par WebGL : le rendu coûte une texture en
  mémoire vidéo, on ne l'engage que pour ce qui est vraiment un panorama
  (rapport 2:1, à deux pour cent près).
- REPLI SOIGNÉ À CHAQUE ÉTAGE : sans WebGL, si la texture est refusée, ou si
  l'image ne se charge pas en mode anonyme, la photo à plat reste affichée.
  Mieux vaut une image dégradée que rien.
- TROIS DÉFAUTS TROUVÉS PAR LES TESTS : une image d'une autre origine contamine
  le canevas et WebGL la refuse — il faut la demander en mode anonyme
  (Panoramax répond bien `Access-Control-Allow-Origin: *`, vérifié) ; l'erreur
  s'échappait au lieu de retomber sur l'image à plat ; et `display: block`
  l'emportait sur l'attribut `hidden`, si bien que la photo à plat restait
  affichée sous le panorama.

## [0.30.0] — 2026-08-26 — Filtrer les bornes par réseau (PR #22bis)

- Les réseaux proposés sont ceux PRÉSENTS DANS LA VUE, avec leur nombre de
  bornes, du plus fourni au moins fourni. Une liste figée de centaines
  d'enseignes nationales — dont beaucoup sont un hôtel isolé — aurait proposé
  des cases creuses.
- Ils se chargent AVEC la couche, jamais à part : une facette de plus par
  déplacement aurait doublé les appels au portail.
- Une facette en panne N'EMPORTE PAS les bornes : elle n'est qu'un confort de
  filtrage, et son échec ne doit pas priver l'usager de la couche.
- Plafonnés à douze, mais un réseau DÉJÀ COCHÉ reste affiché même hors
  plafond — sinon un filtre actif deviendrait invisible, donc impossible à
  retirer.

## [0.29.1] — 2026-08-26 — La marge d'arrivée se règle

- « Arriver avec 30 % » n'est pas le même trajet qu'« arriver avec 5 % » : la
  marge décide du nombre d'arrêts et du temps passé à charger. La laisser codée
  en dur imposait une prudence à tout le monde.
- Deux réglages : la charge voulue À L'ARRIVÉE, et la réserve qu'on refuse
  d'entamer EN ROUTE. Ils refont le plan, mais seulement section ouverte.
- Le garde-fou anti-recalcul est remis à zéro à chaque changement — sans quoi
  il aurait avalé le réglage, exactement comme le seuil de vue l'avait fait
  pour les filtres de bornes.

## [0.29.0] — 2026-08-26 — Commodités des aires (PR #29)

- Chaque arrêt de recharge peut dire ce qu'on trouve sur place : station-service,
  restauration, café, toilettes, avec l'enseigne quand elle est connue.
- L'ENSEIGNE N'EST PAS SUR L'AIRE — une aire sur 698 porte une balise `brand`.
  Elle est sur les objets à l'intérieur, dont 74 % portent une identité. On
  interroge donc autour du point d'arrêt, jamais l'aire.
- Par le MIROIR FRANÇAIS d'OpenStreetMap France, pas l'instance allemande.
- À LA DEMANDE, un arrêt à la fois : Overpass est un service bénévole, et on ne
  l'interroge pas pour quatre arrêts au cas où l'usager regarderait.
- En surcharge, Overpass rend du HTML et non du JSON. Le message reste français
  et le bouton réessayable.
- LA CSP A FAIT SON TRAVAIL : la requête était bloquée tant que l'origine
  n'était pas déclarée. Ajoutée à `connect-src` ET à la liste blanche du
  parcours de souveraineté — une origine ne s'ajoute jamais par accident.

## [0.28.0] — 2026-08-25 — Arrêts de recharge suggérés (PR #28)

- Les arrêts sont POSÉS SUR LA CARTE, et un clic sur leur nom y vole : une
  liste qu'on ne peut pas situer oblige à chercher des yeux ce que
  l'application sait déjà.

- Le planificateur propose ses arrêts : où s'arrêter, avec quel pourcentage de
  batterie on y arrive et on en repart, combien de minutes de charge, et le
  pourcentage à l'arrivée. Le calcul est LOCAL ; le seul appel réseau cherche
  les bornes le long du tracé, plafonné à six tronçons depuis la PR #11.
- ON N'ARRIVE JAMAIS SOUS LA RÉSERVE. Arriver à une borne à 2 % n'est pas un
  plan, c'est un pari.
- ON NE FAIT PAS LE PLEIN : au-delà de 80 % la charge s'effondre, et remplir à
  chaque arrêt fait perdre plus de temps qu'il n'en gagne. Mais le plan monte
  au-delà quand le dernier tronçon l'exige — vingt minutes valent mieux qu'un
  refus infondé.
- ET IL SAIT DIRE NON, tôt, avec le kilomètre exact où la réserve serait
  entamée. Un plan bancal qui laisse découvrir le trou à 8 % de batterie est
  pire que l'aveu.
- Le profil véhicule accepte désormais la PUISSANCE DE CHARGE MAXIMALE : sans
  elle, on promettrait des temps de charge qu'aucun véhicule ne tient —
  brancher une VF8 sur 350 kW ne charge pas plus vite que sur 150.
- CE QUE LE MODÈLE IGNORE est écrit sous le plan : ni le relief, ni le vent,
  ni le trafic, ni la vraie courbe de charge, qui dépend de la température de
  la batterie et qu'aucune source publique ne donne.
- DEUX DÉFAUTS TROUVÉS PAR LES TESTS : le rayon de recherche était passé en
  kilomètres à un paramètre qui attend des MÈTRES — dix mètres au lieu de dix
  kilomètres, aucune erreur, juste un résultat vide ; et une fixture annonçait
  465 km sur un tracé en ligne droite de 390, si bien que les avancements et
  la distance ne parlaient pas de la même échelle.

## [0.27.0] — 2026-08-25 — Deux points d'entrée, pas six (PR #27)

- À GAUCHE LE TRAJET (itinéraire, véhicule) ; EN HAUT À DROITE LES RÉGLAGES,
  derrière un menu unique : couches d'information, lieux enregistrés, fond de
  carte. Six pastilles de même poids ne hiérarchisaient rien, et le rail
  débordait de l'écran dès qu'un volet s'ouvrait.
- Le menu est posé EN DERNIER dans la colonne de droite, et ce n'est pas un
  détail d'ordre : son panneau s'ouvre sous son bouton. Placé avant, il
  recouvrait « Me localiser » — une fonctionnalité rendue inatteignable par
  une décoration. Un parcours E2E compare désormais sa boîte à celle de CHAQUE
  contrôle.
- Les trente-cinq parcours qui cliquaient un volet posé à même la carte
  passent par un utilitaire indifférent au placement : un futur déménagement
  ne touchera qu'un seul fichier.
- DÉFAUT ATTRAPÉ AU PASSAGE : le menu construisait son squelette à l'attache
  au DOM, alors que les panneaux venaient s'y ranger avant. Cinq volets
  restaient ORPHELINS, hors du DOM, sans la moindre erreur — un `return`
  silencieux avait avalé la panne. Le squelette se construit désormais à la
  demande, et l'absence de conteneur lève au lieu de se taire.

## [0.26.0] — 2026-08-25 — Les bornes portent leur puissance (PR #26)

- Un à trois éclairs sur chaque borne : jusqu'à 50 kW, de 50 à 150, au-delà.
  Ce que l'usager cherche des yeux n'est pas l'enseigne mais « puis-je
  recharger vite ici » — un logo de réseau l'oblige à savoir ce que ce réseau
  déploie.
- LES ICÔNES SONT DESSINÉES PAR LE CODE, sur un canevas, au démarrage. Le
  style n'embarque ni glyphes ni sprites (choix de la PR #2), et un PNG déposé
  au dépôt serait un binaire opaque — ce que la PR #21 s'interdit. Ce fichier
  se relit, se corrige et se voit en revue.
- Une puissance non déclarée porte une pastille NEUTRE, pas un éclair : une
  borne dont le producteur n'a rien dit ne doit pas se déguiser en borne lente.
- Le palier est écrit en toutes lettres dans la popup, avec le réseau et les
  connecteurs : les éclairs se voient, un lecteur d'écran ne voit rien.
- Une légende explique la lecture de la carte, sous les filtres.

## [0.25.0] — 2026-08-25 — Domicile et travail (PR #25)

- Deux repères à rôle unique, distincts des favoris : un favori est une
  collection ouverte que l'usager nomme, un repère est un rôle que
  l'application CONNAÎT. « Rentrer chez moi » doit être un geste, pas une
  recherche dans une liste.
- Ils se définissent par appui long, comme un favori, et le bouton n'ouvre
  qu'une fois l'adresse tranchée — sans quoi « chez moi » se figerait sous des
  coordonnées brutes.
- Tant qu'un repère n'est pas défini, l'interface écrit « non défini » plutôt
  que de se taire : une section vide n'apprend rien à personne.
- Ils vivent dans les préférences locales, donc dans l'export/import JSON de
  la PR #10 : ils suivent l'usager d'un appareil à l'autre sans qu'aucun
  serveur n'apprenne où il habite. C'est précisément la donnée qu'on ne
  confierait à personne.
- La validation n'accepte QUE les propriétés propres : un objet forgé par
  `Object.create({ lon, lat })` passait pour un repère valide. C'est le défaut
  attrapé à la revue du 22/08 sur les préférences POI, et il se reproduit
  partout où l'on lit une valeur venue du dehors.

## [0.24.0] — 2026-08-25 — Profil du véhicule et rayon d'action (PR #23-24)

- Un panneau « Véhicule » : batterie, santé (SOCE), charge (SOC) et autonomies
  constatées. TOUT RESTE DANS LE NAVIGATEUR — aucun compte, aucun serveur,
  comme les favoris de la PR #10.
- ON DEMANDE DES KILOMÈTRES, PAS DES kWh/100 km. Personne ne connaît sa
  consommation ; tout le monde sait jusqu'où il va avec une charge. Les
  consommations s'en déduisent, à un seul endroit — deux saisies pourraient se
  contredire.
- Trois anneaux d'autonomie sur la carte : ville, route, autoroute. Ce sont de
  vrais cercles GÉODÉSIQUES, pas des cercles en pixels : chaque sommet est à
  moins de 500 m du rayon demandé, vérifié jusqu'à la latitude de Dunkerque où
  un cercle tracé à l'écran se serait effondré.
- L'USURE SE DIT EN KILOMÈTRES : « 5,3 kWh perdus, soit environ 18 km
  d'autoroute » plutôt que « SOCE 94 % », qui ne dit rien à personne.
- ET CE QUE LE MODÈLE IGNORE EST ÉCRIT SOUS LE BILAN : ni le relief, ni le
  vent, ni la conduite. Tant qu'aucun véhicule n'est saisi, aucun anneau n'est
  dessiné — inventer une « voiture moyenne » afficherait un rayon crédible et
  faux.
- Le modèle est étalonné sur un véhicule RÉEL et ses relevés au compteur : une
  VinFast VF8, 87,7 kWh, SOCE 94 %, 400 km en ville, 280 sur autoroute. Le
  calcul les retrouve à quelques kilomètres près.

## [0.23.0] — 2026-08-25 — Filtres des bornes de recharge (PR #22)

- Les bornes se filtrent par PUISSANCE minimale (22 / 50 / 150 / 300 kW) et
  par CONNECTEUR accepté (CCS Combo, Type 2, CHAdeMO, prise domestique). Les
  champs existaient depuis toujours dans le jeu IRVE consommé par la PR #9 :
  l'application ne les demandait simplement pas.
- LES FILTRES PARTENT AU SERVICE, ils ne trient pas l'acquis. Le portail
  plafonne à 100 enregistrements : filtrer localement aurait trié un ensemble
  DÉJÀ TRONQUÉ et montré trois bornes CCS là où la zone en compte cinquante.
  Ce n'est pas une optimisation, c'est une question de justesse.
- Les connecteurs partent en OU : un véhicule accepte l'un OU l'autre, et
  exiger qu'une même borne les porte tous ne rendrait presque rien.
- Le réseau et les prises de chaque borne sont désormais rendus. L'ENSEIGNE
  prime sur l'opérateur — c'est le nom peint sur la borne, celui qu'on cherche
  des yeux depuis la route ; l'opérateur est souvent une société technique
  dont le nom ne figure nulle part.
- TROIS DÉFAUTS TROUVÉS PAR LES TESTS, aucun visible à l'œil : le champ du
  Type 2 s'appelle `prise_type_2` et non `prise_type_2` déduit du motif — un
  champ inexistant ne renvoie rien plutôt qu'une erreur ; la restauration
  asynchrone des préférences écrasait un réglage fait entre-temps ; et le
  seuil anti-rechargement avalait les changements de filtre, si bien que
  cocher « CCS Combo » ne changeait rien à l'écran.
- Le filtre par RÉSEAU n'est pas livré : il demande une requête de facettes
  pour proposer les enseignes présentes dans la vue. Promis à personne.

## [0.22.1] — 2026-08-25 — Montées de version : sept sur huit

- Vite 8, ESLint 10, `@types/node` 26 et les quatre actions GitHub
  (checkout v7, setup-node v7, upload-pages-artifact v5, deploy-pages v5)
  passent : 253 tests unitaires, 44 parcours E2E, lint et build verts.
- Vite 8 a exigé une migration : Rollup n'accepte plus `manualChunks` en
  objet. La forme fonction remplace `{ maplibre: ['maplibre-gl'] }`, et
  MapLibre reste isolé dans son morceau (251,7 Ko gzippés) — le budget
  applicatif des 300 Ko n'est pas entamé.
- TYPESCRIPT 7 EST REFUSÉ, avec sa preuve : `typescript-eslint does not
  support TS 7.0`. La chaîne de lint le bloque, pas notre code. La montée
  attendra que `typescript-eslint` suive ; TypeScript reste en 5.9.3.

## [0.22.0] — 2026-08-25 — Ergonomie : trois zones, plus de superposition

- Les six pastilles flottantes de gauche devenaient un piège : le panneau
  ouvert se posait SUR les boutons voisins, au point qu'ils n'étaient plus
  seulement masqués mais INATTEIGNABLES — Playwright n'arrivait plus à cliquer
  « Favoris » quand « Autour » était ouvert. Les panneaux sont désormais en
  flux : ils poussent la colonne au lieu de la recouvrir.
- Échap et un clic à côté referment le panneau. Un menu qu'on ouvre à la
  souris et qu'on ne peut pas fermer au clavier n'est pas accessible.
- Le fond de carte rejoint le coin bas-droit, avec les réglages d'affichage.
  Le rail de gauche ne répond plus qu'à « où vais-je, que voir autour ».
- Les liens légaux ne se posent plus sur l'attribution IGN — obligation de la
  Géoplateforme, pas un ornement. Leur décalage était un nombre magique calé
  sur une attribution d'une ligne ; il est maintenant MESURÉ, comme l'est la
  hauteur de l'en-tête depuis la PR #3.
- Ce que la mesure a corrigé en cours de route : se caler sur la hauteur de
  l'attribution laissait deux pixels de recouvrement (elle garde 10 px de
  marge propre — c'est son SOMMET qu'il faut dégager) ; et dégager
  l'attribution posait aussitôt le pied sur le bouton « Fonds » fraîchement
  déplacé. Les liens sont passés à gauche : une séparation structurelle plutôt
  qu'un équilibre de pixels entre trois voisins.
- Six parcours E2E comparent des BOÎTES ENGLOBANTES : ce que l'œil voit se
  prouve par des rectangles, pas par des captures d'écran.

## [0.21.1] — 2026-08-24 — Consignes des agents : une seule source

- `CLAUDE.md` devient la source unique des règles du projet. `AGENTS.md`
  (Codex) et `GEMINI.md` (Gemini) n'y renvoient et ne portent plus que le
  mandat propre à chaque contradicteur : Gemini attaque le plan avant le
  code, Codex attaque le diff après.
- Un test unitaire fait échouer la CI si l'un des deux pointeurs se remet à
  recopier une contrainte : trois fichiers de consignes qui se ressemblent
  finissent par diverger, et une règle corrigée à un seul endroit devient
  un mensonge aux deux autres.
- Aucun octet ajouté au bundle : c'est de la documentation et un test.

## [0.21.0] — 2026-08-22 — Page « Professionnels »

- Une page pour les flottes et les équipes de terrain : ce que la carte sait
  faire pour elles (adresses de sites sans rue, hors ligne quatorze jours,
  tournées à six étapes, trafic, transports en direct) — et, en aussi gros,
  CE QU'ELLE NE FAIT PAS : ni suivi de véhicule, ni optimisation de tournée,
  ni horaires de transport, ni comptes d'équipe. Personne ne doit découvrir
  la limite un mardi matin.
- Le contact passe par la messagerie de l'usager, pas par un serveur. Il n'y
  a pas de formulaire sur cette page, et c'est le sujet : un formulaire
  enverrait la saisie quelque part, ce que ce site ne fait nulle part
  ailleurs. Ces pages interdisent d'ailleurs le script et l'envoi de
  formulaire dans leur propre CSP.
- Aucun tarif, aucun engagement de service, aucune référence client : rien
  n'a été inventé faute de décision.

## [0.20.0] — 2026-08-22 — Adresse en mots

- Tout point de France a désormais une adresse dictable : « Dijon-21 BAKE 4831 ».
  Un appui long sur la carte la donne et la copie ; la barre de recherche la
  comprend et y vole. Une cabane, un champ, une entrée de service : ce que la
  Base Adresse Nationale ne nomme pas, ce format le désigne à 10 m près.
- Le format tient en trois morceaux : la commune et son département, un mot
  parmi 2 048 (consonne-voyelle, prononçables, sans mot malheureux ni doublon
  visuel), et quatre chiffres. Rien d'autre à retenir, rien à installer.
- Réversible et STABLE : l'adresse ne dépend que du centre officiel de la
  commune. Une adresse dictée aujourd'hui désigne le même endroit dans dix ans,
  sans serveur, sans compte, sans licence — contrairement aux formats
  propriétaires équivalents.
- La Corse écrit son département 2A et 2B, pas un nombre : le format le lit
  comme les autres, en majuscule comme en minuscule.
- Refuse plutôt que de mentir : au-delà de 20,48 km du centre de la commune, le
  codage s'arrête et le dit. Les six couples nom/département ambigus (tous
  outre-mer) sont proposés à l'usager, jamais arbitrés.
- Le répertoire des communes vient de `geo.api.gouv.fr` : deux appels par
  adresse, aucun tant que l'usager n'en demande pas. Les 34 969 communes
  pèseraient 3,3 Mo — plus que le budget entier du paquet.

## [0.19.0] — 2026-08-22 — Transports en commun, en direct
- Volet « Transports » : la position des bus, cars et trams telle que les
  réseaux la publient (GTFS-RT), pour 44 réseaux français. Clic sur un
  véhicule : ligne, destination, vitesse et fraîcheur de la position.
- Décodeur protobuf écrit à la main, moins de 2 Ko : la bibliothèque de
  référence en aurait coûté 120, pour lire quatre champs.
- Frugalité : rien tant que la case n'est pas cochée, jamais sous le zoom 10,
  trois réseaux au plus par vue, un frein qui empêche un déplacement, une
  hésitation sur la case ou un aller-retour de zoom de relancer un appel, et
  plus rien dès que l'onglet passe en arrière-plan. Un service en panne est
  MOINS sollicité qu'un service sain, jamais plus.
- Les réseaux sont choisis sur les communes qu'ils desservent, pas sur un
  rectangle : regarder Rennes n'interroge plus le car des Pays de la Loire
  garé à 97 km.
- Le frein borne les REQUÊTES, jamais l'affichage : décocher puis recocher la
  case, ou revenir d'un zoom arrière, réaffiche aussitôt ce qu'on venait de
  voir, sans un appel de plus.
- Un agrégat régional republie les véhicules de ses réseaux membres : quand les
  deux sont affichés, le volet PRÉVIENT qu'un même véhicule peut apparaître
  deux fois. On ne l'efface pas — aucune clé ne le permet sûrement, et trois
  ont été essayées puis abandonnées sur mesure. Effacer un bus qui roule est
  pire que d'en dessiner un en double.
- Honnêteté : les positions de plus de dix minutes sont écartées, le compte
  distingue la vue du réseau entier et suit la carte, une source qui ne répond
  pas n'est pas maquillée en « aucun véhicule », tous les réseaux muets sont
  nommés, et le volet DIT ce qu'il ne montre pas — ni horaires ni arrêts,
  faute de serveur pour digérer des GTFS de dizaines de mégaoctets.
- Aucune vitesse chiffrée : trois réseaux sur neuf publient des km/h là où la
  spécification dit des m/s, et rien ne permet de les distinguer. Seul
  « à l'arrêt » est affiché — il se lit pareil dans les deux unités.

## [0.18.0] — 2026-08-22 — Mode hors ligne
- La carte déjà consultée s'ouvre sans réseau : tuiles en cache (14 jours,
  dans les bornes autorisées par l'IGN) et coquille complète précachée.
- UNE RÉSERVE PAR COUCHE (plan, satellite, routes, cadastre) : avec un
  plafond commun, une flânerie en satellite chassait les tuiles du plan que
  le bandeau promet pourtant de garder.
- Le TYPE MIME est vérifié avant toute mise en cache : une page de blocage
  rendue en « 200 text/html » par un portail captif s'écrivait dans le cache
  et se resservait 14 jours, réseau revenu.
- Bandeau « Hors ligne » qui dit ce qui reste utilisable (carte vue, favoris)
  et ce qui attend le réseau — la liste nomme AUSSI les points d'intérêt et
  les photos de rue, et se termine par sa règle plutôt que par une
  énumération qu'on pouvait croire complète. La région live se remplit à la
  coupure, sans quoi les lecteurs d'écran n'annonçaient rien.
- L'en-tête s'enroule et ne pousse plus le champ de recherche hors de
  l'écran ; les volets de la carte suivent sa hauteur réelle au lieu d'un
  décalage figé qui les laissait recouverts.
- La page « Vie privée » dit ce que ce cache est : une trace des endroits
  regardés, sur l'appareil, quatorze jours, et comment l'effacer.
- Bouton d'installation de l'application, sans invite imposée.

## [0.17.0] — 2026-08-22 — Info trafic nationale
- Couche « Trafic » : les événements routiers de toute la France (Bison Futé),
  actualisés toutes les 3 minutes, avec le détail au clic.
- Reprojection Lambert-93 → WGS84 écrite à la main, sans dépendance.
- Frugalité : rien tant que la couche n'est pas cochée, et aucune requête
  quand l'onglet est en arrière-plan.

## [0.16.0] — 2026-08-22 — Météo à l'arrivée
- Section « Météo à l'arrivée » du planificateur : prévision à l'heure
  d'arrivée estimée (température, temps, pluie, vent), à la demande.
- Écart de souveraineté assumé et ÉCRIT : la prévision vient d'Open-Meteo,
  service européen — aucune source française n'est utilisable sans clé au
  navigateur (sept testées). Dit sur « À propos » et sous la prévision.

## [0.15.0] — 2026-08-22 — Photos de rue
- Panoramax : « Photos de rue » dans la popup d'appui long, visionneuse
  modale avec attribution CC-BY-SA (producteur, licence, date), Échap ferme
  et rend le focus. Un appel, et seulement sur demande.
- CSP élargie (décision tracée) : api.panoramax.xyz (recherche) et
  panoramax.openstreetmap.fr (images).

## [0.14.0] — 2026-08-22 — Sur le trajet
- Section « Sur le trajet » du planificateur : stations-service et bornes de
  recharge le long de l'itinéraire (1, 3 ou 10 km), triées par avancement,
  avec l'écart au trajet, le prix ou la puissance, et un marqueur par point.
- Frugalité : au plus six appels par recherche (plafond dur), rien tant que
  la section est fermée ; la précision vient d'un calcul local.

## [0.13.0] — 2026-08-22 — Référencement
- sitemap.xml, robots.txt, balises Open Graph et données structurées
  schema.org sur les quatre pages ; image de partage 1200x630 générée par
  script (l'encodeur PNG maison est désormais partagé avec les icônes).
- Un test unitaire tient le sitemap honnête : il échoue si une page du dépôt
  en est absente, ou s'il déclare une page qui n'existe pas.

## [0.12.0] — 2026-08-22 — Pages vitrine
- Trois pages de texte : À propos, Vie privée, Mentions légales — vraies
  pages HTML, lisibles sans JavaScript, sans script ni origine tierce.
- Pied de page discret sur la carte pour y accéder.
- Licences des sources vérifiées et citées (Licence Ouverte v2.0 Etalab pour
  les carburants et les bornes ; attribution IGN-F / Géoplateforme).

## [0.11.0] — 2026-08-22 — Favoris et portabilité des données
- Favoris : appui long → « Ajouter aux favoris », volet de gestion (aller,
  retirer), persistés en IndexedDB — jamais ailleurs.
- Export JSON intégral (favoris + préférences) et import qui restaure tout :
  la portabilité RGPD en deux boutons, sans compte, sans serveur.
- Corrigé au passage : la popup d'appui long se refermait au relâchement
  (closeOnClick) ; le volet ouvert prend l'ascendant sur la colonne.

## [0.10.0] — 2026-08-22 — Points d'intérêt
- Trois couches à la demande : carburants (prix du jour en popup), bornes de
  recharge, parkings > 500 m² — jamais sous le zoom 12, appel précédent
  annulé au déplacement, plafonds des portails affichés honnêtement.
- CSP élargie (décision tracée) : data.economie.gouv.fr,
  public.opendatasoft.com.

## [0.9.1] — 2026-08-22 — Le worker MapLibre manquait au build
- AUCUNE couche GeoJSON (tracé d'itinéraire compris) n'était rendue depuis la
  v0.5.0, production comprise — 404 silencieux du worker. Corrigé
  (`?worker&url` + setWorkerUrl) ; l'E2E vérifie désormais les PIXELS.

## [0.9.0] — 2026-08-21 — Options d'itinéraire + domaine
- **https://maps.infonovice.fr en service** (CNAME + domaine Pages + HTTPS
  forcé, build à la racine ; github.io redirige en 301).
- Étapes intermédiaires : ajout, retrait, réordonnancement par boutons
  accessibles au clavier ; marqueurs dédiés sur la carte.
- Éviter autoroutes / tunnels / ponts (contraintes vérifiées du service).
- Le lien de partage porte étapes et évitements — l'ancienne forme reste lue.

## [0.8.0] — 2026-08-21 — Feuille de route imprimable
- Étapes détaillées de l'itinéraire en français (traduction des codes OSRM,
  noms de voies BD TOPO dépliés : « R DE RIVOLI » → « Rue de Rivoli »).
- Impression de la feuille seule (rien d'autre sur la page).
- Chargée à la demande : au plus un appel par itinéraire.

## [0.7.0] — 2026-08-20 — Profil altimétrique
- Profil en long de l'itinéraire (API altimétrie Géoplateforme,
  elevationLine) : courbe SVG, dénivelés D+ / D−, altitudes min-max.
- Chargé À LA DEMANDE à l'ouverture de la section, au plus un appel par
  itinéraire — les quotas publics sont un bien commun.

## [0.6.2] — 2026-08-20 — Correctifs de mise en ligne
- Le site fonctionne sur github.io (base publique configurable, icônes du
  manifeste PWA en chemins relatifs) — première version testable en ligne.
- Le rejeu d'un lien partagé n'échoue plus quand le calcul aboutit avant le
  chargement du style (pose du tracé différée au style.load).
- E2E : tuiles IGN simulées (déterminisme, zéro quota consommé par la CI).

## [0.6.0] — 2026-08-16 — Exporter et partager
- Export GPX 1.1 et KML 2.2 du trajet, fabriqués à la main (20 lignes chacun),
  nom échappé (il vient des libellés BAN). GPX : lat PUIS lon dans trkpt —
  l'inverse du GeoJSON, l'erreur classique, verrouillée par test.
- Partage par URL SANS serveur : l'itinéraire vit dans le fragment (#), qui
  n'est jamais envoyé au serveur HTTP. Un lien ouvert rejoue le trajet tout
  seul ; un fragment forgé rend null, jamais une exception.
- Feuille de route imprimable scindée en PR #8bis (exige getSteps).
## [0.5.0] — 2026-08-16 — Le planificateur
- Itinéraire A→B (Géoplateforme bdtopo-osrm, sans clé) : voiture et à pied,
  tracé bleu à liseré blanc lisible sur tout fond, marqueurs départ/arrivée,
  distance et durée au format français, vol vers l'emprise du trajet.
- Les deux champs réutilisent le composant de recherche BAN (rien dupliqué).
- LE TRACÉ SURVIT AU CHANGEMENT DE FOND : setStyle détruit les sources,
  le panneau repose le trajet à chaque style.load — prouvé par E2E.
- Un 404 du service = « aucun itinéraire », sans seconde tentative ;
  vélo écarté avec preuve (getcapabilities : car et pedestrian seulement).
- 7 tests unitaires (formats français, 404-est-une-réponse, URL du service),
  E2E complet Paris→Lyon simulé.

## [0.4.0] — 2026-08-16 — La recherche
- Barre de recherche BAN dans l'en-tête : combobox ARIA complète (flèches,
  Entrée, Échap, aria-activedescendant), débounce 300 ms, annulation de la
  requête précédente — le quota BAN est un bien commun.
- Sélection → marqueur + vol vers l'adresse (zoom 13 pour une commune, 17
  pour un numéro).
- Appui long (500 ms, souris comme doigt) → adresse inverse + coordonnées au
  format maison + bouton copier ; le déplacement annule l'appui.
- `lib/adresse` : timeout 5 s, UNE reprise à délai croissant, erreurs en
  français ; une frappe annulée ne se rejoue jamais. 7 tests réseau à sec.
- E2E : BAN simulée par interception (déterministe, zéro quota consommé) ;
  la sélection se prouve AU CLAVIER.

## [0.3.0] — 2026-08-16 — Les fonds
- Sélecteur de fonds (premier Web Component) : Plan IGN, Satellite,
  Satellite + routes ; surcouche Parcelles cadastrales (utile à Arpentine).
- Préférence persistée en IndexedDB (`lib/stockage`, socle des favoris à
  venir) et rétablie au chargement — prouvé par E2E avec rechargement.
- Mode sombre automatique du fond Plan (filtre calibré, canevas seul) ;
  le satellite reste intouché.
- Topo 25 écarté avec preuve : SCAN25 répond 400 sans clé. À réintroduire
  après inscription Géoplateforme (gratuite).
- Deux défauts attrapés par les tests avant l'œil : l'en-tête intercepait
  les clics du sélecteur ; le panneau se reconstruisait en plein clic.

## [0.2.0] — 2026-08-16 — La carte
- Carte MapLibre plein écran, fond Plan IGN v2 (WMTS Géoplateforme, sans clé),
  attribution IGN obligatoire.
- Contrôles zoom / boussole / géolocalisation / échelle, ENTIÈREMENT en
  français (locale MapLibre surchargée) — la géolocalisation est un geste de
  l'utilisateur, jamais demandée à l'arrivée.
- En-tête flottant, lien d'évitement clavier, page sans JavaScript expliquée.
- MapLibre isolé dans son propre chunk (252 Ko gzippé) ; code applicatif :
  4,2 Ko gzippé — budget respecté.
- E2E : tuiles IGN réellement servies (200), souveraineté mesurée (aucune
  origine hors liste blanche), contrôles français visibles.

## [0.1.0] — 2026-08-16 — Fondations
- Scaffolding Vite + TypeScript strict + PWA (manifeste, service worker,
  icônes générées par script).
- Page « en construction » avec CSP stricte (seules origines : data.geopf.fr,
  api-adresse.data.gouv.fr) et design tokens Infonovice.
- Première brique de la bibliothèque partagée : `lib/coordonnees` (format
  français, analyse défensive).
- CI GitHub Actions : lint + typecheck + Vitest + Playwright + build + audit
  bloquant (high) + budget bundle (< 300 Ko gzippé hors MapLibre).
- Déploiement GitHub Pages automatique sur main, CNAME maps.infonovice.fr.
- Test E2E de souveraineté : la page ne contacte AUCUN domaine externe.
- Dependabot hebdomadaire (npm + actions).

