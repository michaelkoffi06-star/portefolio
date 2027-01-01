import type { APIRoute } from 'astro';
import { CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';
import { estUnRobot, validerContact } from '../../lib/contact';

// Cette route s'exécute sur le serveur à chaque envoi, au lieu d'être
// générée une seule fois à la construction du site.
export const prerender = false;

const EXPEDITEUR = 'Portfolio <portfolio@educonnect-ci.org>';
const MESSAGE_SUCCES = 'Merci ! Votre message a bien été envoyé.';
const MESSAGE_ECHEC =
  "L'envoi a échoué. Réessayez plus tard ou écrivez-moi directement par email.";

function repondre(message: string, status: number): Response {
  return Response.json({ message }, { status });
}

export const POST: APIRoute = async ({ request }) => {
  let formulaire: FormData;
  try {
    formulaire = await request.formData();
  } catch {
    return repondre('Formulaire illisible.', 400);
  }

  // On répond comme si tout allait bien, pour ne pas renseigner le robot
  if (estUnRobot(formulaire)) return repondre(MESSAGE_SUCCES, 200);

  const validation = validerContact(formulaire);
  if (!validation.valide) return repondre(validation.erreur, 400);

  const { nom, email, message } = validation.donnees;

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: EXPEDITEUR,
      to: CONTACT_TO_EMAIL,
      // « Répondre » écrira directement au visiteur
      replyTo: email,
      subject: `Portfolio : message de ${nom}`,
      text: `Nom : ${nom}\nEmail : ${email}\n\n${message}`,
    });
    if (error) throw new Error(error.message);
  } catch (erreur) {
    // Le détail va dans les journaux du serveur, pas chez le visiteur
    console.error('Envoi du message de contact impossible :', erreur);
    return repondre(MESSAGE_ECHEC, 502);
  }

  return repondre(MESSAGE_SUCCES, 200);
};
