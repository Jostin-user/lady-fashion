"use client";
import { useTr } from "@/components/langue";
import { useEffect, useRef, useState } from "react";
import Photo from "@/components/Photo";
import { contact, photos } from "@/components/content";
const visite = contact.whatsapp.split("?")[0] + "?text=" + encodeURIComponent("Bonjour, je souhaite visiter le centre.");
const reperes = ["Agréé MINEFOP", "Diplômes CQP et AQP", "Centre bilingue"];
export default function Centre() {
  const tr = useTr();
  const ref = useRef<HTMLDivElement>(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVu(true); o.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <section id="centre" className="wrap grid gap-x-14 gap-y-10 py-20 md:grid-cols-2">
      <div className="md:col-start-2 md:self-end">
        <h2>{tr("Bienvenue dans l'univers Lady Fashion")}</h2>
        <p className="mt-4 font-semibold text-fuchsia">{tr("Centre de formation professionnelle bilingue Lady Fashion de Bafoussam (CFPBLF)")}</p>
        <p className="mt-5 text-lg">{tr("À Tyo, Bafoussam, nous formons celles et ceux qui veulent faire de la mode un métier. Ici, on apprend à l'atelier, geste après geste, jusqu'à l'autonomie.")}</p>
      </div>
      <div ref={ref} className="relative pb-12 md:col-start-1 md:row-span-2 md:row-start-1 md:self-center">
        <Photo src={photos.centre} alt="l'atelier du centre" className="mr-12 aspect-[4/5]" />
        <div className={`absolute bottom-0 right-0 w-2/5 border-4 border-ivoire bg-ivoire transition-transform duration-1000 motion-reduce:translate-x-0 motion-reduce:translate-y-0 ${vu ? "" : "translate-x-4 translate-y-8"}`}>
          <Photo src={photos.pratique} alt="un geste de couture" className="aspect-square" />
        </div>
      </div>
      <div className="md:col-start-2 md:self-start">
        <ul>{reperes.map((r) => <li key={r} className="couture py-4 font-titre text-xl font-bold">{tr(r)}</li>)}</ul>
        <a href={visite} target="_blank" rel="noopener noreferrer" className="btn btn-ligne mt-4 rounded-md">{tr("Venir visiter le centre")}</a>
      </div>
    </section>
  );
}
