"use client";
import { BoutonLangue, useTr } from "@/components/langue";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
const liens = [["Accueil", "/"], ["Le Centre", "/#centre"], ["Formations", "/formations"], ["Admissions", "/admissions"], ["Contact", "/contact"]];
export default function Header() {
  const tr = useTr();
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);
  const chemin = usePathname();
  useEffect(() => {
    const suivre = () => setDefile(window.scrollY > 8);
    suivre();
    window.addEventListener("scroll", suivre, { passive: true });
    return () => window.removeEventListener("scroll", suivre);
  }, []);
  const fermer = () => setOuvert(false);
  return (
    <header className={`sticky top-0 z-20 border-b border-marine/10 bg-ivoire transition-shadow ${defile ? "shadow-md" : ""}`}>
      <nav className="wrap flex h-18 items-center justify-between gap-3">
        <Link href="/" onClick={fermer} className="leading-none">
          <span className="block font-titre text-2xl font-extrabold">Lady <span className="text-fuchsia">Fashion</span></span>
          <span className="mt-1 block text-[0.7rem]">{tr("CFPBLF · Bafoussam")}</span>
        </Link>
        <div className={`${ouvert ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-4 bg-ivoire p-6 shadow-md lg:static lg:ml-auto lg:flex lg:flex-row lg:gap-8 lg:p-0 lg:shadow-none`}>
          {liens.map(([n, h]) => (
            <Link key={h} href={h} onClick={fermer} aria-current={chemin === h ? "page" : undefined}
              className={`self-start border-b-2 py-1 hover:text-fuchsia ${chemin === h ? "border-fuchsia" : "border-transparent"}`}>{tr(n)}</Link>
          ))}
          <Link href="/admissions#preinscription" onClick={fermer} className="btn btn-rose self-start rounded-md !px-3 !py-2 text-sm lg:!hidden">{tr("Préinscription")}</Link>
        </div>
        <div className="ml-auto flex items-center gap-1 lg:ml-4">
          <Link href="/admissions#preinscription" onClick={fermer} className="btn btn-rose !hidden rounded-md !px-3 !py-2 text-sm lg:!inline-block lg:!px-5">{tr("Préinscription")}</Link>
          <BoutonLangue />
          <button className="p-2 lg:hidden" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} aria-label="Menu">{ouvert ? <X /> : <Menu />}</button>
        </div>
      </nav>
    </header>
  );
}
