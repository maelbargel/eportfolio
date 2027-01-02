/* =====================================================================
   CONTENU DU SITE – c'est le seul fichier à modifier pour changer les textes.
   Chaque texte existe en { fr: "...", en: "..." }.
   ===================================================================== */
window.SITE = {

  /* Liens et fichiers : laisse "" tant que tu ne les as pas.
     Exemples : photo: "img/photo.jpg", videoPitch: "video/pitch.mp4",
                videoJp: "video/japonais.mp4", cvFr: "docs/CV-Mael-Bargel-FR.pdf" */
  cfg: {
    photo: "img/mael.jpg",
    videoPitch: "https://youtu.be/5dqQHneAT4c",
    videoJp: "https://youtu.be/efaQE_qQP00",
    linkedin: "https://www.linkedin.com/in/ma%C3%ABl-bargel-754b71386/",
    cvFr: "docs/CV-Mael-Bargel-FR.pdf",
    cvEn: "docs/CV-Mael-Bargel-EN.pdf",
    jobAd: "",          /* poste visé, ex. "docs/poste-vise.pdf" */
    coverLetter: "",    /* lettre de motivation, ex. "docs/lettre-motivation.pdf" */
    janPresentation: "", /* présentation de janvier, ex. "docs/presentation-janvier.pdf" */
    email: "bargelmael@gmail.com",
    phone: { fr: "06 02 17 90 03", en: "+33 6 02 17 90 03" }
  },

  ui: {
    fr: {
      role: "Étudiant à l'ENSEEIHT", dept: "Département des Sciences du numérique",
      cvFr: "CV (Français)", cvEn: "CV (Anglais)", linkedin: "LinkedIn",
      welcome: "Bienvenue",
      explore: "Explorer le portfolio", discover: "Découvrir",
      all: "Tout", projects: "Projets", experiences: "Expériences",
      kindProject: "Projet", kindExperience: "Expérience",
      emptyProject: "Pas encore de projet ajouté", emptyExperience: "Pas encore d'expérience ajoutée",
      emptyHint: "Cette section se remplira au fil de mon parcours.",
      contact: "Contact", contactText: "Un projet, une question, une opportunité ? Écrivez-moi.",
      phoneLbl: "Tél", emailLbl: "E-mail", onlineLbl: "En ligne",
      menu: "Menu", theme: "Changer de thème", language: "Langue", nav: "Navigation principale",
      toAdd: "Lien à ajouter", copy: "© 2026 par Maël BARGEL",
      catPerso: "Projet personnel", catAcademique: "Projet académique",
      statActive: "Joueurs actifs", statVisits: "Visites", statFavorites: "Favoris", statLikes: "J'aime", statUpdated: "Mis à jour le",
      statsNote: "Statistiques Roblox, actualisées toutes les heures", statsAsOf: "relevé du", viewOnRoblox: "Voir le jeu sur Roblox ↗",
      /* Carte des mobilités */
      stateDone: "Fait", stateLive: "En cours", statePlan: "Projet / à venir",
      mapLabel: "Carte du monde des mobilités", mapHint: "Clique sur un point de la carte pour afficher la mobilité.",
      mapTip: "Glisse pour déplacer la carte. Zoom : boutons + / − ou Ctrl + molette.",
      zoomIn: "Zoom avant", zoomOut: "Zoom arrière", zoomReset: "Voir toute la carte",
      closeCard: "Fermer la carte", places: "Lieux", placeholder: "À compléter",
      /* Page carrière */
      secCv: "Mes CV", secVideos: "Mes vidéos de présentation", secLinkedin: "Sur LinkedIn",
      cvFrDesc: "Curriculum vitae en français", cvEnDesc: "Curriculum vitae en anglais",
      secApplication: "Dossier de candidature", secJan: "Présentation de janvier", secReports: "Rapports de stage", reportBtn: "Lire le rapport",
      jobAdTitle: "Poste visé", jobAdDesc: "Description du poste d'ingénieur logiciel junior dans le jeu vidéo que je vise à l'issue de ma formation.", jobAdBtn: "Voir le poste",
      coverTitle: "Lettre de motivation", coverDesc: "Ma lettre de motivation pour cette annonce, avec mes CV ci-dessus.", coverBtn: "Ouvrir la lettre",
      janTitle: "Présentation de janvier", janDesc: "Diapositives de mes recherches sur mon projet professionnel (PPP).", janBtn: "Voir la présentation",
      download: "Ouvrir le CV", pitchTitle: "Elevator pitch", pitchLabel: "Elevator pitch, 2 minutes 56",
      jpTitle: "Présentation en japonais", jpLabel: "Vidéo de présentation en japonais", watchYoutube: "Voir sur YouTube",
      linkedinText: "Retrouve mon parcours et mes projets sur mon profil LinkedIn.", openProfile: "Voir mon profil"
    },
    en: {
      role: "Student at ENSEEIHT", dept: "Digital Sciences Department",
      cvFr: "CV (French)", cvEn: "CV (English)", linkedin: "LinkedIn",
      welcome: "Welcome",
      explore: "Explore the portfolio", discover: "Learn more",
      all: "All", projects: "Projects", experiences: "Experience",
      kindProject: "Project", kindExperience: "Experience",
      emptyProject: "No project added yet", emptyExperience: "No experience added yet",
      emptyHint: "This section will grow as my journey does.",
      contact: "Contact", contactText: "A project, a question, an opportunity? Get in touch.",
      phoneLbl: "Phone", emailLbl: "Email", onlineLbl: "Online",
      menu: "Menu", theme: "Toggle theme", language: "Language", nav: "Main navigation",
      toAdd: "Link to be added", copy: "© 2026 Maël BARGEL",
      catPerso: "Personal project", catAcademique: "Academic project",
      statActive: "Active players", statVisits: "Visits", statFavorites: "Favorites", statLikes: "Likes", statUpdated: "Updated",
      statsNote: "Roblox statistics, refreshed every hour", statsAsOf: "as of", viewOnRoblox: "View the game on Roblox ↗",
      stateDone: "Done", stateLive: "Ongoing", statePlan: "Planned",
      mapLabel: "World map of my mobility", mapHint: "Click a dot on the map to see the mobility.",
      mapTip: "Drag to move the map. Zoom: + / − buttons or Ctrl + scroll.",
      zoomIn: "Zoom in", zoomOut: "Zoom out", zoomReset: "Show the whole map",
      closeCard: "Close card", places: "Places", placeholder: "To be completed",
      secCv: "My CVs", secVideos: "My introduction videos", secLinkedin: "On LinkedIn",
      cvFrDesc: "Curriculum vitae in French", cvEnDesc: "Curriculum vitae in English",
      secApplication: "Application file", secJan: "January presentation", secReports: "Internship reports", reportBtn: "Read the report",
      jobAdTitle: "Targeted position", jobAdDesc: "Description of the junior software engineer position in video games that I am aiming for after my studies.", jobAdBtn: "View the position",
      coverTitle: "Cover letter", coverDesc: "My cover letter for this ad, to go with my CVs above.", coverBtn: "Open the letter",
      janTitle: "January presentation", janDesc: "Slides on the research I did for my professional project (PPP).", janBtn: "View the presentation",
      download: "Open CV", pitchTitle: "Elevator pitch", pitchLabel: "Elevator pitch, 2 minutes 56",
      jpTitle: "Introduction in Japanese", jpLabel: "Introduction video in Japanese", watchYoutube: "Watch on YouTube",
      linkedinText: "Find my background and projects on my LinkedIn profile.", openProfile: "View my profile"
    }
  },

  /* Rapports de stage (page Développement de carrière). Pour en ajouter un : copie un bloc.
     file : chemin du PDF, ex. "docs/rapport-stage-japon.pdf" (laisse "" tant qu'il n'est pas prêt). */
  reports: [
    { file: "docs/rapport-stage-japon.pdf", btn: { fr: "Lire le rapport", en: "Read the report" },
      title: { fr: "Rapport de stage – Japon", en: "Internship report – Japan" },
      desc:  { fr: "Stage de 4 semaines dans un hôtel à Izu-Kogen (Hannari), été 2026.", en: "4-week internship in a hotel in Izu-Kogen (Hannari), summer 2026." } },
    { file: "docs/attestation-sejour-japon.pdf", btn: { fr: "Voir l'attestation", en: "View the certificate" },
      title: { fr: "Attestation de stage – Japon", en: "Internship certificate – Japan" },
      desc:  { fr: "Attestation de l'Intercultural Society for the Arts (Tokyo) : séminaire du 6 au 25 juillet, stage à l'hôtel du 27 juillet au 22 août 2026. Document en anglais.", en: "Certificate from the Intercultural Society for the Arts (Tokyo): seminar from 6 to 25 July, hotel internship from 27 July to 22 August 2026." } }
  ],

  /* Pages : ordre du menu */
  pages: [
    { id: "home",       href: "index.html",      art: "spark",
      nav:   { fr: "Bienvenue", en: "Welcome" },
      title: { fr: "Bienvenue", en: "Welcome" } },
    { id: "projets",    href: "projets.html",    art: "game",
      nav:   { fr: "Cours / Projets d'ingénierie", en: "Courses / Engineering projects" },
      title: { fr: "Projets et Expériences", en: "Projects and Experience" },
      intro: { fr: "Une présentation de mes différents projets et expériences professionnelles.", en: "An overview of my projects and professional experience." } },
    { id: "mobilites",  href: "mobilites.html",  art: "planet",
      nav:   { fr: "Mobilités", en: "Mobility" },
      title: { fr: "Mobilités", en: "Mobility" },
      intro: { fr: "Une carte du monde de mes séjours et échanges. Chaque point ouvre la fiche de la mobilité.", en: "A world map of my stays and exchanges. Each dot opens the mobility's card." } },
    { id: "carriere",   href: "carriere.html",   art: "growth",
      nav:   { fr: "Développement de carrière", en: "Career development" },
      title: { fr: "Développement de carrière", en: "Career development" },
      intro: { fr: "Mes CV, mes vidéos de présentation et mon profil LinkedIn.", en: "My CVs, introduction videos and LinkedIn profile." } },
    { id: "engagement", href: "engagement.html", art: "globe",
      nav:   { fr: "Engagement civil", en: "Civic engagement" },
      title: { fr: "Engagement civil", en: "Civic engagement" },
      intro: { fr: "Une présentation de mes différents engagements civils.", en: "An overview of my civic engagements." } },
    { id: "interets",   href: "interets.html",   art: "racket",
      nav:   { fr: "Centres d'intérêts", en: "Interests" },
      title: { fr: "Centres d'intérêts", en: "Interests" },
      intro: { fr: "Une présentation de mes différents centres d'intérêts.", en: "An overview of my interests." } }
  ],

  /* Page d'accueil : description de qui je suis + phrase d'introduction du portfolio */
  intro: {
    fr: "Je suis étudiant à l'<strong>ENSEEIHT (N7)</strong>, une grande école d'ingénieurs française. Je suis le cursus Sciences du numérique, et plus précisément le parcours <strong>Systèmes Logiciels</strong>.",
    en: "I'm a student at <strong>ENSEEIHT (N7)</strong>, a leading French engineering school. I'm following the Digital Sciences curriculum, and more specifically the <strong>Software Systems</strong> track."
  },
  portfolioIntro: {
    fr: "Ce portfolio rassemble mes projets, mes mobilités, mon engagement et mon parcours. Bonne visite !",
    en: "This portfolio brings together my projects, mobility, engagement and background. Enjoy your visit!"
  },
  tileText: {
    projets:    { fr: "Mes projets d'ingénierie et mes expériences.", en: "My engineering projects and experience." },
    mobilites:  { fr: "Une carte du monde de mes séjours et échanges.", en: "A world map of my stays and exchanges." },
    carriere:   { fr: "Mes CV, mes vidéos de présentation et mon LinkedIn.", en: "My CVs, introduction videos and LinkedIn." },
    engagement: { fr: "Théâtre interactif, Fresque du climat.", en: "Interactive theatre, Climate Fresk." },
    interets:   { fr: "Sport, jeux vidéo, manga et anime.", en: "Sport, video games, manga and anime." }
  },

  /* Projets et expériences. type : "projet" ou "experience".
     Ajoute img: "img/mon-image.jpg" pour remplacer le visuel abstrait par une vraie image. */
  items: [
    {
      /* category : "perso" (projet personnel) ou "academique" (projet académique) */
      type: "projet", art: "game", img: "img/roblox-jeu.jpg", fit: "wide", category: "perso",
      /* Statistiques mises à jour toutes les heures par .github/workflows/roblox-stats.yml */
      stats: { src: "data/roblox-stats.json", url: "https://www.roblox.com/games/131576522724952/Untitled-Slayer" },
      title:  { fr: "Développement d'un jeu Roblox", en: "Roblox game development" },
      role:   { fr: "Propriétaire", en: "Owner" },
      status: { fr: "Projet actif", en: "Active project" }, live: true,
      /* Une liste ([...]) s'affiche en puces ; un simple texte ("...") s'affiche en paragraphe. */
      desc:   { fr: ["Développement et publication d'un jeu multijoueur RPG en monde ouvert sur Roblox (architecture client-serveur).",
                     "Conception et implémentation des systèmes principaux et des interfaces utilisateurs (UI/UX) : combat, inventaire, dialogues, quêtes et économie.",
                     "Gestion de projet et coordination de prestataires externes (animateurs, artistes VFX/SFX) avec gestion d'un budget alloué.",
                     "Management d'une communauté de plus de 10 000 membres (recrutement et encadrement d'une équipe de modération, support et phases de test)."],
                en: ["Development and release of an open-world multiplayer RPG on Roblox (client-server architecture).",
                     "Design and implementation of the core systems and user interfaces (UI/UX): combat, inventory, dialogues, quests and economy.",
                     "Project management and coordination of external contractors (animators, VFX/SFX artists) within an allocated budget.",
                     "Management of a community of more than 10,000 members (recruiting and supervising a moderation team, support and testing phases)."] },
      tags:   { fr: ["Roblox", "Luau", "Client-serveur", "UI/UX", "Gestion de projet", "Community management"], en: ["Roblox", "Luau", "Client-server", "UI/UX", "Project management", "Community management"] }
    },
    {
      type: "projet", art: "stage", category: "academique",
      title:  { fr: "Piano7", en: "Piano7" },
      role:   { fr: "Projet collaboratif · 1re année, ENSEEIHT", en: "Team project · 1st year, ENSEEIHT" },
      desc:   { fr: ["Conception et développement collaboratif d'une application d'apprentissage du piano en Java.",
                     "Application de la méthodologie Agile / Scrum : gestion du backlog via des User Stories, planification par Sprints et phases d'exploration technique (Spikes)."],
                en: ["Collaborative design and development of a piano-learning application in Java.",
                     "Application of the Agile / Scrum methodology: backlog managed through User Stories, planning in Sprints and technical exploration phases (Spikes)."] },
      tags:   { fr: ["Java", "Agile", "Scrum", "Travail en équipe"], en: ["Java", "Agile", "Scrum", "Teamwork"] }
    },
    {
      type: "projet", art: "spark", category: "academique",
      title:  { fr: "Minishell", en: "Minishell" },
      role:   { fr: "Projet individuel · 1re année, ENSEEIHT", en: "Individual project · 1st year, ENSEEIHT" },
      desc:   { fr: ["Développement en C d'un interpréteur de commandes Unix (API système POSIX).",
                     "Gestion du cycle de vie des processus et de l'exécution de commandes via les appels système (fork, exec, wait).",
                     "Gestion des signaux (SIGINT, SIGTSTP, SIGCHLD), des redirections d'entrées/sorties et des tubes de communication (pipe)."],
                en: ["Development in C of a Unix command interpreter (POSIX system API).",
                     "Process life-cycle management and command execution through system calls (fork, exec, wait).",
                     "Handling of signals (SIGINT, SIGTSTP, SIGCHLD), input/output redirections and communication pipes."] },
      tags:   { fr: ["C", "POSIX", "Systèmes", "Processus"], en: ["C", "POSIX", "Systems", "Processes"] }
    }
  ],

  /* Mobilités affichées sur la carte.
     state : "done" (fait), "live" (en cours) ou "plan" (projet / à venir)
     lat / lon : coordonnées du point (ex. Athènes 37.98 / 23.73, Tokyo 35.68 / 139.69)
     placeholder: true affiche un badge « À compléter » (à retirer une fois la fiche remplie) */
  mobilites: [
    {
      id: "lost-in-space", state: "done", lat: 37.98, lon: 23.73,
      place: { fr: "Grèce", en: "Greece" },
      art: "planet", img: "", more: "",
      eyebrow: { fr: "Échange international", en: "International exchange" },
      title:   { fr: "Lost in Space – Erasmus+", en: "Lost in Space – Erasmus+" },
      role:    { fr: "Collège – 4ème et 3ème", en: "Middle school – 4ème and 3ème" },
      desc:    { fr: "Échange international avec 5 partenaires internationaux sur le thème de l'astronomie. Durant ce projet, j'ai eu un correspondant grec qui m'a accueilli, puis je l'ai à mon tour accueilli. Au cours de ces années, j'ai participé à la mise en place du chemin des planètes dans ma commune.",
                 en: "International exchange with 5 international partners on the theme of astronomy. During this project, a Greek penpal hosted me, and I later hosted him in return. Over those years, I helped set up the planet trail in my town." },
      tags:    { fr: ["Erasmus+", "Astronomie", "5 partenaires"], en: ["Erasmus+", "Astronomy", "5 partners"] }
    },
    {
      id: "japon", state: "done", lat: 35.68, lon: 139.69,
      place: { fr: "Japon", en: "Japan" },
      art: "sun", img: "",
      eyebrow: { fr: "Séjour linguistique et stage", en: "Language stay and internship" },
      title:   { fr: "Séjour linguistique au Japon", en: "Language stay in Japan" },
      role:    { fr: "6 juillet – 22 août 2026 · 7 semaines", en: "6 July – 22 August 2026 · 7 weeks" },
      docs:    [{ file: "docs/attestation-sejour-japon.pdf", label: { fr: "Attestation de séjour (PDF, en anglais)", en: "Certificate of stay (PDF)" } }],
      /* desc avec sections : une phrase d'intro, des parties (titre + puces) et une conclusion */
      desc: {
        fr: {
          intro: "Un séjour en deux parties : 3 semaines de cours de japonais, puis 4 semaines de stage dans un hôtel pour pratiquer la langue.",
          sections: [
            { title: "3 semaines de cours – Tokyo et Yokohama",
              intro: "En plus des cours de japonais :",
              items: ["Visite d'Exotec, une entreprise française de robotique",
                      "Échange avec des lycéens japonais du Sugino Fashion College, à Meguro",
                      "2 jours d'activités dans une maison traditionnelle japonaise : cérémonie du thé, préparation de gyozas et initiation au koto"] },
            { title: "4 semaines de stage – hôtel Hannari, Izu-Kogen",
              items: ["Préparation des chambres : ménage, vaisselle, lits, boissons",
                      "Plonge",
                      "Aide au port des livraisons de repas (hôtel avec service en chambre)",
                      "Entretien extérieur : souffleuse et désherbage"] }
          ],
          outro: "J'ai effectué ces tâches en cherchant à communiquer avec les employés pour mettre mon japonais en pratique."
        },
        en: {
          intro: "A stay in two parts: 3 weeks of Japanese classes, followed by a 4-week internship in a hotel to practise the language.",
          sections: [
            { title: "3 weeks of classes – Tokyo and Yokohama",
              intro: "Alongside the Japanese classes:",
              items: ["Visit to Exotec, a French robotics company",
                      "Exchange with Japanese high school students from Sugino Fashion College, in Meguro",
                      "2 days of activities in a traditional Japanese house: tea ceremony, making gyoza and an introduction to the koto"] },
            { title: "4-week internship – Hannari hotel, Izu-Kogen",
              items: ["Preparing rooms: cleaning, tableware, beds, drinks",
                      "Washing dishes",
                      "Helping carry meal deliveries (the hotel offered in-room dining)",
                      "Outdoor upkeep: leaf blowing and weeding"] }
          ],
          outro: "I carried out these tasks while making a point of talking with the staff to put my Japanese into practice."
        }
      },
      tags: { fr: ["Japonais", "Stage", "Hôtellerie", "Immersion culturelle", "Communication interculturelle"],
              en: ["Japanese", "Internship", "Hospitality", "Cultural immersion", "Intercultural communication"] }
    },
    {
      id: "uqac", state: "plan", lat: 48.43, lon: -71.06,
      place: { fr: "Québec", en: "Quebec" },
      art: "game", img: "", more: "https://www.uqac.ca/programme/1537-maitrise-en-informatique-jeux-video/",
      eyebrow: { fr: "Projet de double diplôme", en: "Planned double degree" },
      title:   { fr: "Maîtrise en informatique (jeux vidéo) à l'UQAC", en: "Master's in Computer Science (video games) at UQAC" },
      role:    { fr: "Chicoutimi, Québec · 2027-2028 · 2 semestres envisagés", en: "Chicoutimi, Quebec · 2027–2028 · 2 semesters planned" },
      desc:    { fr: "Mon objectif est d'effectuer un double diplôme à l'Université du Québec à Chicoutimi (UQAC), au sein de la maîtrise en informatique, concentration jeux vidéo. J'y passerais 2 semestres pour suivre des cours sur le jeu vidéo tout en poursuivant ma formation actuelle en génie logiciel.",
                 en: "My goal is to complete a double degree at the Université du Québec à Chicoutimi (UQAC), in the Master's in Computer Science with a video game concentration. I would spend 2 semesters there taking video game courses while continuing my current training in software engineering." },
      tags:    { fr: ["Double diplôme", "Jeux vidéo", "Génie logiciel", "Québec"], en: ["Double degree", "Video games", "Software engineering", "Quebec"] }
    }
  ],

  civil: [
    {
      art: "stage", img: "img/proces-king-kong.jpg", fit: "contain", more: "https://www.ecam.fr/news/le-proces-de-king-kong-vss/",
      eyebrow: { fr: "Théâtre interactif", en: "Interactive theatre" },
      title:   { fr: "Le Procès de King-Kong", en: "The Trial of King Kong" },
      role:    { fr: "2025", en: "2025" },
      desc:    { fr: "J'ai eu l'opportunité d'assister à une pièce de théâtre interactif sur les violences sexistes et sexuelles, un projet qui encourage l'ouverture d'esprit et la réflexion. Cette expérience m'a permis d'explorer des sujets importants car elle engageait le public de manière dynamique et participative.",
                 en: "I had the opportunity to attend an interactive theatre play about sexist and sexual violence, a project that encourages open-mindedness and reflection. This experience let me explore important topics, as it engaged the audience in a dynamic, participatory way." },
      tags:    { fr: ["Sensibilisation", "Théâtre interactif"], en: ["Awareness", "Interactive theatre"] }
    },
    {
      art: "globe", img: "img/fresque-du-climat.jpg", fit: "contain", more: "https://fresqueduclimat.org",
      eyebrow: { fr: "Atelier", en: "Workshop" },
      title:   { fr: "La Fresque du climat", en: "The Climate Fresk" },
      role:    { fr: "2025", en: "2025" },
      desc:    { fr: "J'ai participé à la Fresque du climat et j'ai découvert des aspects fascinants sur l'impact de nos actions sur l'environnement. Cette expérience m'a ouvert les yeux sur l'importance de prendre conscience de notre empreinte écologique.",
                 en: "I took part in the Climate Fresk and discovered fascinating aspects of how our actions affect the environment. This experience opened my eyes to the importance of being aware of our ecological footprint." },
      tags:    { fr: ["Climat", "Environnement"], en: ["Climate", "Environment"] }
    }
  ],

  interets: [
    { art: "racket", img: "img/badminton.png", fit: "paper",
      title: { fr: "Sports", en: "Sports" },
      desc:  { fr: "J'aime faire du sport et plus particulièrement du badminton. J'en fais au moins une fois par semaine. De temps en temps, je fais aussi un peu de course à pied. Le sport est une excellente façon de se mettre en forme et de se divertir seul ou avec des amis.",
               en: "I enjoy sport, and badminton in particular. I play at least once a week, and from time to time I also go for a run. Sport is a great way to keep fit and have fun, alone or with friends." } },
    { art: "game", img: "img/jeux-video.png", fit: "paper",
      title: { fr: "Jeux vidéo", en: "Video games" },
      desc:  { fr: "Les jeux vidéo sont bien plus qu'un simple divertissement pour moi. Ils sont la source de ma curiosité pour le monde de l'informatique, me poussant à apprendre à coder mes propres jeux.",
               en: "Video games are much more than simple entertainment for me. They are the source of my curiosity about computing, pushing me to learn to code my own games." } },
    { art: "spark", img: "img/manga-anime.png", fit: "contain",
      title: { fr: "Manga / Anime", en: "Manga / Anime" },
      desc:  { fr: "Parmi les mangas et les animes, on retrouve des histoires variées et captivantes. Chaque œuvre explore des thèmes importants comme l'amitié, le courage ou la persévérance. J'apprécie cette richesse de construction qui me fascine et me rappelle au quotidien des valeurs essentielles.",
               en: "Manga and anime offer varied, captivating stories. Each work explores important themes such as friendship, courage or perseverance. I appreciate this richness of storytelling, which fascinates me and reminds me of essential values in everyday life." } }
  ]
};
