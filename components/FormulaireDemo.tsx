"use client";
import { useState } from "react";
import { formations } from "@/components/content";
// Démonstration : rien n'est envoyé ni enregistré.
export default function FormulaireDemo() {
  const [envoye, setEnvoye] = useState(false);
  const champ = "mt-1 w-full border border-marine/30 bg-white p-3";
  return (
    <form onSubmit={(e) => { e.preventDefault(); setEnvoye(true); e.currentTarget.reset(); }} onChange={() => setEnvoye(false)} className="grid gap-4">
      <label>Nom complet<input name="nom" required autoComplete="name" className={champ} /></label>
      <label>Téléphone<input name="tel" type="tel" required autoComplete="tel" className={champ} /></label>
      <label>Formation souhaitée
        <select name="formation" required defaultValue="" className={champ}>
          <option value="" disabled>Choisir une formation</option>
          {formations.map((f) => <option key={f.id}>{f.nom}</option>)}
        </select>
      </label>
      <label>Votre message (facultatif)<textarea name="message" rows={4} className={champ} /></label>
      <button className="btn btn-rose">Envoyer ma préinscription</button>
      <p role="status" className="font-semibold">{envoye ? "Démonstration : votre demande n'a été ni envoyée ni enregistrée." : ""}</p>
    </form>
  );
}
