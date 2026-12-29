/** Logo horizontal officiel (charte 1, décembre 2026). Fond sombre uniquement, 160 px de large au minimum. */
export function Logo({ className = "" }: { className?: string }) {
  return <img src="/marque/logo.svg" alt="Timewalk Studio" width={439} height={100} className={`logo ${className}`} />;
}
