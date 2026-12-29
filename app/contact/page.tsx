import type { Metadata } from "next";
import Ecrire from "../../components/Ecrire";
import Reseaux from "../../components/Reseaux";
import { ADRESSE } from "../../lib/site";

export const metadata: Metadata = { title: "Nous écrire" };

export default function ContactPage() {
  return (
    <section className="clair bloc">
      <div className="cadre duo">
        <div>
          <h1 className="t1">Nous écrire</h1>
          <p className="corps mt-6">
            Un film, un avatar, une coproduction, un investissement ou une visite
            du studio : dites-nous l’essentiel, nous vous répondrons par e-mail.
          </p>
          <p className="corps mt-6">
            Timewalk Studio, au Studio Ferber
            <br />
            {ADRESSE}
          </p>
          <Reseaux className="mt-8" />
        </div>
        <Ecrire nom="contact" />
      </div>
    </section>
  );
}
