"use client";
import { useTr } from "@/components/langue";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { contact, photos } from "@/components/content";
const vues = [
  { src: photos.hero, alt: "Apprenante en couture à l'atelier", texte: "Maîtrisez la coupe et la couture." },
  { src: photos.stylisme, alt: "Travail de stylisme et de modélisme", texte: "Donnez forme à vos idées." },
  { src: photos.confection, alt: "Confection d'une tenue", texte: "Confectionnez des tenues de cérémonie." },
];
export default function Hero() {
  const tr = useTr();
  const [n, setN] = useState(0);
  const [max, setMax] = useState(1);
  const [pause, setPause] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPause(true);
  }, []);
  useEffect(() => {
    if (pause) return;
    const t = setTimeout(() => { const s = (n + 1) % vues.length; setN(s); setMax((m) => Math.max(m, s + 1)); }, 6000);
    return () => clearTimeout(t);
  }, [n, pause]);
  return (
    <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-marine text-white md:items-center">
      {vues.map((v, i) => (
        <div key={v.texte} aria-hidden={i !== n} className={`absolute inset-0 -z-20 transition-opacity duration-[1500ms] ${i === n ? "opacity-100" : "opacity-0"}`}>
          {v.src ? (i <= max && <Image src={v.src} alt={v.alt} fill priority={i === 0} sizes="100vw" className="object-cover object-[70%_center]" />)
            : <p className="absolute right-4 top-4 rounded-full border border-dore/50 px-3 py-1 text-xs">Photo à venir : {v.alt}</p>}
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-marine via-marine/70 to-marine/10 md:bg-gradient-to-r md:from-marine md:via-marine/70 md:to-transparent" />
      <div className="wrap w-full py-14">
        <p className="mb-4 text-sm font-semibold">{tr("Bilingual vocational training centre")}</p>
        <h1 className="max-w-3xl text-[clamp(2.75rem,7vw,5.5rem)]">{tr("Apprenez aujourd'hui le métier de demain.")}</h1>
        <p className="mt-5 min-h-[2lh] text-xl font-semibold md:min-h-[1lh] md:text-2xl">{tr(vues[n].texte)}</p>
        <p className="mt-2 max-w-md">{tr("Couture, stylisme et décoration à Tyo, Bafoussam. Une formation pratique, à l'atelier.")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/admissions#preinscription" className="btn btn-rose rounded-md hover:!bg-white hover:!text-marine">{tr("Me préinscrire")}</Link>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ligne rounded-md">{tr("Écrire sur WhatsApp")}</a>
        </div>
        <p className="mt-8 text-sm">{tr("Agréé MINEFOP · CQP et AQP · Centre bilingue")}</p>
        <button onClick={() => setPause(!pause)} className="mt-4 flex items-center gap-2 py-2 text-sm">
          {pause ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}{tr(pause ? "Reprendre le défilement" : "Mettre en pause")}
        </button>
      </div>
    </section>
  );
}
