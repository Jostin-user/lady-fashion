"use client";
import { useTr } from "@/components/langue";
import Link from "next/link";
import Centre from "@/components/Centre";
import Filieres from "@/components/Filieres";
import Galerie from "@/components/Galerie";
import Parcours from "@/components/Parcours";
import Hero from "@/components/Hero";
import { contact } from "@/components/content";
export default function Accueil() {
  const tr = useTr();
  return (
    <main>
      <Hero />
      <Centre />
      <Filieres />
      <Galerie />
      <Parcours />
      <section className="bg-[#FDEBF4] py-24 text-center text-marine">
        <div className="wrap">
          <h2>{tr("Votre avenir dans la mode commence ici.")}</h2>
          <p className="mt-5 text-lg">{tr("Écrivez-nous pour connaître la prochaine rentrée.")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/admissions#preinscription" className="btn btn-rose rounded-md">{tr("Me préinscrire")}</Link>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn rounded-md border-2 border-marine hover:bg-marine hover:text-white">{tr("Écrire sur WhatsApp")}</a>
          </div>
          <address className="mt-10 not-italic">{tr(contact.adresse)}<br /><a href={`tel:${contact.tel.replace(/ /g, "")}`} className="inline-block py-2 text-xl font-bold underline underline-offset-4">{contact.tel}</a></address>
        </div>
      </section>
    </main>
  );
}
