import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <div className="border-t-2 border-b-2 border-studio-brass bg-studio-anthracite p-10 md:p-16">
        <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-brass">
          Studio Ferber Paris XX
        </p>
        <h1 className="font-serif text-[42px] leading-[1.1] md:text-[56px] md:leading-[60px] text-studio-paper">
          Domicilié au cœur du Studio Ferber, à Paris.
        </h1>
        <p className="mt-6 text-[16px] leading-[26px] text-studio-paper/80">
          Timewalk Studio s’inscrit dans la lignée créative d’un lieu
          emblématique de la culture française. C’est au{" "}
          <strong className="font-semibold text-studio-paper">
            Studio Ferber
          </strong>{" "}
          que nous concevons nos projets, recevons nos partenaires et présentons
          en avant-première nos prototypes d’avatars et d’expériences immersives.
        </p>

        <div className="mt-10 grid gap-6 border-t border-studio-paper/10 pt-8 md:grid-cols-2">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-studio-slate">
              Adresse
            </p>
            <p className="mt-2 text-[16px] text-studio-paper">
              6 rue Pierre Mouillard, 75020 Paris
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-studio-slate">
              Contact direct
            </p>
            <p className="mt-2 text-[16px] text-studio-paper">
              <a
                href="mailto:contact@timewalk.studio"
                className="underline decoration-studio-brass/60 underline-offset-4 hover:text-studio-brass"
              >
                contact@timewalk.studio
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10">
          <a
            href="mailto:contact@timewalk.studio?subject=Rendez-vous%20au%20Studio%20Ferber"
            className="inline-block bg-studio-brass px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-studio-black transition hover:bg-studio-paper"
          >
            Prendre rendez-vous au Studio Ferber
          </a>
        </div>
      </div>
    </section>
  );
}
