# ChmickyBoogy — Atelier basse (application locale)

> Application web **100 % locale**, sur le modèle de Monologo (`standup-workshop`) : HTML/JS/CSS, aucun serveur, aucune dépendance, aucune donnée qui quitte l'ordinateur. Ouvrir `index.html` dans un navigateur (double-clic suffit).

## Outils inclus (v1)

| Outil | Fichier | Fonction | Rôle dans le programme |
|---|---|---|---|
| 🎓 **Formation** | [formation.html](formation.html) | Phase I intégrée : un panneau **« Séance du jour »** en tête de page (bloc actuel du module en cours + 5 blocs chronométrés : Mise en route 5 / Échauffement 10 / Leçon 15 / Application 25 / Clôture 5 — cochables, remis à zéro chaque jour), puis 15 **leçons complètes** (explication, points clés, étapes, astuce) qui se suffisent à elles-mêmes — les vidéos/ressources externes sont reléguées en **supports facultatifs** sous chaque leçon, avec des **URLs de vidéos précises** (jamais de simple lien de chaîne). Exercices cochables avec consignes, notes par leçon, mini-tests, exercices personnalisés ajoutables, barres de progression par module et pour la phase | Le cœur pédagogique : on apprend **dans l'app**, comme dans un livre — on joue, les vidéos confirment. Données dans `js/data-phase1.js` (même architecture que `js/fr/data/modulos-*.js` de Monologo) |
| ⏱️ **Métronome** | [metronome.html](metronome.html) | 30-240 BPM, mesures 2-6 temps, subdivisions (noires/croches/double-croches), temps accentué, tap tempo, volume | Exercices de rythme dès le module 1.2 ; le métronome est systématique dans toute la formation |
| 🎻 **Accordeur** | [accordeur.html](accordeur.html) | Sons de référence E1-A1-D2-G2 (41.20 / 55.00 / 73.42 / 98.00 Hz) + méthode d'accordage en 5 étapes | Module 1.1 : accordage au début de chaque séance, mini-test « accorder en < 5 min » |
| 📓 **Journal de pratique** | [suivi.html](suivi.html) | Chaîne de jours consécutifs, total de séances et de minutes, graphique 14 jours, notes de séance, **export/import .json** (profil portable, façon `.nrd` de Monologo) | Mécaniques « Mi evolución » (chaîne) et « progrès visibles » ; le graphique matérialise les 60→90 min/semaine |

## Technique

- Sons générés par **Web Audio API** (aucun fichier audio, aucun réseau) — le métronome utilise un scheduler avec look-ahead pour un tempo régulier, l'accordeur des oscillateurs sinus aux fréquences exactes des cordes à vide.
- Progression stockée dans le `localStorage` du navigateur, clé `chmickyboogy_sessions` ; boutons Exporter/Importer pour sauvegarder ou changer de machine.
- La page Formation utilise 4 clés supplémentaires : `cbj_done` (items cochés), `cbj_notes` (notes par leçon), `cbj_custom_ex` (exercices personnalisés), `cbj_seance` (état du panneau Séance du jour, remis à zéro à chaque nouveau jour).
- Testé à la syntaxe (`node --check`) ; fonctionne depuis `file://` sans configuration.

## Note sur l'accordage à l'oreille

L'accordeur joue des **sons de référence** : il faut comparer à l'oreille et ajuster les mécaniques. C'est volontaire : s'accorder soi-même (plutôt que laisser un accordeur chromatique décider) développe l'oreille, un objectif explicite de la Phase V.

## Suite (phase 3 du projet)

Cette application deviendra l'**atelier complet** : leçons de la formation intégrées, suivi de modules, glossaire, mini-tests — mêmes mécaniques que `standup-workshop` (XP, achievements), données dans `programme/`.
