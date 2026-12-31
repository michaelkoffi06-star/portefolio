export interface Experience {
  periode: string;
  poste: string;
  organisation?: string;
  description: string;
  /** true = point plein sur la frise, false = point vide. */
  enCours: boolean;
}

export interface Formation {
  periode: string;
  titre: string;
  detail: string;
}

export interface Langue {
  nom: string;
  niveau: string;
  /** Remplissage de la barre, de 0 à 100. */
  pourcentage: number;
}

export const experiences: Experience[] = [
  {
    periode: 'EdTech & entrepreneuriat',
    poste: 'Créateur & développeur',
    organisation: 'EduConnect (EdCo)',
    description:
      'Conception et développement de la plateforme, création de ressources pédagogiques.',
    enCours: true,
  },
  {
    periode: 'Bénévolat · depuis octobre 2024',
    poste: "Coach d'anglais",
    organisation: 'White Heart',
    description:
      "Sessions de formation, leçons interactives (grammaire, prononciation, expression orale), animation de l'English Club.",
    enCours: true,
  },
  {
    periode: 'Octobre – décembre 2026 · temps partiel',
    poste: 'Enseignant vacataire de mathématiques en anglais',
    organisation: "Collège d'Intégration Ivoiro-Canadien",
    description:
      "Cours de mathématiques en anglais, selon le programme de l'Ontario (Canada).",
    enCours: false,
  },
  {
    periode: 'Juillet – septembre 2026 · en ligne',
    poste: "Coach d'anglais",
    organisation: "Binnie's English Training (BET)",
    description:
      'Cours en ligne pour des élèves de 3e, Seconde, Première et Terminale, adaptés à leur niveau.',
    enCours: false,
  },
  {
    periode: 'Indépendant',
    poste: "Professeur particulier d'anglais",
    description:
      'Cours individuels pour élèves du primaire et du secondaire, avec exercices pratiques, vidéos et supports interactifs.',
    enCours: false,
  },
];

export const formations: Formation[] = [
  {
    periode: 'Octobre 2023 – août 2026',
    titre: 'Licence en Informatique',
    detail:
      'Réseaux, Sécurité & Télécommunications · Université Félix Houphouët-Boigny',
  },
];

export const langues: Langue[] = [
  { nom: 'Français', niveau: 'Courant', pourcentage: 100 },
  // B2 est le 4e des 6 niveaux du CECRL (A1 à C2) : 4 / 6 ≈ 67 %
  { nom: 'Anglais', niveau: 'B2', pourcentage: 67 },
];

export const interets: string[] = [
  'EdTech',
  'Cybersécurité',
  'Télécoms',
  'Génie logiciel',
  "Enseignement de l'anglais",
  'Entrepreneuriat',
  'Prise de parole en public',
];
