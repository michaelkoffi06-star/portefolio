export interface MessageContact {
  nom: string;
  email: string;
  message: string;
}

export type Validation =
  | { valide: true; donnees: MessageContact }
  | { valide: false; erreur: string };

// Vérification simple : quelque chose @ quelque chose . quelque chose
const FORMAT_EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

/** Lit un champ texte et retire les espaces autour. */
function lireChamp(formulaire: FormData, champ: string): string {
  const valeur = formulaire.get(champ);
  return typeof valeur === 'string' ? valeur.trim() : '';
}

/** Le champ piège est rempli : c'est très probablement un robot. */
export function estUnRobot(formulaire: FormData): boolean {
  return lireChamp(formulaire, 'site_web') !== '';
}

export function validerContact(formulaire: FormData): Validation {
  // Le nom sert dans l'objet de l'email : il doit tenir sur une seule ligne
  const nom = lireChamp(formulaire, 'nom').replace(/\s+/g, ' ');
  const email = lireChamp(formulaire, 'email');
  const message = lireChamp(formulaire, 'message');

  if (nom === '' || nom.length > 100) {
    return { valide: false, erreur: 'Indiquez votre nom (100 caractères maximum).' };
  }
  if (email.length > 200 || !FORMAT_EMAIL.test(email)) {
    return { valide: false, erreur: 'Indiquez une adresse email valide.' };
  }
  if (message === '' || message.length > 5000) {
    return { valide: false, erreur: 'Écrivez un message (5 000 caractères maximum).' };
  }

  return { valide: true, donnees: { nom, email, message } };
}
