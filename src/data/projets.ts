export type Categorie =
  | 'Réseaux & systèmes'
  | 'Internet des objets'
  | 'Développement'
  | 'Pédagogie';

export interface Projet {
  titre: string;
  type: string;
  description: string;
  points: string[];
  technologies: string[];
  lien?: string;
}

export interface ProjetClasse extends Projet {
  categorie: Categorie;
}

/** Ordre d'affichage des catégories sur la page. */
export const categories: Categorie[] = [
  'Réseaux & systèmes',
  'Internet des objets',
  'Développement',
  'Pédagogie',
];

export const projetPhare: Projet = {
  titre: 'EduConnect (EdCo)',
  type: 'Projet phare · En ligne',
  description:
    "Plateforme éducative qui met en relation élèves, parents et répétiteurs qualifiés, avec un accès à des ressources d'apprentissage. J'en suis le créateur et le développeur.",
  points: [
    'Recherche de répétiteurs par ville, commune et niveau',
    'Demandes de cours et bibliothèque pédagogique',
    'Administration multi-rôles',
    'Référencement sur Google et Bing',
  ],
  technologies: [
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'PostgreSQL',
    'Prisma',
    'Resend',
    'Cloudflare R2',
    'Vercel',
  ],
  lien: 'https://educonnect-ci.org',
};

export const projets: ProjetClasse[] = [
  {
    categorie: 'Réseaux & systèmes',
    titre: 'Supervision avec Centreon',
    type: 'Projet pratique',
    description:
      "Installation et configuration de Centreon pour surveiller les équipements et services d'une infrastructure.",
    points: [
      'Installation sous AlmaLinux',
      "Suivi de l'état des ressources et des services",
    ],
    technologies: ['Centreon', 'AlmaLinux', 'Linux'],
  },
  {
    categorie: 'Réseaux & systèmes',
    titre: 'Proxy Squid sur réseau Kathara',
    type: 'Projet académique · en binôme',
    description:
      "Conception d'une topologie réseau virtualisée et mise en place d'un proxy cache HTTP.",
    points: [
      'Deux réseaux reliés par le serveur proxy',
      'Cache, filtrage par ACL et contrôle des accès',
    ],
    technologies: ['Kathara', 'Squid', 'Docker', 'Linux'],
    lien: 'https://github.com/michaelkoffi06-star/projet1-proxy-squid',
  },
  {
    categorie: 'Réseaux & systèmes',
    titre: 'Administration réseau virtualisée',
    type: 'Travaux pratiques',
    description:
      "Un environnement virtualisé pour s'exercer à l'administration d'un réseau.",
    points: [
      'Création et gestion de machines virtuelles',
      "Installation de systèmes d'exploitation",
    ],
    technologies: ['VirtualBox', 'VMware'],
  },
  {
    categorie: 'Internet des objets',
    titre: 'Système IoT avec ESP32',
    type: 'Projet pratique · en binôme',
    description:
      "Communication entre objets connectés avec un ESP32 simulé et le protocole MQTT.",
    points: [
      'Transmission des données par un broker MQTT',
      'Collecte et visualisation des données',
    ],
    technologies: [
      'ESP32',
      'Wokwi',
      'MQTT',
      'Mosquitto',
      'HiveMQ Cloud',
      'Node-RED',
      'Grafana',
    ],
  },
  {
    categorie: 'Développement',
    titre: "Let's Talk! UFR",
    type: 'Projet académique',
    description:
      'Plateforme qui met en relation étudiants, alumni et administration universitaire, avec une application mobile.',
    points: [
      "Annonces, offres d'emploi, forum et mentorat",
      'Messagerie privée entre étudiants et alumni',
    ],
    technologies: ['React Native', 'Expo', 'Laravel', 'PHP', 'MySQL'],
  },
  {
    categorie: 'Développement',
    titre: 'FormationPro Langues',
    type: 'Développement web',
    description:
      "Application web d'inscription à des formations linguistiques, adaptée à la Côte d'Ivoire.",
    points: [
      'Catalogue filtrable et inscription aux sessions',
      'Espace de gestion pour les responsables',
    ],
    technologies: ['Python', 'Flask', 'SQLite'],
    lien: 'https://github.com/michaelkoffi06-star/inscription_formation',
  },
  {
    categorie: 'Développement',
    titre: 'FormaPro',
    type: 'Développement web',
    description:
      'Application web de gestion des formations professionnelles en entreprise.',
    points: [
      'Catalogue, demandes de formation et suivi des inscriptions',
      'Espace responsable pour valider, planifier et évaluer',
    ],
    technologies: ['Java', 'Spring Boot', 'MariaDB'],
    lien: 'https://github.com/michaelkoffi06-star/formation-app',
  },
  {
    categorie: 'Développement',
    titre: 'PhoneCare Pro',
    type: 'Projet personnel',
    description:
      "Site professionnel pour une activité de services et d'assistance mobile.",
    points: ["Intégration de l'identité visuelle", 'Affichage responsive'],
    technologies: ['HTML', 'CSS'],
  },
  {
    categorie: 'Pédagogie',
    titre: "Anglais technique pour l'informatique",
    type: 'Édition pédagogique · A1 → B2',
    description:
      "Deux manuels bilingues anglais-français pour aider les étudiants francophones en informatique à maîtriser le vocabulaire et la communication de leur domaine.",
    points: ['Réseaux, cybersécurité & télécoms', 'Génie logiciel'],
    technologies: [],
  },
  {
    categorie: 'Pédagogie',
    titre: "Programme d'anglais White Heart",
    type: 'Formation · White Heart',
    description:
      'Un programme qui aide les étudiants à développer un anglais utile dans leur discipline, entre anglais général, vocabulaire technique et communication pratique.',
    points: [
      'Leçons interactives et English Club',
      'Contenus adaptés à chaque niveau',
    ],
    technologies: [],
  },
];
