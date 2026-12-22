"use client";
import { useState } from "react";
// Démonstration : rien n'est envoyé ni enregistré.
export default function ContactDemo() {
  const [envoye, setEnvoye] = useState(false);
  const champ = "mt-1 w-full border border-marine/30 bg-white p-3";
  return (
    <form onSubmit={(e) => { e.preventDefault(); setEnvoye(true); e.currentTarget.reset(); }} onChange={() => setEnvoye(false)} className="grid gap-4">
      <label>Nom<input name="nom" required autoComplete="name" className={champ} /></label>
      <label>Téléphone ou e-mail<input name="joindre" required className={champ} /></label>
      <label>Votre message<textarea name="message" rows={5} required className={champ} /></label>
      <button className="btn btn-rose">Envoyer le message</button>
      <p role="status" className="font-semibold">{envoye ? "Démonstration : votre message n'a été ni envoyé ni enregistré." : ""}</p>
    </form>
  );
}
