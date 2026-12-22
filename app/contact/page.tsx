import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactDemo from "@/components/ContactDemo";
import { contact } from "@/components/content";
export const metadata: Metadata = { title: "Contact | Lady Fashion", description: "Adresse, téléphone et WhatsApp du centre Lady Fashion à Bafoussam." };
export default function Contact() {
  const infos = [
    { Icone: MapPin, titre: "Adresse", texte: contact.adresse, lien: "" },
    { Icone: Phone, titre: "Téléphone", texte: contact.tel, lien: `tel:${contact.tel.replace(/ /g, "")}` },
    { Icone: Phone, titre: "Orange (à confirmer)", texte: contact.tel2, lien: `tel:${contact.tel2.replace(/ /g, "")}` },
    { Icone: Mail, titre: "E-mail", texte: contact.email, lien: `mailto:${contact.email}` },
  ];
  return (
    <main>
      <section className="bg-marine text-ivoire"><div className="wrap py-20">
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">Parlons de votre projet.</h1>
        <p className="mt-6 max-w-xl text-lg">Une question sur une formation ou une inscription ? Le plus simple est de nous écrire sur WhatsApp.</p>
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-rose mt-8">Écrire sur WhatsApp</a>
      </div></section>
      <section className="wrap grid gap-12 py-16 md:grid-cols-2">
        <div>
          <h2>Nos coordonnées</h2>
          <ul className="mt-8">{infos.map(({ Icone, titre, texte, lien }) => (
            <li key={titre} className="flex gap-4 border-b border-dore/50 py-5"><Icone aria-hidden className="shrink-0 text-fuchsia" />
              <div><h3 className="text-xl">{titre}</h3>{lien ? <a href={lien} className="break-all underline underline-offset-4">{texte}</a> : <p>{texte}</p>}</div></li>))}
          </ul>
          <p className="mt-6"><a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="underline">Suivre le centre sur Facebook</a></p>
        </div>
        <div><h2>Écrivez-nous</h2><p className="my-4 text-sm">Formulaire de démonstration.</p><ContactDemo /></div>
      </section>
      <section className="wrap pb-20"><div className="grid min-h-72 place-items-center border border-dore/50 p-6 text-center">Carte de localisation à intégrer après vérification de l'adresse exacte.</div></section>
    </main>
  );
}
