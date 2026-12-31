export interface Competence {
  titre: string;
  description: string;
  icone: 'code' | 'bouclier' | 'nuage' | 'livre';
  outils: string[];
  note?: string;
}

export const competences: Competence[] = [
  {
    titre: 'Développement web',
    description:
      'Interfaces modernes et responsives, bases du front-end au back-end.',
    icone: 'code',
    outils: [
      'HTML & CSS',
      'Tailwind CSS',
      'TypeScript',
      'Next.js',
      'Python',
      'Java & Maven',
      'MySQL',
      'PostgreSQL',
      'Git & GitHub',
      'Claude Code & MCP',
    ],
  },
  {
    titre: 'Réseaux & cybersécurité',
    description: 'Configurer, surveiller et sécuriser des réseaux informatiques.',
    icone: 'bouclier',
    outils: [
      'Configuration',
      'Dépannage',
      'Cybersécurité',
      'Wireshark',
      'Kathara',
      'Squid',
      'Centreon',
    ],
  },
  {
    titre: 'Systèmes & cloud',
    description: 'Administration de systèmes, virtualisation et services cloud.',
    icone: 'nuage',
    outils: [
      'Ubuntu',
      'AlmaLinux',
      'Windows',
      'VirtualBox',
      'VMware',
      'Docker',
      'AWS',
    ],
    note: 'AWS : S3, Lambda, API Gateway, DynamoDB',
  },
  {
    titre: 'Pédagogie',
    description:
      'Concevoir des cours vivants et suivre la progression de chaque apprenant.',
    icone: 'livre',
    outils: [
      'Anglais',
      'Maths en anglais',
      'Conception de cours',
      'Prononciation',
      'Expression orale',
      'Évaluation',
    ],
  },
];
