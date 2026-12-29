import { motif } from "../lib/motifs";

/** Dessin d'un article ou d'un projet. Décoratif : le titre est toujours écrit à côté. */
export default function Visuel({ slug, secteur, className = "" }: { slug: string; secteur?: string; className?: string }) {
  return (
    <span className={`visuel ${className}`} aria-hidden="true">
      <svg viewBox="0 0 800 500" fill="none" dangerouslySetInnerHTML={{ __html: motif(slug, secteur) }} />
    </span>
  );
}
