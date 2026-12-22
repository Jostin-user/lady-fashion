import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import { contact, details, exemples, formations, photos } from "@/components/content";
export const metadata: Metadata = { title: "Formations | Lady Fashion", description: "Couture, stylisme, modélisme, confection et décoration à Bafoussam." };
const debouches = { couture: "Couturier ou couturière, atelier à son compte.", stylisme: "Styliste, modéliste.", confection: "Atelier de confection, tenues sur commande.", decoration: "Décoration d'événements, ameublement." };
const whatsapp = (message: string) => contact.whatsapp.split("?")[0] + "?text=" + encodeURIComponent(message);
export default function Formations() {
  return (
    <main>
      <section className="bg-marine text-ivoire">
        <div className="wrap py-20 md:py-28">
          <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">Choisissez le geste que vous voulez maîtriser.</h1>
          <p className="mt-6 max-w-xl text-lg">Des filières tournées vers la pratique, dans un centre agréé MINEFOP, avec des formations préparant au CQP et à l&apos;AQP.</p>
          <nav aria-label="Filières" className="mt-10 flex flex-wrap gap-3">
            {formations.map((f) => <a key={f.id} href={`#${f.id}`} className="rounded-md border border-ivoire/50 px-4 py-2 hover:bg-ivoire hover:text-marine">{f.nom}</a>)}
          </nav>
        </div>
      </section>
      {formations.map((f, i) => (
        <section key={f.id} id={f.id} className="wrap grid items-center gap-10 py-16 md:grid-cols-2">
          <Photo src={photos[f.id]} alt={f.nom} className={`aspect-[4/5] rounded-md ${i % 2 ? "md:order-2" : ""}`} />
          <div>
            <h2>{f.nom}</h2>
            <p className="mt-4 inline-block rounded-md bg-fuchsia px-4 py-2 font-bold text-white">{exemples[f.id]}</p>
            <p className="mt-5 text-lg">{f.texte}</p>
            {f.id !== "decoration" && <>
              <h3 className="mt-8 text-xl">Au programme</h3>
              <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">{details[f.id].competences.map((c) => <li key={c} className="border-b border-dore/50 py-3">{c}</li>)}</ul>
            </>}
            <h3 className="mt-8 text-xl">Débouchés possibles</h3>
            <p className="mt-2">{debouches[f.id]}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/admissions#preinscription" className="btn btn-rose rounded-md">Me préinscrire</Link>
              <a href={whatsapp(`Bonjour, je souhaite des informations sur la formation ${f.nom}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ligne rounded-md">Demander des informations</a>
            </div>
          </div>
        </section>
      ))}
      <section className="wrap py-16">
        <h2>Comparer les filières</h2>
        <table className="mt-8 w-full text-left">
          <thead><tr className="border-b-2 border-marine"><th className="py-3 pr-3">Filière</th><th className="py-3">Durée et diplôme</th></tr></thead>
          <tbody>{formations.map((f) => <tr key={f.id} className="border-b border-marine/20"><th scope="row" className="py-3 pr-3 font-normal"><a href={`#${f.id}`} className="underline underline-offset-4">{f.nom}</a></th><td className="py-3">{exemples[f.id]}</td></tr>)}</tbody>
        </table>
        <p className="mt-4 text-sm">Durées, diplômes, débouchés et programme de décoration indicatifs, à confirmer par le centre.</p>
      </section>
      <section className="bg-marine text-ivoire">
        <div className="wrap py-20 text-center">
          <h2>Vous hésitez entre deux filières ?</h2>
          <p className="mx-auto mt-4 max-w-lg">Parlez-nous de votre projet, nous vous aiderons à choisir.</p>
          <a href={whatsapp("Bonjour, j'hésite entre deux formations et je souhaite un conseil.")} target="_blank" rel="noopener noreferrer" className="btn btn-rose mt-8 rounded-md hover:!bg-white hover:!text-marine">Écrire sur WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
