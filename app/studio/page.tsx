import Link from "next/link";

const METIERS = [
  {
    numero: "01",
    titre: "Production d’avatars 2D/3D sur mesure",
    description:
      "Constituez une collection d’avatars interactifs propriétaires à partir de vos archives ou de vos corpus internes (communication, formation, muséographie, médiation culturelle). Nous combinons la fidélité visuelle du reenactment 2D et la fluidité du streaming web.",
  },
  {
    numero: "02",
    titre: "Production de contenus & films IA",
    description:
      "De l’intention créative à la livraison finale : scénarisation assistée, direction artistique, génération audio/vidéo (sous modèles Google) et montage. Des créations originales, sans plagiat ni copier-coller, prêtes pour le web, les événements et les réseaux.",
  },
  {
    numero: "03",
    titre: "Lab d’expériences immersives (VR, Hologrammes, Bornes)",
    description:
      "En partenariat avec le laboratoire VR des Arts et Métiers (ENSAM), nous déployons des installations interactives sur site : musées, collectivités, salons, festivals et établissements scolaires.",
  },
  {
    numero: "04",
    titre: "Pôle Valorisation & Distribution",
    description:
      "Une œuvre n’a d’impact que lorsqu’elle rencontre son public. Nous vous accompagnons dans la diffusion (web, festivals, circuits éducatifs) et dans la structuration de vos modèles d’exploitation (abonnements, licences B2B, paiement à l’usage).",
  },
];

export default function StudioPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-16 max-w-3xl border-b border-studio-brass/40 pb-12">
        <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-brass">
          Prestations &amp; Offres
        </p>
        <h1 className="font-serif text-[44px] leading-[1.08] md:text-[56px] md:leading-[60px] text-studio-paper">
          Un studio complet, de l’idée à la diffusion.
        </h1>
        <p className="mt-6 text-[16px] leading-[26px] text-studio-paper/80">
          Timewalk Studio réunit producteurs, créatifs, spécialistes 2D/3D,
          ingénieurs IA et juristes pour concevoir des créations originales,
          légales et sur mesure, pour les marques, les institutions culturelles,
          les médias et les établissements d’enseignement.
        </p>
      </div>

      <div className="mb-10">
        <p className="mb-8 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-slate">
          Nos 4 métiers
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {METIERS.map((metier) => (
            <article
              key={metier.numero}
              className="rounded-sm border border-studio-paper/10 bg-studio-anthracite p-8"
            >
              <span className="font-serif text-[28px] text-studio-brass">
                {metier.numero}
              </span>
              <h2 className="mt-3 font-serif text-[30px] leading-[36px] text-studio-paper">
                {metier.titre}
              </h2>
              <p className="mt-4 text-[16px] leading-[26px] text-studio-paper/75">
                {metier.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/contact"
          className="inline-block bg-studio-brass px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-studio-black transition hover:bg-studio-paper"
        >
          Discutons de votre projet
        </Link>
      </div>
    </section>
  );
}
