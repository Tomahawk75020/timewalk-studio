import Formulaire from "./Formulaire";
import type { NomFormulaire } from "../lib/formulaires";
import { ADRESSE, LINKEDIN } from "../lib/site";

/* Tant que l'envoi n'est pas réglé dans Vercel (voir README), on donne LinkedIn et l'adresse postale. */
export const ENVOI_REGLE = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_DESTINATAIRE);

export default function Ecrire({ nom }: { nom: NomFormulaire }) {
  if (ENVOI_REGLE) return <Formulaire nom={nom} />;
  return (
    <p className="merci">
      Écrivez-nous sur{" "}
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>{" "}
      ou par courrier : Timewalk Studio, {ADRESSE}.
    </p>
  );
}
