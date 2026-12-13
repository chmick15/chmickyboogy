# ChmickyBoogy — Formation basse électrique 100 % gratuite

Compilation **sourcée et vérifiée** de ressources gratuites pour apprendre la basse électrique, puis construction d'un **programme d'apprentissage structuré** à partir de ces ressources uniquement. Rien n'est inventé : chaque contenu pointe vers sa source réelle.

**Profil de l'apprenant** : basse électrique + ampli en main ; sait tenir l'instrument, connaît les cordes, joue le riff de « Seven Nation Army ». Point de départ : débutant.

> Projet construit sur le modèle de [Monologo](https://github.com/chmick15/Monologo) (atelier stand-up) : documentation rigoureuse d'abord, programme structuré ensuite — contenu pédagogique original **reformulé**, bibliographie complète, progression en phases.

## Comment ce repo est construit

| Dossier | Contenu | Statut |
|---|---|---|
| [`sources/`](sources/) | 12 fiches de sources : qui, quoi de gratuit (vérifié), retours de la communauté, rôle dans le programme — dont les [sources en espagnol](sources/fuentes-espanol.md) et les [outils interactifs](sources/outils-interactifs.md) | ✅ |
| [`sources/bassbuzz-videos.md`](sources/bassbuzz-videos.md) | Catalogue complet des ~50 vidéos pédagogiques gratuites de BassBuzz, mappées sur le cursus | ✅ |
| [`communaute/`](communaute/) | Compilation des retours réels d'apprenants (Reddit r/Bass, TalkBass) avec lien vers chaque citation | ✅ |
| [`inventaire/`](inventaire/) | Les ressources re-classées **par thème** (démarrage, technique, théorie, groove, répertoire, pratique) | ✅ |
| [`app/`](app/) | **Application locale 100 % hors ligne** : métronome (Web Audio), accordeur (sons E-A-D-G), journal de pratique (chaîne, graphique, export/import) — ouvrir `app/index.html` | ✅ v1 |
| [`programme/`](programme/) | La formation : méthodologie, structure en 5 phases, bibliographie, **Phase I en détail** | 🔄 v1 en validation |
| *(à venir)* | Modules détaillés reformulés, séances guidées, glossaire, application web locale | ⏳ Phase 2-3 |

## Le trio de tête (consensus de la communauté)

1. **[BassBuzz](sources/bassbuzz.md)** — meilleure pédagogie vidéo gratuite pour débuter (rythme, feel, motivation). Chaîne YouTube 100 % gratuite.
2. **[StudyBass](sources/studybass.md)** — le seul cursus **entièrement gratuit de bout en bout** (~162 leçons, progression officielle en 3 curricula). Référence théorique, en texte.
3. **[TalkingBass](sources/talkingbass.md)** — la plus grande bibliothèque de leçons vidéo gratuites (« a gold mine » selon r/Bass).

Sources d'appui : [eBassGuitar](sources/ebassguitar.md), [Become A Bassist](sources/becomeabassist.md), [Rich Brown — The Brownstone](sources/rich-brown-brownstone.md), [Cambridge Bass Lessons](sources/autres-sources.md), [Cover Solutions](sources/autres-sources.md), [r/Bass FAQ](sources/rbass-faq.md), [Online Bass Courses](sources/autres-sources.md), [outils gratuits](sources/outils-gratuits.md) (Songsterr, Ultimate Guitar, backing tracks).

Sources en espagnol (langue courante de l'apprenant — double éclairage des concepts + styles latins) : [DeBajoEléctrico (Ernesto Martín)](sources/fuentes-espanol.md), [Carlos Laiz](sources/fuentes-espanol.md), [100 Lecciones de Bajo](sources/fuentes-espanol.md).

## La formation en un coup d'œil

5 phases, 24 modules, chaque module ancré dans ses sources (détail dans [`programme/structure-formation.md`](programme/structure-formation.md)). **Calibrage : objectif autonomie en 6 mois (~24 semaines), séances de 60 min extensibles à 90.**

La progression rend les progrès visibles dans la théorie **et** la pratique : jalon de sortie par phase, mini-tests en fin de module (2 réussites d'affilée), enregistrements comparatifs, ligne de morceaux accumulés (~15 morceaux au fil du programme), chaîne de pratique quotidienne et auto-évaluation à 5 critères.

1. **Fondations** (≈ 4 semaines) — démarrer propre, première tab, les 12 notes, premiers riffs
2. **Technique et propreté** (≈ 6 semaines) — muting, mains, fretboard, routine quotidienne
3. **Langage musical** (≈ 8 semaines) — gamme majeure, tonalités, blues 12 mesures, fills
4. **Groove, accords et styles** (≈ 10 semaines) — syncopation, arpèges, funk, slap, jeu avec un batteur
5. **Autonomie** (en continu) — ear training, transcription, jam, pratique auto-dirigée

## Méthodologie

1. **Collecte** : identifier les sources régulièrement citées par la communauté (Reddit r/Bass, TalkBass, forum BassBuzz).
2. **Vérification** : contrôler sur le site source ce qui est réellement gratuit (les offres payantes sont signalées et exclues).
3. **Retours** : ne garder comme pilier que les sources aux retours d'apprenants convergents ; documenter les avis mitigés (ex. Scott's Bass Lessons).
4. **Structuration** : classer par thème (`inventaire/`), puis construire le programme (`programme/`).
5. **Reformulation** : le contenu pédagogique du programme sera écrit par nous, en français — concepts et progressions venus des sources, formulation originale, chaque module citant ses sources (règle détaillée dans [`programme/methodologie.md`](programme/methodologie.md)).

## Décisions du projet

- **Langue** : repo et documentation en français ; titres originaux (anglais ou espagnol) des vidéos/cours conservés tels quels ; recommandations vidéo bilingues EN/ES quand deux sources couvrent le même concept.
- **Gratuit strict** : seules les ressources réellement gratuites sont retenues ; les options payantes sont signalées et exclues du programme.
- **Droits d'auteur** : on lie, on ne copie pas — pas de transcription des leçons, pas de reproduction de tabs (comme dans Monologo : « Contenu original inspiré des approches de..., voir bibliographie »).

## Sources

Voir [`sources/`](sources/) — chaque fiche contient ses liens de vérification (sites officiels, fils Reddit, forums). Bibliographie complète : [`programme/bibliographie.md`](programme/bibliographie.md).
