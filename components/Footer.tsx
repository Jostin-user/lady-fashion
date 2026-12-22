"use client";
import Link from "next/link";
import { Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/components/content";
import { useTr } from "@/components/langue";
export function Bandeau() {
  const tr = useTr();
  return <p className="bg-marine py-1 text-center text-xs text-ivoire">{tr("Maquette de démonstration — Proposition de site web")}</p>;
}
export default function Footer() {
  const tr = useTr();
  return (
      <footer className="bg-marine text-ivoire">
        <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_0.6fr_1.2fr]">
          <div>
            <p className="font-titre text-4xl font-extrabold">Lady Fashion</p>
            <p className="mt-3 max-w-sm">{tr("Centre de formation professionnelle bilingue Lady Fashion de Bafoussam (CFPBLF).")}</p>
            <p className="mt-6 font-titre text-2xl text-dore">{tr("Enseigner, c'est croire en l'avenir.")}</p>
          </div>
          <nav aria-label="Pied de page" className="flex flex-col items-start">
            {[["Accueil", "/"], ["Le Centre", "/#centre"], ["Formations", "/formations"], ["Admissions", "/admissions"], ["Contact", "/contact"]].map(([n, h]) => <Link key={h} href={h} className="py-2 hover:underline">{tr(n)}</Link>)}
          </nav>
          <address className="flex flex-col items-start not-italic">
            <p className="flex gap-3 py-2"><MapPin size={20} aria-hidden className="shrink-0" />{tr(contact.adresse)}</p>
            {[
              { Icone: Phone, texte: `MTN : ${contact.tel}`, lien: `tel:${contact.tel.replace(/ /g, "")}` },
              { Icone: Phone, texte: `Orange (à confirmer) : ${contact.tel2}`, lien: `tel:${contact.tel2.replace(/ /g, "")}` },
              { Icone: Mail, texte: contact.email, lien: `mailto:${contact.email}` },
              { Icone: MessageCircle, texte: "WhatsApp", lien: contact.whatsapp },
              { Icone: Facebook, texte: "Facebook", lien: contact.facebook },
            ].map(({ Icone, texte, lien }) => <a key={lien} href={lien} {...(lien.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex gap-3 py-2 hover:underline"><Icone size={20} aria-hidden className="shrink-0" /><span className="break-all">{tr(texte)}</span></a>)}
          </address>
        </div>
        <p className="wrap flex flex-wrap justify-between gap-2 border-t border-ivoire/20 pt-5 pb-24 text-sm"><span>© 2026 CFPBLF</span><span>{tr("Agréé MINEFOP")}</span></p>
      </footer>
  );
}
