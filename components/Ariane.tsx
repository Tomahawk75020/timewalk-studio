import { donnees, fil } from "../lib/seo";

/** Fil d'Ariane lu par les moteurs de recherche (rien ne s'affiche). */
export default function Ariane({ pas }: { pas: [string, string][] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={donnees(fil(...pas))} />;
}
