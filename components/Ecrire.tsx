import Formulaire from "./Formulaire";
import type { NomFormulaire, Valeurs } from "../lib/formulaires";
import { LINKEDIN } from "../lib/site";

/* L'envoi demande un réglage dans Vercel (voir README). */
const ENVOI_REGLE = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_DESTINATAIRE);

export default function Ecrire({ nom, defaut }: { nom: NomFormulaire; defaut?: Valeurs }) {
  if (nom === "ouverture" && !ENVOI_REGLE)
    return (
      <p className="merci">
        La liste ouvrira bientôt. D’ici là, les nouvelles de la collection
        paraissent sur{" "}
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
          notre page LinkedIn
        </a>
        .
      </p>
    );
  return <Formulaire nom={nom} envoi={ENVOI_REGLE} defaut={defaut} />;
}
