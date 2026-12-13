# Méthodologie de la formation

> Comment la formation sera construite. Inspirée de la méthode éprouvée de [Monologo / Taller de Stand-Up](https://github.com/chmick15/Monologo), transposée à la basse.

## 1. Principe fondateur : rien d'inventé, tout est reformulé

Comme dans Monologo, le contenu pédagogique de la formation sera :

- **Original dans sa formulation** — écrit par nous, en français, pour le droit d'auteur et la clarté. Aucune transcription, aucun copier-coller des leçons sources.
- **Fidèle aux sources dans son fond** — les concepts, progressions et exercices proviennent exclusivement des ressources vérifiées de `sources/`. Chaque module cite les sources qui l'inspirent.
- **Traçable** — chaque leçon affiche « inspiré par » + lien vers la ressource gratuite correspondante, pour aller voir la source originale.

Formule de référence (celle du header des données pédagogiques de Monologo) :
*« Contenu original inspiré des approches de Josh Fossgreen (BassBuzz), Andrew Pouska (StudyBass) et Mark J Smith (TalkingBass) — voir bibliographie. »*

## 2. Pourquoi ce programme existe (justification sourcée)

Le problème qu'il résout est documenté par les sources elles-mêmes :

- « Lessons are random. YouTube doesn't lay things out with the aim of making you a better bass player » — [eBassGuitar, Bass Guitar For Beginners: A No B.S. Guide](https://ebassguitar.com/bass-guitar-for-beginners/)
- « What free does not give you is a decision made on your behalf: what to practise today, what comes after that » (constat général des cours gratuits, [guitarstartguide.com](https://www.guitarstartguide.com/is-justinguitar-free/))
- Le consensus r/Bass : il existe d'excellentes ressources gratuites (StudyBass, TalkingBass, BassBuzz) mais **aucun parcours gratuit unifié** qui les orchestre.

**Notre valeur ajoutée = la structure et l'orchestration**, pas le contenu (qui reste aux sources, toutes liées).

## 3. Langues de la formation

L'apprenant parle couramment espagnol et français, et comprend/très bien s'exprime en anglais. La formation exploite ce trilinguisme :

| Langue | Rôle | Ressources |
|---|---|---|
| **Français** | Langue du repo et des reformulations pédagogiques (leçons, exercices, séances guidées) | contenu original de ce repo |
| **Anglais** | Sources primaires : piliers vidéo et théorique | BassBuzz, StudyBass, TalkingBass et appuis |
| **Espagnol** | Sources complémentaires : double éclairage de chaque concept + styles latins | [Ernesto Martín (DeBajoEléctrico)](../sources/fuentes-espanol.md), [Carlos Laiz](../sources/fuentes-espanol.md), [100 Lecciones de Bajo](../sources/fuentes-espanol.md) |

Règle appliquée : chaque concept reçoit une **recommandation vidéo bilingue** quand elle existe (une en anglais — BassBuzz/TalkingBass, une en espagnol — DeBajoEléctrico/100 Lecciones). Voir le même concept expliqué deux fois par deux professeurs différents est un atout pédagogique documenté, pas un doublon. Les titres originaux (anglais ou espagnol) sont conservés tels quels, jamais traduits.

## 4. Les piliers et leurs rôles

| Pilier | Rôle dans la formation | Pourquoi (consensus) |
|---|---|---|
| **BassBuzz** (vidéo) | Colonne vertébrale vidéo des phases I à V | Meilleure pédagogie débutant : rythme, feel, motivation. Cartographie complète des vidéos gratuites dans [sources/bassbuzz-videos.md](../sources/bassbuzz-videos.md) |
| **StudyBass** (texte) | Colonne vertébrale théorique | Seul cursus 100 % gratuit avec progression officielle en 3 curricula (Fundamentals One → Two → Three) |
| **TalkingBass** (vidéo) | Approfondissements et styles | « Hundreds of FREE lessons - organised by musical style, bass technique » + backing tracks fournis |

Sources d'appui : eBassGuitar (fretboard, PDFs), Become A Bassist, Rich Brown, Cambridge Bass Lessons, Cover Solutions, r/Bass FAQ, outils (Songsterr, Ultimate Guitar).

Sources d'appui : eBassGuitar (fretboard, PDFs), Become A Bassist, Rich Brown, Cambridge Bass Lessons, Cover Solutions, r/Bass FAQ, outils (Songsterr, Ultimate Guitar). Sources en espagnol : DeBajoEléctrico, Carlos Laiz, 100 Lecciones de Bajo (détail dans [sources/fuentes-espanol.md](../sources/fuentes-espanol.md)).

## 5. Architecture (modèle Monologo transposé)

- **Phases** (comme les 5 phases de Monologo) → progression longue durée
- **Modules** par phase → chacun avec objectif, durée estimée, leçons, exercices, sources citées
- **Séances guidées** (comme les 8 sesiones de Monologo) → « que faire aujourd'hui » pas-à-pas
- **Suivi de progression** → modèle : StudyBass Study Guide (compte gratuit) + chaîne de pratique type Seinfeld (mécanique Monologo « Mi evolución »)
- **Glossaire** des termes (modèle Monologo : 40+ termes, définitions reformulées)

## 6. Règles de contenu

1. **Gratuit strict** : chaque ressource référencée est gratuite et vérifiée ; les payantes sont signalées et exclues.
2. **On lie, on ne copie pas** : tabs, partitions et backing tracks restent chez leurs auteurs (Songsterr, TalkingBass, etc.).
3. **Doser la théorie** : TalkingBass « can get a little into the weeds on theory » — chaque module garde un ratio pratique ≥ 2/3.
4. **Jouer dès le premier jour** : les play-alongs avec tempo progressif (point fort BassBuzz salué par la communauté) dès la première séance.
5. **Rythme/feel et muting traités tôt** : les deux points les plus crédités par la communauté (BassBuzz pour le feel, StudyBass pour le muting).
6. **Un morceau par module** : ancrer chaque concept dans du répertoire réel (Songsterr/Ultimate Guitar + vidéos Cover Solutions).
7. **Bilinguisme EN/ES des recommandations** : quand deux vidéos gratuites couvrent le même concept, citer les deux (une anglaise, une espagnole).

## 7. Livrable final (phase 3)

Une application web 100 % locale comme Monologo (`standup-workshop`) : HTML/JS/CSS, sans backend, progression sauvegardée dans le navigateur, export/import de profil. Le dossier `programme/` en sera la source de données (comme `js/fr/data/modulos-*.js` chez Monologo).

**L'app a démarré dès la phase 2 du projet** : les outils de séance existent déjà dans [`app/`](../app/) — métronome, accordeur (sons de référence), journal de pratique (chaîne + export/import) — en HTML/JS Web Audio, fonctionnant hors ligne depuis `file://`. La suite intégrera les leçons, le suivi de modules et le glossaire.
