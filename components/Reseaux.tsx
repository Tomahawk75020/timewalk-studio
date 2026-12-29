import { FACEBOOK, INSTAGRAM, LINKEDIN } from "../lib/site";

const COMPTES = [
  ["LinkedIn", LINKEDIN, "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5c0-1.19-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z"],
  ["Facebook", FACEBOOK, "M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.25-1.5 1.54-1.5h1.65V3.6A22 22 0 0 0 14.3 3.5c-2.38 0-4 1.45-4 4.1v2.3H7.6V13h2.7v8h3.2Z"],
  ["Instagram", INSTAGRAM, "M8 2.5h8A5.5 5.5 0 0 1 21.5 8v8a5.5 5.5 0 0 1-5.5 5.5H8A5.5 5.5 0 0 1 2.5 16V8A5.5 5.5 0 0 1 8 2.5Zm0 2A3.5 3.5 0 0 0 4.5 8v8A3.5 3.5 0 0 0 8 19.5h8a3.5 3.5 0 0 0 3.5-3.5V8A3.5 3.5 0 0 0 16 4.5H8Zm4 2.75a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5Zm0 2a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Zm5-3.4a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"],
] as const;

/** Liens vers les comptes de la marque. Un compte sans adresse dans lib/site.ts n'est pas affiché. */
export default function Reseaux({ className = "" }: { className?: string }) {
  return (
    <ul className={`reseaux ${className}`}>
      {COMPTES.filter(([, href]) => href).map(([nom, href, trace]) => (
        <li key={nom}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={trace} /></svg>
            Suivre Timewalk sur {nom}
          </a>
        </li>
      ))}
    </ul>
  );
}
