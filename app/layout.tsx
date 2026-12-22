import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { MessageCircle } from "lucide-react";
import Footer, { Bandeau } from "@/components/Footer";
import Header from "@/components/Header";
import { contact } from "@/components/content";
import "./globals.css";
const titre = Playfair_Display({ subsets: ["latin"], variable: "--f-titre" });
const texte = DM_Sans({ subsets: ["latin"], variable: "--f-texte" });
export const metadata: Metadata = { title: "Centre de formation professionnelle bilingue Lady Fashion de Bafoussam (CFPBLF)", description: "Centre de formation professionnelle bilingue en couture, stylisme et modélisme à Tyo, Bafoussam.", robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`}><body>
      <Bandeau />
      <Header />
      {children}
      <Footer />
      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Écrire sur WhatsApp" className="fixed bottom-5 right-5 z-30 rounded-full bg-[#128C7E] p-4 text-white shadow-lg"><MessageCircle /></a>
    </body></html>
  );
}
