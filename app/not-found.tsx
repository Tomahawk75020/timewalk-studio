import Link from "next/link";

export default function NotFound() {
  return (
    <section className="cadre bloc">
      <h1 className="t1">Cette page n’existe pas</h1>
      <p className="chapo mt-6 mb-8">L’adresse a peut-être changé avec la nouvelle version du site.</p>
      <Link href="/" className="bouton">
        Revenir à l’accueil
      </Link>
    </section>
  );
}
