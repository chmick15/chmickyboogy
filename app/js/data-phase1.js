"use strict";
/* Données pédagogiques Phase I — contenu original reformulé, inspiré des approches
   de BassBuzz, StudyBass, TalkingBass, DeBajoEléctrico, Carlos Laiz et 100 Lecciones
   (voir programme/bibliographie.md). Les liens pointent vers les sources, jamais de copie. */

const BB = "https://www.youtube.com/@BassBuzz";
const TB = "https://www.talkingbass.net/lessonmap/";
const ES_CH = "https://www.youtube.com/@debajoelectrico";
const CL = "https://www.carloslaiz.com/zona-virtual/";
const CL100 = "https://100lecciones.org/bajo/";

const PHASE1 = {
  id: "phase1",
  titre: "Phase I — Fondations",
  sousTitre: "4 semaines · sonner propre dès le départ · séances 60 min (extensibles à 90)",
  modules: [
    {
      id: "m11",
      num: "1.1",
      titre: "Démarrer proprement",
      semaine: 1,
      objectif: "Un son stable et intentionnel dès la première semaine : instrument accordé, corps et mains bien placés, gestes économiques.",
      lecons: [
        {
          id: "l111",
          titre: "1.1.1 — Accorder sa basse, et le re-vérifier souvent",
          texte: "Un bassiste désaccordé ne peut pas progresser : l'oreille apprend sur des notes justes. Réflexe : accorder au début de chaque séance et re-vérifier à mi-séance (les cordes neuves surtout bougent). Approcher la justesse par en-dessous pour la stabilité.",
          liens: [
            { label: "BassBuzz — « Your First Beginner Bass Lesson (7 Simple Steps) »", url: BB },
            { label: "🇪🇸 DeBajoEléctrico — Curso Nivel Básico", url: ES_CH },
            { label: "🇪🇸 100 Lecciones — premières leçons", url: CL100 },
            { label: "🛠️ Ouvrir l'accordeur local", url: "accordeur.html" }
          ]
        },
        {
          id: "l112",
          titre: "1.1.2 — Posture : assis, sangle, angle du manche",
          texte: "Assis, la basse repose sur la cuisse, manche légèrement relevé (tête plus haute que le corps) ; poignets droits. La sangle se règle assis ET debout : l'instrument à la même hauteur dans les deux cas.",
          liens: [
            { label: "BassBuzz — « 20 Tips I Wish I Knew as a Beginner Bassist »", url: BB },
            { label: "StudyBass — Bass Technique", url: "https://www.studybass.com/lessons/bass-technique/" },
            { label: "🇪🇸 Carlos Laiz — Cours desde cero (Zona Virtual)", url: CL }
          ]
        },
        {
          id: "l113",
          titre: "1.1.3 — Économie de mouvement : petites mains, gros résultat",
          texte: "Erreur n°1 : les grands gestes. Doigt d'attaque qui s'enfonce trop (son qui rebondit), doigts de frette qui décollent trop haut. Chaque geste se réduit au minimum : la propreté et la vitesse viennent de là, pas de la force.",
          liens: [
            { label: "BassBuzz — « Are Your Hands *too small* to Play Bass? »", url: BB },
            { label: "StudyBass — Bass Technique", url: "https://www.studybass.com/lessons/bass-technique/" },
            { label: "🇪🇸 Carlos Laiz — Digitación et erreurs courantes", url: CL }
          ]
        },
        {
          id: "l114",
          titre: "1.1.4 — Les cinq erreurs de débutant à ne pas prendre",
          texte: "Jouer trop fort pour « sonner comme l'album » (le son vient de l'ampli et des doigts), négliger annulaire et auriculaire, vouloir la vitesse avant la propreté, changer de ressource chaque semaine, ne jamais s'enregistrer.",
          liens: [
            { label: "BassBuzz — « Beginner Bass Mistakes (5 Tips to Suck Less) »", url: BB },
            { label: "BassBuzz — « 5 Beginner Bass Myths (Busted) »", url: BB },
            { label: "r/Bass FAQ — The Ultimate Beginner's Guide", url: "https://www.reddit.com/r/Bass/wiki/faq/" }
          ]
        }
      ],
      exercices: [
        { id: "e11a", titre: "L'installation complète chronométrée", duree: "5 min", consigne: "Accorder → régler la sangle → vérifier la posture. Objectif : sous 5 min en semaine 4." },
        { id: "e11b", titre: "Poser-des-notes propres", duree: "2×3 min", consigne: "Sur une corde, frettes 1 à 5, une note par temps, 60 bpm. Chaque note doit être claire, rien à côté." },
        { id: "e11c", titre: "Réduire le geste", duree: "2×3 min", consigne: "Refaire l'exercice précédent en cherchant le plus petit mouvement qui produit la même note." },
        { id: "e11d", titre: "« Seven Nation Army » version propreté", duree: "5 min", consigne: "Le riff déjà connu, lentement et proprement : chaque note sonne-t-elle pleine ?" }
      ],
      miniTests: [
        "La basse est accordée, vérifiée au diapason de référence, en moins de 5 minutes.",
        "8 notes consécutives (frettes 1-5, une corde) toutes claires à 60 bpm, enregistrées et réécoutées."
      ],
      morceau: "« Seven Nation Army » — version propreté (déjà joué, on le polit)"
    },
    {
      id: "m12",
      num: "1.2",
      titre: "Premier rythme et première tab",
      semaine: 2,
      objectif: "Tenir un temps régulier en croches et lire une tablature simple — la porte d'entrée de tout le répertoire.",
      lecons: [
        {
          id: "l121",
          titre: "1.2.1 — Le temps, la chose non négociable",
          texte: "Un bassiste juste mais irrégulier déstabilise tout le monde ; un bassiste régulier mais avec une note décalée reste dans le morceau. Priorité absolue : la régularité, travaillée systématiquement au métronome.",
          liens: [
            { label: "StudyBass — Rhythm", url: "https://www.studybass.com/lessons/rhythm/" },
            { label: "StudyBass — Meter", url: "https://www.studybass.com/lessons/meter/" },
            { label: "BassBuzz — « Practice THIS Daily (10 Mins) »", url: BB },
            { label: "🛠️ Ouvrir le métronome local", url: "metronome.html" }
          ]
        },
        {
          id: "l122",
          titre: "1.2.2 — Les croches : le moteur du groove",
          texte: "Une noire = 1 temps ; une croche coupe le temps en deux (1 & 2 & 3 & 4 &). La majorité des lignes débutants rock/pop/funk reposent sur ce flux. D'abord compter à voix haute, ensuite le sentir sans compter.",
          liens: [
            { label: "StudyBass — Rhythm", url: "https://www.studybass.com/lessons/rhythm/" },
            { label: "🇪🇸 100 Lecciones — leçons de rythme", url: CL100 }
          ]
        },
        {
          id: "l123",
          titre: "1.2.3 — Lire une tablature en 2 minutes",
          texte: "4 lignes = les 4 cordes (la plus grave en bas), les numéros = la frette à presser. C'est une carte : elle dit où jouer, pas quand — le rythme, c'est toi qui le tiens.",
          liens: [
            { label: "StudyBass — Reading Music", url: "https://www.studybass.com/lessons/reading-music/" }
          ]
        },
        {
          id: "l124",
          titre: "1.2.4 — L'attaque : reposer sur la corde, pas tirer dans le vide",
          texte: "Le doigt frappe la corde et vient se reposer sur la corde suivante (rest stroke) : c'est le son rond et contrôlé de la basse. Alternance index/majeur dès maintenant, même si ça paraît lent.",
          liens: [
            { label: "BassBuzz — « Are You Plucking the Wrong Way? (Bass Technique Showdown) »", url: BB },
            { label: "StudyBass — Bass Technique", url: "https://www.studybass.com/lessons/bass-technique/" }
          ]
        }
      ],
      exercices: [
        { id: "e12a", titre: "Croches au métronome", duree: "2×4 min", consigne: "1 note par croche (70 puis 80 bpm), alternance index/majeur. Compter « 1 & 2 &… » à voix haute la première semaine." },
        { id: "e12b", titre: "Tab du jour", duree: "5 min", consigne: "Lire et jouer une tab simple prise dans les listes du module 1.4. Objectif : lecture à vue lente mais correcte." },
        { id: "e12c", titre: "Alternance sans y penser", duree: "3 min", consigne: "Refaire les croches sans regarder sa main droite." },
        { id: "e12d", titre: "« Seven Nation Army » avec métronome", duree: "5 min", consigne: "Le riff au métronome, 2 tempos (original puis un cran au-dessus)." }
      ],
      miniTests: [
        "32 croches consécutives régulières à 80 bpm, enregistrées : le métronome reste audible dans le jeu.",
        "Une tab inédite (jamais vue) lue et jouée correctement en moins de 10 minutes."
      ],
      morceau: "« Seven Nation Army » — au métronome, 2 tempos"
    },
    {
      id: "m13",
      num: "1.3",
      titre: "Les 12 notes",
      semaine: 3,
      objectif: "Nommer n'importe quelle note entre les frettes 1 et 5 — le socle théorique de tout le reste.",
      lecons: [
        {
          id: "l131",
          titre: "1.3.1 — Douze notes, ça se compte",
          texte: "De frette en frette on avance d'un demi-ton : il n'existe que 12 notes, puis tout recommence (l'octave). Une note intermédiaire (♯/♭, même note, deux noms) partout sauf entre B-C et E-F.",
          liens: [
            { label: "BassBuzz — module 3 (système des 12 notes)", url: BB },
            { label: "StudyBass — Basics", url: "https://www.studybass.com/lessons/basics/" },
            { label: "🇪🇸 DeBajoEléctrico — théorie (notas en el mástil)", url: ES_CH }
          ]
        },
        {
          id: "l132",
          titre: "1.3.2 — Le manche est un motif qui se répète",
          texte: "Pas 12 notes × 20 frettes : le motif se répète après la 12e frette (octave) et d'une corde à l'autre (E→A = A→D = D→G). On mémorise une zone, pas un manche.",
          liens: [
            { label: "BassBuzz — « Learn Your Bass Fretboard Notes (Easy Starter Method) »", url: BB },
            { label: "StudyBass — Basics", url: "https://www.studybass.com/lessons/basics/" }
          ]
        },
        {
          id: "l133",
          titre: "1.3.3 — Ancre ton manche : cordes à vide + frettes 3 et 5",
          texte: "Mémoriser les cordes à vide (E-A-D-G), puis les frettes 3 (G-C-F-A♯) et 5 (A-D-G-C) : des repères-tremplins pour tout le reste.",
          liens: [
            { label: "BassBuzz — « Learn Your Bass Fretboard Notes »", url: BB }
          ]
        },
        {
          id: "l134",
          titre: "1.3.4 — Pourquoi c'est utile tout de suite",
          texte: "Les tabs ne nomment pas les notes — mais pour communiquer (« on joue en E »), apprendre à l'oreille ou comprendre une gamme (Phase III), les noms des notes sont le vocabulaire commun.",
          liens: [
            { label: "StudyBass — Basics", url: "https://www.studybass.com/lessons/basics/" },
            { label: "🇪🇸 100 Lecciones — la théorie au service du répertoire", url: CL100 }
          ]
        }
      ],
      exercices: [
        { id: "e13a", titre: "Je te nomme, tu joues", duree: "2×4 min", consigne: "« A, 3e corde » → trouver la note en ≤ 3 secondes, frettes 1-5. En boucle sur les 12 notes." },
        { id: "e13b", titre: "Chromatique en nommant", duree: "3 min", consigne: "Jouer chaque frette 1-5 sur chaque corde en nommant la note à voix haute." },
        { id: "e13c", titre: "Maintien des acquis", duree: "5 min", consigne: "Croches au métronome (la routine du module 1.2 reste en place)." }
      ],
      miniTests: [
        "10 notes demandées au hasard (frettes 1-5), toutes trouvées en ≤ 3 secondes chacune.",
        "Chromatique complet nommé à voix haute sans hésitation ni erreur de nom."
      ],
      morceau: "Riff en cours — repérer et nommer chaque note jouée"
    },
    {
      id: "m14",
      num: "1.4",
      titre: "Premier répertoire",
      semaine: 4,
      objectif: "Assembler rythme, lecture et notes dans des morceaux réels. Ce module ne s'arrête jamais : chaque semaine contient désormais du répertoire.",
      lecons: [
        {
          id: "l141",
          titre: "1.4.1 — Choisir dans les listes sourcées",
          texte: "Trois réservoirs de riffs débutants gratuits. Règle de choix : un riff que tu connais déjà en tant qu'auditeur (l'oreille vérifie), dont la tab reste dans les frettes 1-5.",
          liens: [
            { label: "BassBuzz — « 3 Beginner Bass Riffs (You Can't F**k Up) »", url: BB },
            { label: "BassBuzz — « Top 30 Most Iconic Bass Riffs » (tabs fournies)", url: BB },
            { label: "TalkingBass — « Top 20 Bass Riffs for Beginners »", url: TB }
          ]
        },
        {
          id: "l142",
          titre: "1.4.2 — La méthode d'apprentissage d'un riff (à réutiliser toute la vie)",
          texte: "1) Écouter la ligne en boucle jusqu'à pouvoir la fredonner. 2) Lire la tab. 3) Jouer lentement, section par section, sans tempo. 4) Coller au métronome puis au morceau original. 5) Enregistrer et réécouter contre l'original.",
          liens: [
            { label: "Songsterr — tabs jouables synchronisées", url: "https://www.songsterr.com/?inst=bass" },
            { label: "StudyBass — Practicing", url: "https://www.studybass.com/lessons/practicing/" },
            { label: "🇪🇸 100 Lecciones — « Aprender canciones es sin duda la última práctica »", url: CL100 }
          ]
        },
        {
          id: "l143",
          titre: "1.4.3 — Jouer « avec » le disque, pas à côté",
          texte: "La cible : jouer en même temps que l'enregistrement et n'entendre qu'un seul bassiste. C'est la définition du groove pour un débutant : se fondre dans le morceau.",
          liens: [
            { label: "BassBuzz — « 5 Beginner Bass Lines to Show Off With »", url: BB },
            { label: "Cover Solutions — basse isolée par-dessus l'original", url: "https://www.youtube.com/results?search_query=Cover+Solutions+bass" }
          ]
        }
      ],
      exercices: [
        { id: "e14a", titre: "Riff en cours, 3 sections", duree: "2×6 min", consigne: "Le riff de la semaine en 3 sections ; cible : chaque section bouclée proprement 3× de suite." },
        { id: "e14b", titre: "Collage au morceau", duree: "5 min", consigne: "Jouer avec l'enregistrement original, même à tempo réduit." },
        { id: "e14c", titre: "Enregistrement comparatif", duree: "3 min", consigne: "S'enregistrer, réécouter contre l'original, noter UNE chose à corriger la prochaine fois." },
        { id: "e14d", titre: "Routine maintenue", duree: "5 min", consigne: "Croches au métronome + 5 notes à nommer : les routines des modules précédents deviennent l'échauffement permanent." }
      ],
      miniTests: [
        "Un riff complet joué en synchronisation avec le morceau original, enregistré.",
        "Un deuxième riff (choix différent) joué de bout en bout au métronome."
      ],
      morceau: "2 nouveaux riffs au choix dans les listes sourcées"
    }
  ]
};
