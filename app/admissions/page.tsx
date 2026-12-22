import type { Metadata } from "next";
import FormulaireDemo from "@/components/FormulaireDemo";
import { contact } from "@/components/content";
export const metadata: Metadata = { title: "Admissions | Lady Fashion", description: "Conditions, documents et préinscription au centre Lady Fashion de Bafoussam." };
// Provisoire : à confirmer avec la direction
const conditions = ["Avoir au moins 15 ans", "Niveau CEP ou FSLC au minimum", "Aucune expérience en couture exigée", "Un entretien avec le centre"];
const documents = ["Copie de l'acte de naissance", "Copie de la carte d'identité", "Copie du dernier diplôme ou bulletin", "4 photos d'identité", "Certificat médical"];
const etapes = [["Se renseigner", "Contactez le centre ou remplissez la préinscription."], ["Visiter et échanger", "Découvrez l'atelier et précisez votre projet."], ["Déposer le dossier", "Apportez les documents demandés."], ["Commencer la formation", "Rejoignez l'atelier à la rentrée."]];
const faq = [["Faut-il déjà savoir coudre ?", "Non, la formation commence par les bases."], ["Quels diplômes sont préparés ?", "Le CQP en couture et en stylisme, l'AQP en confection et en décoration."], ["Peut-on payer en plusieurs fois ?", "Oui, la scolarité se règle en trois tranches."]];
export default function Admissions() {
  return (
    <main>
      <section className="bg-marine text-ivoire"><div className="wrap py-20"><h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">Rejoindre l'atelier.</h1><p className="mt-6 max-w-xl text-lg">Tout ce qu'il faut pour préparer votre inscription au centre.</p><a href="#preinscription" className="btn btn-rose mt-8">Me préinscrire</a></div></section>
      <section className="wrap py-16"><h2>Comment s'inscrire</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">{etapes.map(([t, d], i) => <li key={t} className="couture pt-4"><span className="font-titre text-4xl text-fuchsia">{i + 1}</span><h3 className="mt-2 text-xl">{t}</h3><p className="mt-2">{d}</p></li>)}</ol>
      </section>
      <section className="wrap grid gap-12 py-10 md:grid-cols-2">
        {([["Conditions d'admission", conditions], ["Documents à fournir", documents]] as const).map(([t, l]) => <div key={t}><h2 className="!text-3xl">{t}</h2><ul className="mt-5">{l.map((x) => <li key={x} className="border-b border-dore/50 py-3">{x}</li>)}</ul></div>)}
      </section>
      <section className="wrap py-10">
        <h2>Frais et rentrée</h2>
        <p className="mt-4 inline-block rounded-md bg-fuchsia px-4 py-2 font-bold text-white">Prochaine rentrée : janvier 2027</p>
        <table className="mt-6 w-full max-w-3xl text-left">
          <thead><tr className="border-b-2 border-marine"><th className="py-3 pr-3">Filière</th><th className="py-3">Scolarité par an</th></tr></thead>
          <tbody>{[["Couture et haute couture", "250 000 FCFA"], ["Stylisme et modélisme", "250 000 FCFA"], ["Confection de vêtements", "200 000 FCFA (9 mois)"], ["Décoration", "150 000 FCFA (6 mois)"]].map(([f, m]) => <tr key={f} className="border-b border-marine/20"><th scope="row" className="py-3 pr-3 font-normal">{f}</th><td className="py-3">{m}</td></tr>)}</tbody>
        </table>
        <p className="mt-4">Inscription : 25 000 FCFA. Scolarité payable en trois tranches.</p>
        <p className="mt-4 max-w-3xl rounded-md border border-dore p-4 text-sm"><strong>Exemples pour la maquette.</strong> Les montants, la date de rentrée, les conditions, les documents et les réponses ci-dessous ne sont pas ceux du centre : ils restent à confirmer par la direction.</p>
      </section>
      <section className="wrap py-16"><h2>Questions fréquentes</h2>
        <div className="mt-8 max-w-3xl">{faq.map(([q, r]) => <details key={q} className="border-b border-marine/20 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3">{r}</p></details>)}</div>
      </section>
      <section id="preinscription" className="couture"><div className="wrap grid gap-10 py-20 md:grid-cols-2">
        <div><h2>Préinscription</h2><p className="mt-4">Ce formulaire est une démonstration et n'envoie rien. Pour une vraie demande, écrivez au centre sur WhatsApp.</p><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ligne mt-6">Écrire sur WhatsApp</a></div>
        <FormulaireDemo />
      </div></section>
    </main>
  );
}
