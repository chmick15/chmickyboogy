"use strict";
/* Données pédagogiques Phase I — contenu original complet, écrit pour ce programme,
   inspiré des approches de BassBuzz, StudyBass, TalkingBass, DeBajoEléctrico,
   Carlos Laiz et 100 Lecciones (voir programme/bibliographie.md).
   La leçon se suffit à elle-même ; les liens sont des supports facultatifs. */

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
          texte: "Un bassiste désaccordé ne peut pas progresser : ton oreille apprend sur ce qu'elle entend, et si elle entend faux, elle apprend faux. L'accordage n'est donc pas une formalité avant de jouer, c'est le premier acte musical de chaque séance.",
          points: [
            "Accorde au début de chaque séance, et re-vérifie à mi-séance : les cordes neuves surtout se désaccordent vite en se tassant.",
            "Approche toujours la justesse par en-dessous (corde un peu trop basse, puis on tend) : la tension monte proprement et tient mieux.",
            "Le diapason de référence, c'est le A (la 2e corde, 55 Hz) : accorde-la d'abord, puis accorde les autres cordes par rapport à elle ou à l'accordeur."
          ],
          etapes: [
            "Ouvre l'accordeur local, lance le son de la corde E (41,20 Hz).",
            "Joue ta corde E à vide et écoute : plus haute que la référence ? Détends la mécanique. Plus basse ? Tends-la.",
            "Procède de même pour A (55 Hz), D (73,42 Hz) et G (98 Hz).",
            "Rejoue les 4 cordes une seconde fois : tendre une corde modifie la tension du manche et désaccorde légèrement les autres."
          ],
          astuce: "S'accorder à l'oreille (comparer deux sons) plutôt que laisser un accordeur chromatique décider pour toi développe exactement l'oreille que tu travaillerons en Phase V.",
          liens: [
            { label: "BassBuzz — Your First Beginner Bass Lesson (7 Simple Steps)", url: "https://youtu.be/7anFuDXV2j8" },
            { label: "BassBuzz — Tune Your Bass (bonus : les 4 cordes, pas à pas)", url: "https://youtu.be/MjyFJYcr6-o" },
            { label: "🇪🇸 DeBajoEléctrico — Curso de Bajo Eléctrico, Nivel Básico (playlist)", url: "https://www.youtube.com/playlist?list=PLhk3ZP_nccnGuQCWWPQIaSIy9sACbyWrn" },
            { label: "🛠️ Accordeur local", url: "accordeur.html" }
          ]
        },
        {
          id: "l112",
          titre: "1.1.2 — Posture : assis, sangle, angle du manche",
          texte: "La posture n'est pas de la cosmétique : un mauvais angle te coûte de la précision maintenant et des douleurs plus tard. L'objectif est simple — le même réglage marche assis et debout, pour ne jamais avoir à réapprendre.",
          points: [
            "Assis : la basse repose sur ta cuisse droite (si tu es droitier), le corps de l'instrument légèrement vers l'extérieur.",
            "Le manche est légèrement relevé : la tête de l'instrument plus haute que le corps. C'est cet angle qui permet à ton poignet de rester droit.",
            "Les deux poignets restent droits et relâchés : aucun pli cassé, aucune tension.",
            "La sangle se règle assis ET debout : l'instrument doit être à la même hauteur dans les deux positions."
          ],
          astuce: "Si ta basse « glisse » quand tu changes de position, la sangle est trop longue : l'instrument doit tenir tout seul, tes mains ne font que jouer.",
          liens: [
            { label: "BassBuzz — 20 Tips I Wish I Knew as a Beginner Bassist", url: "https://youtu.be/Zz30hetlNi0" },
            { label: "StudyBass — Bass Technique", url: "https://www.studybass.com/lessons/bass-technique/" },
            { label: "🇪🇸 Carlos Laiz — Cours desde cero (Zona Virtual)", url: CL }
          ]
        },
        {
          id: "l113",
          titre: "1.1.3 — Économie de mouvement : petites mains, gros résultat",
          texte: "L'erreur n°1 du débutant est de faire de grands gestes. Or chaque millimètre inutile ajoute du bruit et de la lenteur. La propreté et, plus tard, la vitesse viennent de la réduction du geste, pas de la force.",
          points: [
            "Main droite : le doigt frappe la corde sans s'enfoncer loin — il ne faut pas qu'elle rebondisse contre la frette ou déclenche un bruit de claquement.",
            "Main gauche : le doigt se pose juste derrière la frette visée et ne décolle que de quelques millimètres entre deux notes.",
            "Les pouces sont des ancres : pouce de la main gauche derrière le manche (au milieu, en face des doigts), pouce de la main droite posé sur le micro ou l'arête du corps.",
            "La force utile est minimale : presse juste assez pour que la note sonne claire, pas plus."
          ],
          etapes: [
            "Joue une note lentement, écoute-la jusqu'au bout de sa résonance.",
            "Refais-la en cherchant activement le plus petit mouvement qui produit exactement le même son.",
            "Répète sur 8 notes : à chaque note, demande-toi « quel geste puis-je retirer ? »."
          ],
          liens: [
            { label: "BassBuzz — Are Your Hands *too small* to Play Bass? (5 BIG Mistakes)", url: "https://youtu.be/j3ygWtgWors" },
            { label: "StudyBass — Bass Technique", url: "https://www.studybass.com/lessons/bass-technique/" },
            { label: "🇪🇸 Carlos Laiz — Digitación et erreurs courantes", url: CL }
          ]
        },
        {
          id: "l114",
          titre: "1.1.4 — Les cinq erreurs de débutant à ne pas prendre",
          texte: "Ces pièges reviennent dans toutes les sources et dans tous les retours de la communauté. Les connaître maintenant te fait économiser des mois.",
          points: [
            "Jouer trop fort pour « sonner comme l'album » : le son d'une basse enregistrée vient de l'ampli, du réglage et de la qualité de l'attaque — pas de la violence. Un jeu trop fort crée du bruit et de la fatigue.",
            "Négliger l'annulaire et l'auriculaire : la main gauche a quatre doigts et tu en utiliseras les quatre. Les intégrer dès la semaine 1 évite de devoir les apprivoiser en Phase II.",
            "Vouloir la vitesse avant la propreté : une note propre à 60 bpm vaut dix notes brouillonnes à 120. La vitesse est une conséquence de la propreté, jamais l'inverse.",
            "Changer de ressource chaque semaine : le contenu gratuit est abondant, mais le progrès vient de la répétition d'un même parcours. C'est exactement pour ça que ce programme existe.",
            "Ne jamais s'enregistrer : l'oreille dans le jeu ne perçoit pas ce que l'oreille d'auditeur perçoit. L'enregistrement est ton seul professeur objectif — 30 secondes suffisent."
          ],
          liens: [
            { label: "BassBuzz — Beginner Bass Mistakes (5 Tips to Suck Less)", url: "https://youtu.be/9rli05ruCB8" },
            { label: "BassBuzz — 5 Beginner Bass Myths (Busted)", url: "https://youtu.be/dh07nFxnT-U" },
            { label: "r/Bass FAQ — The Ultimate Beginner's Guide", url: "https://www.reddit.com/r/Bass/wiki/faq/" }
          ]
        }
      ],
      exercices: [
        { id: "e11a", titre: "L'installation complète chronométrée", duree: "5 min", consigne: "Accorder → régler la sangle → vérifier la posture. Objectif : l'ensemble sous 5 minutes en semaine 4. Chronomètre-toi pour voir le temps fondre." },
        { id: "e11b", titre: "Poser-des-notes propres", duree: "2×3 min", consigne: "Sur une seule corde, de la frette 1 à la frette 5, une note par temps à 60 bpm. Après chaque note, pose-toi la question : « est-elle claire ? rien ne sonne à côté ? ». Utilise le métronome local." },
        { id: "e11c", titre: "Réduire le geste", duree: "2×3 min", consigne: "Rejoue l'exercice précédent en cherchant à chaque note le plus petit mouvement qui produit la même note pleine." },
        { id: "e11d", titre: "« Seven Nation Army » version propreté", duree: "5 min", consigne: "Le riff que tu connais déjà, joué lentement et proprement : chaque note doit sonner pleine, sans claquement parasite." }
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
          texte: "La basse relie le rythme et l'harmonie : elle est le pont entre la batterie et le reste. Conséquence directe : un bassiste juste mais irrégulier déstabilise tout le monde, alors qu'un bassiste régulier mais avec une note décalée reste dans le morceau. La régularité passe donc avant tout le reste — avant la justesse, avant la vitesse, avant les notes compliquées.",
          points: [
            "Le métronome n'est pas une punition, c'est un miroir : il te montre exactement où ton temps accélère ou traîne.",
            "Travaille toujours au métronome dans les exercices de rythme — systématiquement, dès maintenant et pour tout le programme.",
            "Écoute le métronome comme un musicien, pas comme un tuteur : ne le subis pas, joue avec lui."
          ],
          astuce: "Le test honnête : si tu n'entends plus le clic quand tu joues, c'est que tu es parfaitement dessus. S'il « réapparaît » de temps en temps, tu dérives.",
          liens: [
            { label: "StudyBass — Rhythm", url: "https://www.studybass.com/lessons/rhythm/" },
            { label: "StudyBass — Meter", url: "https://www.studybass.com/lessons/meter/" },
            { label: "🛠️ Métronome local", url: "metronome.html" },
            { label: "BassBuzz — Practice THIS Daily (10 Mins)", url: "https://youtu.be/riCDOFyRIZ4" },
            { label: "BassBuzz — PDF gratuit : la routine complète + exercice avancé", url: "https://www.bassbuzz.com/go/practice-this" }
          ]
        },
        {
          id: "l122",
          titre: "1.2.2 — Les croches : le moteur du groove",
          texte: "Une noire vaut un temps. Une croche coupe ce temps en deux : « 1 et 2 et 3 et 4 et ». La grande majorité des lignes de basse rock, pop et funk de niveau débutant reposent entièrement sur ce flux de croches. Maîtriser ce découpage, c'est débloquer la lecture de la plupart des morceaux que tu voudras jouer.",
          points: [
            "Les nombres (1, 2, 3, 4) tombent sur les temps — ils coïncident avec le clic du métronome.",
            "Les « et » tombent entre les clics, pile au milieu.",
            "Compte d'abord à voix haute en jouant — c'est un travail vocal et physique, pas seulement mental.",
            "Quand ça devient naturel, arrête de compter : le comptage a fait son travail, il reste dans le corps."
          ],
          etapes: [
            "Métronome à 70 bpm, une corde au choix.",
            "Joue une note par temps (des noires), en comptant « 1, 2, 3, 4 ».",
            "Double : une note par croche, en comptant « 1 et 2 et 3 et 4 et ».",
            "Monte à 80 bpm quand les deux versions sont régulières."
          ],
          liens: [
            { label: "StudyBass — Rhythm", url: "https://www.studybass.com/lessons/rhythm/" },
            { label: "🇪🇸 100 Lecciones — leçons de rythme", url: CL100 }
          ]
        },
        {
          id: "l123",
          titre: "1.2.3 — Lire une tablature en 2 minutes",
          texte: "La tablature est le texte courant des bassistes : la grande majorité des ressources gratuites l'utilisent. Sa logique tient en une phrase : quatre lignes représentent tes quatre cordes (la plus grave, E, en bas), et chaque numéro indique la frette à presser sur cette corde.",
          points: [
            "0 = corde à vide (on ne presse rien), 3 = 3e frette, etc.",
            "La tab est une carte, pas une partition : elle dit OÙ jouer, pas QUAND. Le rythme, c'est toi qui le tiens — c'est précisément le rôle du travail du module précédent.",
            "Le rythme écrit, lui, se lit sur partition standard — tu l'apprendras progressivement à partir de la Phase III. Rien d'urgent aujourd'hui.",
            "Songsterr fait défiler la tab en temps réel avec le morceau : excellent pour vérifier que tu lis au bon endroit."
          ],
          liens: [
            { label: "StudyBass — Reading Music", url: "https://www.studybass.com/lessons/reading-music/" },
            { label: "Songsterr — tabs jouables synchronisées", url: "https://www.songsterr.com/?inst=bass" }
          ]
        },
        {
          id: "l124",
          titre: "1.2.4 — L'attaque : reposer sur la corde, pas tirer dans le vide",
          texte: "Le geste signature de la basse : le doigt frappe la corde et vient se reposer sur la corde suivante (technique du rest stroke, « coup posé »). C'est ce qui donne à la basse son son rond, plein et contrôlé — et c'est aussi le meilleur moyen d'éviter les notes qui claquettent.",
          points: [
            "Jouant sur la corde G, le doigt repose sur D. Jouant sur E, il repose sur le micro ou s'arrête dans la main.",
            "Deux doigts en alternance dès maintenant : index, majeur, index, majeur — toujours dans cet ordre, même aux tempos lents.",
            "Ne tire jamais la corde vers l'extérieur : le mouvement est vers l'intérieur, traversant, puis il se pose.",
            "Si ça paraît lent et maladroit au début, c'est normal : c'est le geste qui portera tout ton jeu futur."
          ],
          liens: [
            { label: "BassBuzz — Are You Plucking the Wrong Way? (Bass Technique Showdown)", url: "https://youtu.be/VS0nUyMKYBQ" },
            { label: "StudyBass — Bass Technique", url: "https://www.studybass.com/lessons/bass-technique/" }
          ]
        }
      ],
      exercices: [
        { id: "e12a", titre: "Croches au métronome", duree: "2×4 min", consigne: "1 note par croche à 70 bpm puis 80 bpm, une corde au choix, alternance index/majeur. Compte « 1 et 2 et… » à voix haute la première semaine. Le métronome local fait ça exactement (subdivision : croches)." },
        { id: "e12b", titre: "Tab du jour", duree: "5 min", consigne: "À chaque séance : lis et joue une tab simple prise dans les listes du module 1.4. Objectif : lecture à vue lente mais correcte, sans revenir en arrière." },
        { id: "e12c", titre: "Alternance sans y penser", duree: "3 min", consigne: "Refais les croches du premier exercice sans regarder ta main droite. Vérifie à l'oreille que l'alternance index/majeur tient." },
        { id: "e12d", titre: "« Seven Nation Army » avec métronome", duree: "5 min", consigne: "Le riff au métronome, d'abord au tempo d'origine, puis un cran au-dessus. La régularité passe avant le tempo." }
      ],
      miniTests: [
        "32 croches consécutives régulières à 80 bpm, enregistrées : le métronome reste audible dans le jeu, ni noyé ni doublé.",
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
          texte: "De frette en frette, on avance d'un demi-ton. Le système musical entier repose sur douze notes, puis tout recommence une octave plus haut. C'est tout : la théorie qui te semble infinie tient en douze cases et deux exceptions.",
          points: [
            "Les sept notes « naturelles » : A, B, C, D, E, F, G (soit la-do-si-ré-mi-fa-sol).",
            "Entre presque chacune, il existe une note intermédiaire : le dièse (♯, un demi-ton plus haut) ou le bémol (♭, un demi-ton plus bas). A♯ et B♭ sont la même note, deux noms selon le contexte.",
            "Les deux exceptions : il n'y a rien entre B et C, ni entre E et F. Ces paires sont déjà à un demi-ton l'une de l'autre.",
            "Compte-les : 7 naturelles + 5 intermédiaires = 12 notes. Après la 12e, ça recommence (l'octave)."
          ],
          liens: [
            { label: "StudyBass — Basics", url: "https://www.studybass.com/lessons/basics/" },
            { label: "🇪🇸 DeBajoEléctrico — Curso Nivel Básico (playlist, notas en el mástil)", url: "https://www.youtube.com/playlist?list=PLhk3ZP_nccnGuQCWWPQIaSIy9sACbyWrn" }
          ]
        },
        {
          id: "l132",
          titre: "1.3.2 — Le manche est un motif qui se répète",
          texte: "Apprendre 12 notes × 20 frettes paraît effrayant, et c'est inutile : le manche est construit sur des répétitions qui le réduisent à une petite zone à mémoriser.",
          points: [
            "Après la 12e frette, tout se répète exactement : la 13e frette est la même note que la corde à vide (l'octave).",
            "D'une corde à l'autre, le motif est identique : ce qui est vrai de E vers A est vrai de A vers D et de D vers G (même écart entre toutes les cordes).",
            "Conséquence : mémoriser une zone de 5 frettes sur 4 cordes, c'est connaître un motif transposable partout."
          ],
          liens: [
            { label: "BassBuzz — Learn Your Bass Fretboard Notes (Easy Starter Method)", url: "https://youtu.be/tcok98Vk6uA" },
            { label: "StudyBass — Basics", url: "https://www.studybass.com/lessons/basics/" }
          ]
        },
        {
          id: "l133",
          titre: "1.3.3 — Ancre ton manche : cordes à vide + frettes 3 et 5",
          texte: "La méthode la plus efficace pour démarrer n'est pas d'apprendre tout d'un coup, mais d'installer des ancres : des notes dont tu es sûr à 100 %, et qui servent de tremplins pour déduire toutes les autres.",
          points: [
            "Ancres de niveau 1 : les cordes à vide — E, A, D, G (de la plus grave à la plus aiguë).",
            "Ancres de niveau 2 : la frette 3 — G, C, F, A♯.",
            "Ancres de niveau 3 : la frette 5 — A, D, G, C.",
            "Tout le reste se déduit : une frette de plus = un demi-ton vers la note suivante. Depuis A (frette 5 de la corde E) : frette 6 = A♯, frette 7 = B."
          ],
          astuce: "Vise l'aisance, pas la récitation : les ancres doivent venir instantanément, même au milieu d'un morceau.",
          liens: [
            { label: "BassBuzz — Learn Your Bass Fretboard Notes", url: "https://youtu.be/tcok98Vk6uA" }
          ]
        },
        {
          id: "l134",
          titre: "1.3.4 — Pourquoi c'est utile tout de suite",
          texte: "Les tablatures ne nomment jamais les notes — et c'est très bien pour jouer vite. Mais dès que tu voudras faire autre chose que lire, les noms deviennent le vocabulaire commun, et le vocabulaire ne s'improvise pas.",
          points: [
            "Communiquer : « on joue en E », « reste sur la fondamentale » — personne ne dit « frette 7, corde A ».",
            "Apprendre à l'oreille (Phase V) : reconnaître « c'est un A » est la moitié du travail.",
            "Comprendre une gamme (Phase III) : une gamme est une sélection de notes ; sans leur nom, pas de sélection possible.",
            "Éviter le plafond de verre : les autodidactes qui sautent cette étape y reviennent presque toujours — à un moment où c'est plus coûteux."
          ],
          liens: [
            { label: "StudyBass — Basics", url: "https://www.studybass.com/lessons/basics/" },
            { label: "🇪🇸 100 Lecciones — la théorie au service du répertoire", url: CL100 }
          ]
        }
      ],
      exercices: [
        { id: "e13a", titre: "Je te nomme, tu joues", duree: "2×4 min", consigne: "Choisis une note et une corde au hasard (« A, 3e corde ») et trouve-la en ≤ 3 secondes, frettes 1-5. Enchaîne les 12 notes en boucle. Utilise l'accordeur ou ton souvenir des ancres pour vérifier." },
        { id: "e13b", titre: "Chromatique en nommant", duree: "3 min", consigne: "Joue chaque frette de 1 à 5 sur chaque corde en nommant la note à voix haute. Les hésitations te disent exactement où réviser." },
        { id: "e13c", titre: "Maintien des acquis", duree: "5 min", consigne: "Croches au métronome (exercice du module 1.2) : les routines précédentes ne meurent jamais, elles deviennent ton échauffement permanent." }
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
      objectif: "Assembler rythme, lecture et notes dans des morceaux réels. Ce module ne s'arrête jamais : à partir d'ici, chaque semaine contient du répertoire.",
      lecons: [
        {
          id: "l141",
          titre: "1.4.1 — Choisir ses riffs : la règle des deux filtres",
          texte: "Le répertoire n'est pas une récompense qu'on mérite à la fin, c'est l'outil principal d'apprentissage. Encore faut-il choisir les bons morceaux — deux filtres suffisent.",
          points: [
            "Filtre 1 — la connaissance : choisis un riff que tu connais déjà en tant qu'auditeur. Ton oreille est alors le professeur : elle sait immédiatement si ce que tu joues est juste.",
            "Filtre 2 — la zone : la tab doit rester dans les frettes 1 à 5 travaillées au module 1.3. Si elle en sort, ce n'est pas un mauvais riff, c'est juste 3 semaines trop tôt.",
            "Trois réservoirs sourcés et gratuits ci-dessous : les riffs « infratikables » de BassBuzz, les 30 riffs iconiques avec tabs fournies, et le top 20 de TalkingBass."
          ],
          liens: [
            { label: "BassBuzz — 3 Beginner Bass Riffs (You Can't F**k Up) — bloqué au Royaume-Uni/Japon, tabs : Psycho Killer, 21 Guns, Walk on the Wild Side", url: "https://www.youtube.com/watch?v=fTaEJ6anqtg" },
            { label: "BassBuzz — Top 30 Most Iconic Bass Riffs", url: "https://youtu.be/XP5Fr_ugxPY" },
            { label: "Tabs Noteflight des 30 riffs (partitions jouables)", url: "https://www.noteflight.com/scores/view/b6aba8d47d8e6e620b177f33b0d55a0460bc8e5e" },
            { label: "TalkingBass — Top 20 MUST KNOW Bass Riffs for Beginners (vidéo + tabs)", url: "https://youtu.be/resOFVe2exc" },
            { label: "TalkingBass — page de la leçon Top 20 (tabs et tracks à télécharger)", url: "https://www.talkingbass.net/top-20-bass-riffs-beginners/" }
          ]
        },
        {
          id: "l142",
          titre: "1.4.2 — La méthode d'apprentissage d'un riff (à réutiliser toute la vie)",
          texte: "Un riff ne s'apprend pas en le jouant en boucle du début à la fin en se trompant. Il s'apprend par découpage et progressive — et cette méthode te servira pour chaque morceau des 6 prochains mois.",
          etapes: [
            "Écoute la ligne de basse en boucle, jusqu'à pouvoir la fredonner. Si tu ne peux pas la chanter, tu ne peux pas la jouer.",
            "Lis la tab (Songsterr la fait défiler synchronisée au morceau). Repère visuellement les sections et les répétitions.",
            "Joue très lentement, section par section, sans tempo. Chaque section doit être propre avant de passer à la suivante.",
            "Colle au métronome, puis au morceau original — éventuellement ralenti : la propreté d'abord, le tempo ensuite.",
            "Enregistre-toi et réécoute contre l'original. Note UNE chose à corriger la prochaine fois, pas dix."
          ],
          astuce: "Le déclic du module : « la dernière pratique, c'est apprendre des chansons » — toute la théorie des modules précédents existe pour servir ce moment (philosophie de 100 Lecciones).",
          liens: [
            { label: "Songsterr — tabs jouables synchronisées", url: "https://www.songsterr.com/?inst=bass" },
            { label: "StudyBass — Practicing", url: "https://www.studybass.com/lessons/practicing/" },
            { label: "🇪🇸 100 Lecciones — « Aprender canciones es sin duda la última práctica »", url: CL100 }
          ]
        },
        {
          id: "l143",
          titre: "1.4.3 — Jouer « avec » le disque, pas à côté",
          texte: "Il y a deux façons de connaître un riff : pouvoir jouer ses notes, et pouvoir se fondre dans le morceau. La deuxième est la seule qui compte — c'est la définition du groove pour un débutant : quand on écoute l'ensemble, on n'entend qu'un seul bassiste.",
          points: [
            "La cible n'est pas « je peux jouer les notes », c'est « je joue en même temps que l'enregistrement et on n'entend qu'un seul bassiste ».",
            "Travaille d'abord au tempo réduit avec le morceau : joué plus lentement mais ensemble vaut mieux que joué au bon tempo mais à côté.",
            "Les écoutes comparatives (ta version contre l'original) te montrent précisément où tu précèdes ou traînes le temps.",
            "Les vidéos « basse isolée » (piste de basse extraite du mix) aident l'oreille à savoir quoi écouter dans le morceau."
          ],
          liens: [
            { label: "BassBuzz — 5 Beginner Bass Lines to Show Off With (+How to Play 'Em Right)", url: "https://youtu.be/crO-k0sR4TM" },
            { label: "Tabs Noteflight des 5 lignes (partitions jouables)", url: "https://www.noteflight.com/scores/view/49aca64b67e08e2e2c1840d665c0ef52058df64d" },
            { label: "BassBuzz — Comment jouer avec un batteur", url: "https://youtu.be/PSw5uqkTPzs" },
            { label: "CoverSolutions — play-along basse avec tabs dans la vidéo", url: "https://www.youtube.com/@CoverSolutions" }
          ]
        }
      ],
      exercices: [
        { id: "e14a", titre: "Riff en cours, 3 sections", duree: "2×6 min", consigne: "Découpe le riff de la semaine en 3 sections. Cible : chaque section bouclée proprement 3 fois de suite avant de passer à la suivante." },
        { id: "e14b", titre: "Collage au morceau", duree: "5 min", consigne: "Joue avec l'enregistrement original, même à tempo réduit. Objectif : tenir ensemble, pas vite." },
        { id: "e14c", titre: "Enregistrement comparatif", duree: "3 min", consigne: "Enregistre-toi, réécoute contre l'original, note UNE chose à corriger la prochaine fois. Écris-la dans la note du module." },
        { id: "e14d", titre: "Routine maintenue", duree: "5 min", consigne: "Croches au métronome + 5 notes à nommer : les routines des modules précédents deviennent l'échauffement permanent de toutes tes séances." }
      ],
      miniTests: [
        "Un riff complet joué en synchronisation avec le morceau original, enregistré.",
        "Un deuxième riff (choix différent) joué de bout en bout au métronome."
      ],
      morceau: "2 nouveaux riffs au choix dans les listes sourcées"
    }
  ]
};
