/* ============================================================
   AGARTIA // base de données des dossiers
   Tout est chargé en global (pas de modules) pour que le site
   marche aussi bien en file:// que derrière un serveur.
   ============================================================ */

window.AGARTIA = {

  dossiers: {

    /* ---------------------------------------------------- */
    archives: {
      code: "DOSSIER 01",
      titre: "ARCHIVES DÉCLASSIFIÉES",
      slug: "archives",
      icone: "▤",
      teinte: "amber",
      accroche: "Ils ont tout écrit. Puis ils ont tout scanné. Puis ils ont mis un moteur de recherche dessus.",
      resume:
        "La partie la plus dérangeante des archives secrètes, c'est qu'elles sont publiques. " +
        "Des millions de pages déclassifiées dorment sur des serveurs gouvernementaux que personne ne lit. " +
        "Voici les portes d'entrée. Vraies. Officielles. Gratuites.",
      classification: "PUBLIC // DÉCLASSIFIÉ",
      menace: 3,
      sections: [
        {
          titre: "Portails officiels",
          liens: [
            { nom: "CIA Reading Room", url: "https://www.cia.gov/readingroom/", note: "13 millions de pages. Barre de recherche. Bon courage." },
            { nom: "The Vault (FBI)", url: "https://vault.fbi.gov/", note: "Dossiers FBI déclassifiés, en accès libre." },
            { nom: "National Archives — UFO records", url: "https://www.archives.gov/research/military/air-force/ufos", note: "Project Blue Book et compagnie, chez l'archiviste officiel des États-Unis." },
            { nom: "NSA — Déclassification & transparence", url: "https://www.nsa.gov/Helpful-Links/NSA-FOIA/Declassification-Transparency-Initiatives/", note: "Oui, la NSA a une page « transparence »." },
            { nom: "AARO — bureau UAP du Pentagone", url: "https://www.aaro.mil/", note: "Le bureau officiellement chargé des trucs qui volent bizarre." }
          ]
        },
        {
          titre: "Documents cultes",
          liens: [
            { nom: "Analysis of the Gateway Process", url: "https://www.cia.gov/readingroom/document/cia-rdp96-00788r001700210016-5", note: "Le mémo de 1983 sur la conscience hors du corps. Le classique absolu." },
            { nom: "Collection STARGATE", url: "https://www.cia.gov/readingroom/collection/stargate", note: "Le programme de vision à distance. 20 ans de budget public." },
            { nom: "Recherche : MKULTRA", url: "https://www.cia.gov/readingroom/search/site/MKULTRA", note: "Le dossier qu'on cite toujours sans jamais l'ouvrir. Ouvre-le." }
          ]
        },
        {
          titre: "Archivistes indépendants",
          liens: [
            { nom: "The Black Vault", url: "https://www.theblackvault.com/", note: "Un type qui envoie des demandes FOIA depuis ses 15 ans. Des millions de pages en ligne." },
            { nom: "National Security Archive", url: "https://nsarchive.gwu.edu/", note: "Université George Washington. Sérieux, sourcé, brutal." },
            { nom: "Internet Archive", url: "https://archive.org/", note: "La mémoire de secours de l'humanité." }
          ]
        }
      ],
      notes: [
        "Le vrai secret n'est pas caché. Il est mal indexé.",
        "Un document déclassifié n'est pas un document expliqué.",
        "Astuce : cherche le numéro de référence, pas le mot-clé."
      ]
    },

    /* ---------------------------------------------------- */
    corps: {
      code: "DOSSIER 02",
      titre: "PROTOCOLE CORPS",
      slug: "corps",
      icone: "◈",
      teinte: "green",
      accroche: "Avant de sauver le monde, apprends à dormir huit heures.",
      resume:
        "Le seul véhicule que tu ne peux pas changer. Ici : nutrition, force, sommeil, sources qui citent " +
        "des études plutôt que des influenceurs. Aucune poudre à vendre.",
      classification: "OPÉRATIONNEL // QUOTIDIEN",
      menace: 1,
      sections: [
        {
          titre: "Nutrition sans bullshit",
          liens: [
            { nom: "Examine.com", url: "https://examine.com/", note: "Chaque supplément, chaque étude, notée. La référence anti-arnaque." },
            { nom: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", note: "La source primaire. Lis les méta-analyses, pas les tweets." },
            { nom: "Cronometer", url: "https://cronometer.com/", note: "Compter les micronutriments, pas juste les calories." },
            { nom: "Table Ciqual (ANSES)", url: "https://ciqual.anses.fr/", note: "Composition nutritionnelle officielle des aliments, version française." }
          ]
        },
        {
          titre: "Fonte & performance",
          liens: [
            { nom: "Stronger By Science", url: "https://www.strongerbyscience.com/", note: "Hypertrophie et force, avec les graphiques et les nuances." },
            { nom: "Barbell Medicine", url: "https://www.barbellmedicine.com/", note: "Des médecins qui soulèvent. Excellent sur la douleur et la blessure." },
            { nom: "The Fitness Wiki", url: "https://thefitness.wiki/", note: "Programmes gratuits, guides débutants, zéro vente." },
            { nom: "Renaissance Periodization", url: "https://rpstrength.com/", note: "Volume, fréquence, périodisation. Très technique, très utile." }
          ]
        },
        {
          titre: "Sommeil & récupération",
          liens: [
            { nom: "Sleep Foundation", url: "https://www.sleepfoundation.org/", note: "Hygiène de sommeil, sans mysticisme." },
            { nom: "Institut national du sommeil (INSV)", url: "https://institut-sommeil-vigilance.org/", note: "Ressources françaises, fiches pratiques." },
            { nom: "OMS — activité physique", url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity", note: "Les recommandations officielles. Le plancher, pas le plafond." }
          ]
        }
      ],
      notes: [
        "Protocole minimal : dormir, marcher, soulever, manger des protéines, boire de l'eau.",
        "Tout ce qui promet un raccourci vend quelque chose.",
        "La constance bat l'intensité sur toute période supérieure à six semaines."
      ]
    },

    /* ---------------------------------------------------- */
    acceleration: {
      code: "DOSSIER 03",
      titre: "ACCÉLÉRATION",
      slug: "acceleration",
      icone: "⧗",
      teinte: "cyan",
      accroche: "La courbe ne t'attend pas. Elle ne t'a jamais attendu.",
      resume:
        "Intelligence artificielle, vitesse de la recherche, et l'inconfortable question de savoir où ça va. " +
        "Les deux camps sont ici : ceux qui poussent, ceux qui freinent. Lis les deux.",
      classification: "EN COURS // TEMPS RÉEL",
      menace: 4,
      sections: [
        {
          titre: "Le flux brut",
          liens: [
            { nom: "arXiv — cs.AI", url: "https://arxiv.org/list/cs.AI/recent", note: "La recherche avant qu'elle devienne un produit." },
            { nom: "Hugging Face", url: "https://huggingface.co/", note: "Les modèles, en vrai, téléchargeables aujourd'hui." },
            { nom: "Epoch AI", url: "https://epoch.ai/", note: "Les données sur la compute, les tendances, les courbes. Chiffré." },
            { nom: "Anthropic — Research", url: "https://www.anthropic.com/research", note: "Interprétabilité, alignement, papiers publics." }
          ]
        },
        {
          titre: "Les deux camps",
          liens: [
            { nom: "LessWrong", url: "https://www.lesswrong.com/", note: "Le camp « ralentissez ». Dense, exigeant, parfois génial." },
            { nom: "Alignment Forum", url: "https://www.alignmentforum.org/", note: "La version technique du risque." },
            { nom: "Beff Jezos — notes e/acc", url: "https://beff.substack.com/", note: "Le camp « appuyez ». Thermodynamique et memes." },
            { nom: "AI Explained", url: "https://www.youtube.com/@aiexplained-official", note: "Vulgarisation qui lit vraiment les papiers." }
          ]
        },
        {
          titre: "Construire",
          liens: [
            { nom: "Claude Code — docs", url: "https://code.claude.com/docs", note: "Un agent dans ton terminal." },
            { nom: "Anthropic API", url: "https://docs.claude.com/", note: "Pour arrêter de lire et commencer à brancher." },
            { nom: "Hugging Face — Papers", url: "https://huggingface.co/papers", note: "Les papiers du jour, avec les modèles en face." }
          ]
        }
      ],
      notes: [
        "Personne ne conduit. Tout le monde a un pied sur une pédale.",
        "Le débat « accélérer / ralentir » suppose qu'il existe un volant.",
        "Le meilleur moyen de prédire la courbe est de construire dessus."
      ]
    },

    /* ---------------------------------------------------- */
    racines: {
      code: "DOSSIER 04",
      titre: "RACINES",
      slug: "racines",
      icone: "✡",
      teinte: "blue",
      accroche: "Trois mille ans d'archives, et pas une seule ligne perdue.",
      resume:
        "Ressources sur le judaïsme : textes, étude, calendrier, apprentissage. " +
        "Des bibliothèques réelles, ouvertes, gratuites, avec le texte original en regard de la traduction.",
      classification: "TRANSMIS // SANS INTERRUPTION",
      menace: 0,
      sections: [
        {
          titre: "Les textes",
          liens: [
            { nom: "Sefaria", url: "https://www.sefaria.org/", note: "Tanakh, Talmud, Michna, commentaires. Hébreu + traduction, entièrement lié. Le trésor." },
            { nom: "Sefaria — le Talmud (Daf Yomi)", url: "https://www.sefaria.org/daf-yomi", note: "Une page de Talmud par jour. Le cycle mondial." },
            { nom: "Mechon Mamre", url: "https://mechon-mamre.org/", note: "Texte hébreu vocalisé, brut, sans fioriture." },
            { nom: "HebrewBooks", url: "https://hebrewbooks.org/", note: "Des dizaines de milliers d'ouvrages scannés." }
          ]
        },
        {
          titre: "Étudier & comprendre",
          liens: [
            { nom: "Chabad.org", url: "https://www.chabad.org/", note: "Cours, textes, halakha, immense base d'articles." },
            { nom: "My Jewish Learning", url: "https://www.myjewishlearning.com/", note: "Porte d'entrée pédagogique, non confessionnelle." },
            { nom: "Torah.org", url: "https://torah.org/", note: "Cours par email et par sujet, depuis les années 90." },
            { nom: "Aleph Beta", url: "https://www.alephbeta.org/", note: "Analyse littéraire du texte, en vidéo." }
          ]
        },
        {
          titre: "Calendrier & pratique",
          liens: [
            { nom: "Hebcal", url: "https://www.hebcal.com/", note: "Calendrier hébraïque, horaires, parasha de la semaine. API incluse." },
            { nom: "Consistoire de France", url: "https://www.consistoire.org/", note: "Ressources et communautés en France." },
            { nom: "Akadem", url: "https://akadem.org/", note: "Le campus numérique juif francophone. Des milliers de conférences." }
          ]
        }
      ],
      notes: [
        "La tradition est un fil rouge tendu sur trois millénaires.",
        "Une question bien posée vaut mieux qu'une réponse rapide.",
        "Sefaria est gratuit et open source. Profites-en."
      ]
    },

    /* ---------------------------------------------------- */
    agartha: {
      code: "DOSSIER 05",
      titre: "AGARTHA",
      slug: "agartha",
      icone: "◉",
      teinte: "violet",
      accroche: "Sous tes pieds, à peine six mille kilomètres. Personne n'y est allé.",
      resume:
        "Le royaume souterrain. La Terre creuse. Shambhala, Agartha, les pôles ouverts. " +
        "C'est de la mythologie et de la littérature — et c'est passionnant à ce titre. " +
        "Ci-dessous : les textes originaux, et la géologie qui explique ce qu'il y a vraiment en bas.",
      classification: "FOLKLORE // NON VÉRIFIÉ",
      menace: 5,
      sections: [
        {
          titre: "Les textes fondateurs",
          liens: [
            { nom: "Gutenberg — « hollow earth »", url: "https://www.gutenberg.org/ebooks/search/?query=hollow+earth", note: "Les romans du XIXe qui ont tout lancé, en domaine public." },
            { nom: "Archive.org — Agartha", url: "https://archive.org/search?query=agartha", note: "Les ouvrages ésotériques scannés. Saint-Yves d'Alveydre, Ossendowski et compagnie." },
            { nom: "Wikipédia — Agartha", url: "https://fr.wikipedia.org/wiki/Agartha", note: "L'histoire du mythe, sa généalogie littéraire." },
            { nom: "Wikipédia — Terre creuse", url: "https://fr.wikipedia.org/wiki/Terre_creuse", note: "De Halley à aujourd'hui : comment une hypothèse scientifique devient un mythe." }
          ]
        },
        {
          titre: "Ce qu'il y a vraiment en dessous",
          liens: [
            { nom: "USGS — intérieur de la Terre", url: "https://www.usgs.gov/programs/earthquake-hazards/science/earths-interior", note: "Le manteau, le noyau, et pourquoi on le sait sans creuser." },
            { nom: "Forage de Kola (le trou le plus profond)", url: "https://fr.wikipedia.org/wiki/Forage_supraprofond_de_Kola", note: "12 262 mètres. Soit 0,2 % du rayon terrestre. On a à peine gratté." },
            { nom: "IRIS — visualiseur de séismes", url: "https://ds.iris.edu/seismon/", note: "Les ondes sismiques traversent la planète. C'est notre échographie." }
          ]
        },
        {
          titre: "Le vrai monde souterrain",
          liens: [
            { nom: "Grotte de Movile (Roumanie)", url: "https://en.wikipedia.org/wiki/Movile_Cave", note: "Un écosystème isolé depuis 5 millions d'années. Réel. Vérifié. Plus fou que le mythe." },
            { nom: "Deep carbon / biosphère profonde", url: "https://deepcarbon.net/", note: "Il y a de la vie à des kilomètres sous la croûte. Beaucoup de vie." },
            { nom: "Derinkuyu, la cité souterraine", url: "https://fr.wikipedia.org/wiki/Derinkuyu", note: "18 étages sous terre, 20 000 habitants. Construite par des humains." }
          ]
        }
      ],
      notes: [
        "Le mythe est faux. Les cités souterraines réelles sont plus impressionnantes.",
        "0,2 %. C'est la profondeur maximale jamais atteinte par un forage humain.",
        "Si tu veux du vertige, lis sur la biosphère profonde. C'est du vrai, et c'est démentiel."
      ]
    },

    /* ---------------------------------------------------- */
    contact: {
      code: "DOSSIER 06",
      titre: "CONTACT",
      slug: "contact",
      icone: "☄",
      teinte: "red",
      accroche: "Le ciel est immense, ancien, et statistiquement bavard.",
      resume:
        "Phénomènes aérospatiaux non identifiés, recherche de vie extraterrestre, et le silence assourdissant " +
        "du paradoxe de Fermi. Les sources officielles et les vraies données scientifiques.",
      classification: "OUVERT // NON RÉSOLU",
      menace: 4,
      sections: [
        {
          titre: "Position officielle",
          liens: [
            { nom: "AARO (Pentagone)", url: "https://www.aaro.mil/", note: "Le bureau créé pour traiter les signalements. Rapports publics." },
            { nom: "NASA — étude UAP", url: "https://science.nasa.gov/uap/", note: "Le panel indépendant de la NASA. Conclusion : il faut de meilleures données." },
            { nom: "Archives nationales US — UFO", url: "https://www.archives.gov/research/military/air-force/ufos", note: "Project Blue Book, l'intégrale." },
            { nom: "GEIPAN (CNES)", url: "https://www.cnes-geipan.fr/", note: "L'équivalent français, au CNES. Tous les cas, classés A à D. Rare dans le monde." }
          ]
        },
        {
          titre: "Chercher pour de vrai",
          liens: [
            { nom: "SETI Institute", url: "https://www.seti.org/", note: "Cinquante ans à écouter." },
            { nom: "Breakthrough Listen", url: "https://breakthroughinitiatives.org/initiative/1", note: "Le plus grand programme d'écoute jamais financé." },
            { nom: "NASA Exoplanet Archive", url: "https://exoplanetarchive.ipac.caltech.edu/", note: "Plus de 5 000 planètes confirmées. Le compteur monte chaque mois." },
            { nom: "Galileo Project (Harvard)", url: "https://projects.iq.harvard.edu/galileo", note: "Instrumenter le ciel au lieu de commenter des vidéos floues." }
          ]
        },
        {
          titre: "Le silence",
          liens: [
            { nom: "Paradoxe de Fermi", url: "https://fr.wikipedia.org/wiki/Paradoxe_de_Fermi", note: "« Où sont-ils ? » La question la plus lourde jamais posée en déjeunant." },
            { nom: "Wow! signal", url: "https://fr.wikipedia.org/wiki/Signal_Wow!", note: "72 secondes en 1977. Jamais reproduit. Jamais expliqué." },
            { nom: "Échelle de Kardachev", url: "https://fr.wikipedia.org/wiki/%C3%89chelle_de_Kardachev", note: "Nous sommes à 0,7. C'est vexant." }
          ]
        }
      ],
      notes: [
        "« Non identifié » veut dire non identifié. Pas « extraterrestre ».",
        "95 % des cas GEIPAN sont expliqués. Les 5 % restants sont le sujet.",
        "L'absence de preuve, à cette échelle, commence à peser."
      ]
    },

    /* ---------------------------------------------------- */
    bazar: {
      code: "DOSSIER 07",
      titre: "LE BAZAR",
      slug: "bazar",
      icone: "✷",
      teinte: "pink",
      accroche: "Aucune cohérence. Aucune excuse. Clique.",
      resume:
        "Le tiroir du bas. Des sites inutiles, des cartes en temps réel, des vieux internets, " +
        "des choses qui n'ont aucune raison d'exister. C'est le meilleur dossier et tu le sais.",
      classification: "NON CLASSÉ // CHAOS",
      menace: 2,
      sections: [
        {
          titre: "Internet ne va pas bien",
          liens: [
            { nom: "The Useless Web", url: "https://theuselessweb.com/", note: "Un bouton. Une destination absurde. Recommence." },
            { nom: "Cameron's World", url: "https://www.cameronsworld.net/", note: "Un collage de GeoCities. Le web de 1998, embaumé." },
            { nom: "Pointer Pointer", url: "https://pointerpointer.com/", note: "Il trouve une photo de quelqu'un qui pointe ton curseur. À chaque fois." },
            { nom: "Wiby", url: "https://wiby.me/", note: "Un moteur de recherche pour les pages faites à la main." },
            { nom: "Windows 93", url: "https://www.windows93.net/", note: "Un OS qui n'a jamais existé, entièrement jouable." }
          ]
        },
        {
          titre: "La planète en direct",
          liens: [
            { nom: "Radio Garden", url: "https://radio.garden/", note: "Fais tourner le globe, écoute une radio locale à Oulan-Bator." },
            { nom: "Windy", url: "https://www.windy.com/", note: "Les vents de la Terre entière, animés. Hypnotique." },
            { nom: "FlightRadar24", url: "https://www.flightradar24.com/", note: "Tout ce qui vole, maintenant." },
            { nom: "SpaceWeather", url: "https://spaceweather.com/", note: "Le bulletin météo du Soleil. Aurores et éruptions." },
            { nom: "Stellarium Web", url: "https://stellarium-web.org/", note: "Le ciel exact au-dessus de ta tête, dans le navigateur." }
          ]
        },
        {
          titre: "Terriers à lapin",
          liens: [
            { nom: "Wikipédia — page au hasard", url: "https://fr.wikipedia.org/wiki/Sp%C3%A9cial:Page_au_hasard", note: "La roulette. Deux heures plus tard tu es expert en barrages hydrauliques soviétiques." },
            { nom: "Atlas Obscura", url: "https://www.atlasobscura.com/", note: "Les endroits bizarres du monde réel, cartographiés." },
            { nom: "Index des sujets dits pseudoscientifiques", url: "https://en.wikipedia.org/wiki/List_of_topics_characterized_as_pseudoscience", note: "Un index géant, sourcé. Une soirée entière, facile." },
            { nom: "Internet Archive — logiciels MS-DOS", url: "https://archive.org/details/softwarelibrary_msdos_games", note: "Des milliers de jeux DOS jouables dans l'onglet." }
          ]
        }
      ],
      notes: [
        "Ce dossier n'a pas de thèse.",
        "Si tu es arrivé jusqu'ici, tu es exactement le public visé.",
        "Ferme cet onglet. Non, tu ne le feras pas."
      ]
    }
  },

  /* --------------------------------------------------------
     Transmissions : le bandeau défilant, en bas de page.
     -------------------------------------------------------- */
  transmissions: [
    "Le fil rouge n'est pas une métaphore, c'est du fil de coton.",
    "13 millions de pages déclassifiées attendent un lecteur.",
    "0,2 % — profondeur maximale atteinte par un forage humain.",
    "5 000 exoplanètes confirmées. Le compteur monte.",
    "Dormir reste le protocole le plus sous-estimé.",
    "Le signal Wow! a duré 72 secondes. Il y a presque cinquante ans.",
    "Une page de Talmud par jour, sept ans et demi pour le cycle.",
    "Ce site ne collecte rien. Il n'a même pas de serveur pour ça.",
    "La courbe de la compute double plus vite que ton avis sur elle.",
    "Derinkuyu : 18 étages, sous terre, creusés à la main.",
    "Personne ne conduit.",
    "Vérifie les sources. Toutes. Y compris celles-ci.",
    "Il y a plus de vie sous la croûte terrestre que dans les océans.",
    "Le mythe est toujours moins étrange que le réel documenté.",
    "Tu as ouvert sept dossiers. Il n'y en a que sept."
  ],

  /* --------------------------------------------------------
     L'oracle : génère une phrase absurde mais grammaticale.
     -------------------------------------------------------- */
  oracle: {
    sujets: [
      "Le sous-comité", "Un archiviste de nuit", "La sonde", "Le fil rouge",
      "Un vieux modem", "Le noyau externe", "Le protocole du mardi", "La commission",
      "Un satellite hors service", "Le dernier lecteur de microfiches", "Le bibliothécaire",
      "Une antenne oubliée dans le Nevada", "Le comité de relecture", "Ton propre navigateur"
    ],
    verbes: [
      "a discrètement reclassé", "refuse de commenter", "a perdu la trace de",
      "transmet en boucle", "a demandé la déclassification de", "corrèle anormalement avec",
      "a été retiré du budget après", "attend toujours la validation de",
      "surveille depuis 1978", "a mal indexé", "signale une anomalie dans"
    ],
    objets: [
      "trois cartons de rapports météo",
      "un signal reçu deux fois",
      "la version française du dossier",
      "une note manuscrite non signée",
      "le taux de protéines recommandé",
      "un fichier nommé FINAL_v7_vraiment_final",
      "les coordonnées d'un puits en Sibérie",
      "quatorze secondes de bande magnétique",
      "un tableau Excel de 1996",
      "la page 412, absente",
      "un accusé de réception daté de demain"
    ],
    chutes: [
      "Aucune suite n'est prévue.",
      "Le dossier reste ouvert.",
      "Personne n'a relancé.",
      "Classé sans suite, puis reclassé.",
      "La réunion a été reportée sine die.",
      "On attend toujours le tampon.",
      "Ce n'est probablement rien.",
      "Vérification en cours depuis onze ans."
    ]
  }
};
