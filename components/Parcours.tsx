"use client";
import { useTr } from "@/components/langue";
import { useEffect, useRef, useState } from "react";
const etapes = [
  ["S'inscrire", "Sur WhatsApp ou avec le formulaire de préinscription."],
  ["Apprendre à l'atelier", "La pratique d'abord, avec des formateurs qualifiés et expérimentés."],
  ["Obtenir son diplôme", "Préparer et passer le CQP ou l'AQP."],
  ["Se lancer", "Travailler dans un atelier ou créer le sien."],
];
export default function Parcours() {
  const tr = useTr();
  const ref = useRef<HTMLDivElement>(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVu(true); o.disconnect(); } }, { threshold: 0.25 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  const fil = "absolute border-dashed border-dore motion-safe:transition-transform motion-safe:duration-[1800ms]";
  return (
    <section className="wrap py-20">
      <h2>{tr("Votre parcours, point par point")}</h2>
      <div ref={ref} className="relative mt-12">
        <div aria-hidden className={`${fil} bottom-6 left-6 top-6 origin-top border-l-2 md:hidden ${vu ? "" : "motion-safe:scale-y-0"}`} />
        <div aria-hidden className={`${fil} inset-x-6 top-6 hidden origin-left border-t-2 md:block ${vu ? "" : "motion-safe:scale-x-0"}`} />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-8">
          {etapes.map(([t, d], i) => (
            <li key={t} className="flex gap-5 md:block">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-fuchsia font-titre text-xl font-bold text-white">{i + 1}</span>
              <div><h3 className="text-2xl md:mt-5">{tr(t)}</h3><p className="mt-2">{tr(d)}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
