"use client";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
const en: Record<string, string> = {
 "Photo à venir": "Photo coming soon",
 "le centre": "the centre",
 "l'atelier du centre": "the centre’s workshop",
 "un geste de couture": "a sewing gesture",
 "Centre de formation professionnelle bilingue Lady Fashion de Bafoussam (CFPBLF).": "Lady Fashion Bilingual Vocational Training Centre of Bafoussam (CFPBLF).",
 "Enseigner, c'est croire en l'avenir.": "To teach is to believe in the future.",
 "Agréé MINEFOP": "MINEFOP accredited",
 "CFPBLF · Bafoussam": "CFPBLF · Bafoussam",
 "Préinscription": "Pre-register",
 "Apprenez aujourd'hui le métier de demain.": "Learn tomorrow’s trade today.",
 "Couture, stylisme et décoration à Tyo, Bafoussam. Une formation pratique, à l'atelier.": "Sewing, fashion design and decoration in Tyo, Bafoussam. Hands-on training in the workshop.",
 "Me préinscrire": "Pre-register",
 "Écrire sur WhatsApp": "Message us on WhatsApp",
 "Agréé MINEFOP · CQP et AQP · Centre bilingue": "MINEFOP accredited · CQP and AQP · Bilingual centre",
 "Bienvenue dans l'univers Lady Fashion": "Welcome to the world of Lady Fashion",
 "Centre de formation professionnelle bilingue Lady Fashion de Bafoussam (CFPBLF)": "Lady Fashion Bilingual Vocational Training Centre of Bafoussam (CFPBLF)",
 "À Tyo, Bafoussam, nous formons celles et ceux qui veulent faire de la mode un métier. Ici, on apprend à l'atelier, geste après geste, jusqu'à l'autonomie.": "In Tyo, Bafoussam, we train those who want to make fashion their profession. Here you learn in the workshop, step by step, until you can work on your own.",
 "Venir visiter le centre": "Visit the centre",
 "Quelle formation vous ressemble ?": "Which course suits you?",
 "Quatre filières, apprises par la pratique à l'atelier.": "Four programmes, learnt by practice in the workshop.",
 "Durées et diplômes indicatifs, à confirmer par le centre.": "Durations and diplomas are examples, to be confirmed by the centre.",
 "Vous hésitez ?": "Not sure?",
 "Demandez conseil sur WhatsApp": "Ask for advice on WhatsApp",
 "De l'atelier à la création": "From workshop to creation",
 "Le métier s'apprend en faisant. Voyez comment un tissu devient une tenue.": "You learn the trade by doing. See how fabric becomes an outfit.",
 "Votre parcours, point par point": "Your path, stitch by stitch",
 "Votre avenir dans la mode commence ici.": "Your future in fashion starts here.",
 "Écrivez-nous pour connaître la prochaine rentrée.": "Message us to find out about the next intake.",
 "Accueil": "Home",
 "Le Centre": "The Centre",
 "Formations": "Courses",
 "Admissions": "Admissions",
 "Contact": "Contact",
 "Maquette de démonstration — Proposition de site web": "Demo mock-up — Website proposal",
 "Maîtrisez la coupe et la couture.": "Master cutting and sewing.",
 "Donnez forme à vos idées.": "Bring your ideas to life.",
 "Confectionnez des tenues de cérémonie.": "Make outfits for special occasions.",
 "Reprendre le défilement": "Resume slideshow",
 "Mettre en pause": "Pause",
 "Bilingual vocational training centre": "Bilingual vocational training centre",
 "Diplômes CQP et AQP": "CQP and AQP diplomas",
 "Centre bilingue": "Bilingual centre",
 "Couture et haute couture": "Sewing and haute couture",
 "Stylisme et modélisme": "Fashion design and pattern making",
 "Confection de vêtements": "Garment making",
 "Décoration": "Decoration",
 "Apprendre la coupe et la confection, jusqu'aux finitions.": "Learn cutting and sewing, right through to finishing.",
 "Passer du croquis au patron, puis au vêtement.": "Go from sketch to pattern, then to garment.",
 "Habiller femmes, hommes et enfants, jusqu'aux tenues de mariage.": "Dress women, men and children, including wedding outfits.",
 "Mettre les tissus et les couleurs au service d'un espace.": "Use fabrics and colours to transform a space.",
 "12 mois · CQP": "12 months · CQP",
 "9 mois · AQP": "9 months · AQP",
 "6 mois · AQP": "6 months · AQP",
 "Coupe": "Cutting",
 "Confection": "Sewing",
 "Haute couture": "Haute couture",
 "Conception de modèles": "Model design",
 "Stylisme": "Fashion design",
 "Modélisme": "Pattern making",
 "Habillement femme": "Womenswear",
 "Habillement homme": "Menswear",
 "Habillement enfant": "Childrenswear",
 "À l'atelier": "In the workshop",
 "Nos créations": "Our creations",
 "L'atelier de couture": "The sewing workshop",
 "Les machines": "The machines",
 "Les travaux pratiques": "Practical work",
 "Tenues traditionnelles": "Traditional outfits",
 "Robes de cérémonie": "Occasion dresses",
 "Créations modernes": "Modern designs",
 "Défilés et événements": "Fashion shows and events",
 "S'inscrire": "Enrol",
 "Sur WhatsApp ou avec le formulaire de préinscription.": "On WhatsApp or with the pre-registration form.",
 "Apprendre à l'atelier": "Learn in the workshop",
 "La pratique d'abord, avec des formateurs qualifiés et expérimentés.": "Practice first, with qualified and experienced trainers.",
 "Obtenir son diplôme": "Earn your diploma",
 "Préparer et passer le CQP ou l'AQP.": "Prepare for and sit the CQP or AQP.",
 "Se lancer": "Get started",
 "Travailler dans un atelier ou créer le sien.": "Work in a workshop or open your own.",
 "Tyo, à 100 m de la station Bocom, Bafoussam II, Mifi, région de l'Ouest": "Tyo, 100 m from the Bocom station, Bafoussam II, Mifi, West Region",
 "Orange (à confirmer) : +237 690 161 083": "Orange (to be confirmed): +237 690 161 083"
};
let langue = "fr";
const abonnes = new Set<() => void>();
const abonner = (f: () => void) => { abonnes.add(f); return () => { abonnes.delete(f); }; };
function changer(l: string) {
  langue = l;
  try { localStorage.setItem("langue", l); } catch {}
  abonnes.forEach((f) => f());
}
// Seul l'accueil est traduit : les autres pages restent en français.
function useLangue() {
  const l = useSyncExternalStore(abonner, () => langue, () => "fr");
  return usePathname() === "/" ? l : "fr";
}
export function useTr() {
  const l = useLangue();
  return (texte: string) => (l === "en" ? en[texte] ?? texte : texte);
}
export function BoutonLangue() {
  const l = useLangue();
  const accueil = usePathname() === "/";
  useEffect(() => {
    try { const s = localStorage.getItem("langue"); if (s === "en") changer(s); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = l; }, [l]);
  if (!accueil) return null;
  return (
    <button onClick={() => changer(l === "fr" ? "en" : "fr")} lang={l === "fr" ? "en" : "fr"} aria-label={l === "fr" ? "Switch to English" : "Passer en français"} className="rounded-md border border-marine px-2 py-2 text-sm font-bold">
      {l === "fr" ? "EN" : "FR"}
    </button>
  );
}
