"use client";
import { useTr } from "@/components/langue";
import Link from "next/link";
import Photo from "@/components/Photo";
import { contact, details, exemples, formations, photos } from "@/components/content";
const conseil = contact.whatsapp.split("?")[0] + "?text=" + encodeURIComponent("Bonjour, je souhaite un conseil pour choisir ma formation.");
const revele = "motion-safe:transition-opacity motion-safe:duration-500 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100";
export default function Filieres() {
  const tr = useTr();
  return (
    <section className="wrap py-20">
      <h2>{tr("Quelle formation vous ressemble ?")}</h2>
      <p className="mt-4 text-lg">{tr("Quatre filières, apprises par la pratique à l'atelier.")}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:flex lg:h-[34rem]">
        {formations.map((f) => (
          <Link key={f.id} href={`/formations#${f.id}`} className="group relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-md text-white motion-safe:transition-[flex-grow] motion-safe:duration-500 lg:min-h-0 lg:basis-0 lg:grow lg:hover:grow-[1.8] lg:focus-visible:grow-[1.8]">
            <Photo src={photos[f.id]} alt={photos[f.id] ? "" : f.nom} className="!absolute inset-0 !bg-marine motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
            <div className="relative bg-gradient-to-t from-marine via-marine/85 to-transparent p-5 pt-20">
              <h3 className="text-2xl">{tr(f.nom)}</h3>
              <p className="mt-2 text-sm font-semibold">{tr(exemples[f.id])}</p>
              <div className={revele}>
                <p className="mt-3">{tr(f.texte)}</p>
                {f.id !== "decoration" && <ul className="mt-3 text-sm">{details[f.id].competences.slice(0, 3).map((c) => <li key={c} className="border-t border-dore/50 py-1">{tr(c)}</li>)}</ul>}
              </div>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-3 text-sm">{tr("Durées et diplômes indicatifs, à confirmer par le centre.")}</p>
      <p className="mt-8">{tr("Vous hésitez ?")} <a href={conseil} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-fuchsia decoration-2 underline-offset-4">{tr("Demandez conseil sur WhatsApp")}</a></p>
    </section>
  );
}
