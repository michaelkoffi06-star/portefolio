export interface Lien {
  label: string;
  texte: string;
  /** null = pas encore de lien : la ligne ne sera pas affichée. */
  url: string | null;
}

export interface Repere {
  titre: string;
  detail: string;
}

export const profil = {
  nom: 'Michaël Koffi',
  lieu: "Abidjan, Côte d'Ivoire",
  accroche: 'Informatique · Coaching en anglais · EdTech · Entrepreneuriat',
  presentation:
    "Informaticien de formation, coach d'anglais et créateur d'EduConnect (EdCo), je crée des solutions numériques qui rapprochent la technologie et l'éducation.",
  /** Texte affiché par Google et dans les aperçus de partage. */
  seo: {
    titre: 'Michaël Koffi — Réseaux, développement web et EdTech',
    description:
      "Portfolio de Michaël Koffi, à Abidjan : réseaux et sécurité, développement web, coaching en anglais, et création de la plateforme éducative EduConnect.",
  },
  aPropos: [
    "Formé à l'Université Félix Houphouët-Boigny en réseaux, sécurité et télécommunications, j'aime utiliser la technologie pour résoudre des problèmes concrets.",
    "J'enseigne aussi l'anglais à des enfants, des adolescents et des élèves du secondaire, en ligne comme en présentiel. Et j'ai créé et développé EduConnect (EdCo), qui met en relation élèves, parents et répétiteurs qualifiés.",
    "Toujours en apprentissage, je crois au partage des connaissances et à l'innovation.",
  ],
};

export const reperes: Repere[] = [
  { titre: 'Licence', detail: 'Informatique · UFHB' },
  { titre: 'Spécialité', detail: 'Réseaux, Sécurité & Télécoms' },
  { titre: 'Anglais B2', detail: 'Coach · en ligne & présentiel' },
  { titre: 'Créateur & développeur', detail: 'EduConnect (EdCo)' },
];

export const liens: Lien[] = [
  {
    label: 'Email',
    texte: 'michael-50@outlook.fr',
    url: 'mailto:michael-50@outlook.fr',
  },
  // À compléter : remplace null par 'https://www.linkedin.com/in/...'
  { label: 'LinkedIn', texte: 'Michaël Koffi', url: null },
  {
    label: 'GitHub',
    texte: 'michaelkoffi06-star',
    url: 'https://github.com/michaelkoffi06-star',
  },
  {
    label: 'Site',
    texte: 'educonnect-ci.org',
    url: 'https://educonnect-ci.org',
  },
];
