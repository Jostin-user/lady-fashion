"use client";
import { useTr } from "@/components/langue";
import { useState } from "react";
import Photo from "@/components/Photo";
import { photos } from "@/components/content";
const onglets = [
  { nom: "À l'atelier", vues: [["atelier", "L'atelier de couture"], ["machines", "Les machines"], ["pratique", "Les travaux pratiques"]] },
  { nom: "Nos créations", vues: [["tradition", "Tenues traditionnelles"], ["ceremonie", "Robes de cérémonie"], ["moderne", "Créations modernes"], ["defile", "Défilés et événements"]] },
] as const;
export default function Galerie() {
  const tr = useTr();
  const [actif, setActif] = useState(0);
  const { vues } = onglets[actif];
  return (
    <section className="bg-marine py-20 text-ivoire">
      <style>{`@keyframes fondu{from{opacity:0}}`}</style>
      <div className="wrap">
        <h2>{tr("De l'atelier à la création")}</h2>
        <p className="mt-4 text-lg">{tr("Le métier s'apprend en faisant. Voyez comment un tissu devient une tenue.")}</p>
        <div className="mt-8 flex gap-3">
          {onglets.map((o, i) => (
            <button key={o.nom} aria-pressed={i === actif} onClick={() => setActif(i)} className={`rounded-md border px-4 py-2 font-semibold ${i === actif ? "border-fuchsia bg-fuchsia text-white" : "border-ivoire/50"}`}>{tr(o.nom)}</button>
          ))}
        </div>
        <div key={actif} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 motion-safe:animate-[fondu_.6s_ease] md:grid md:h-[36rem] md:grid-cols-[2fr_1fr_1fr] md:grid-rows-2 md:overflow-visible">
          {vues.map(([cle, legende], i) => (
            <figure key={cle} className={`group flex w-4/5 shrink-0 snap-start flex-col md:w-auto md:min-h-0 ${i === 0 ? "md:row-span-2" : vues.length === 3 ? "md:col-span-2" : i === 3 ? "md:col-span-2" : ""}`}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-md md:aspect-auto md:flex-1">
                <Photo src={photos[cle]} alt={legende} className="!absolute inset-0 !bg-white/10 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <figcaption className="mt-2 text-sm">{tr(legende)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
