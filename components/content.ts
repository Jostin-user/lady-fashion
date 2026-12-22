// Modifiez ici les textes, coordonnées et photos. Déposez les photos dans public/photos
// puis indiquez leur chemin, ex. hero: "/photos/atelier.jpg".
export const contact = {
  tel: "+237 677 684 293", tel2: "+237 690 161 083", facebook: "https://www.facebook.com/112383208447876/", email: "julidjoua@gmail.com", adresse: "Tyo, à 100 m de la station Bocom, Bafoussam II, Mifi, région de l'Ouest",
  whatsapp: "https://wa.me/237677684293?text=" + encodeURIComponent("Bonjour, je souhaite des informations sur vos formations.")
};
export const photos = { hero: "/photos/soutenance.jpg", centre: "/photos/centre2.jpg", couture: "/photos/couture2.jpg", stylisme: "/photos/stylisme.jpg", confection: "/photos/confection.jpg", decoration: "/photos/decoration.jpg", atelier: "/photos/sale.jpg", machines: "", pratique: "/photos/couture3.jpg", tradition: "", ceremonie: "", moderne: "", defile: "" };
export const formations = [
  { id: "couture", nom: "Couture et haute couture", texte: "Apprendre la coupe et la confection, jusqu'aux finitions." },
  { id: "stylisme", nom: "Stylisme et modélisme", texte: "Passer du croquis au patron, puis au vêtement." },
  { id: "confection", nom: "Confection de vêtements", texte: "Habiller femmes, hommes et enfants, jusqu'aux tenues de mariage." },
  { id: "decoration", nom: "Décoration", texte: "Mettre les tissus et les couleurs au service d'un espace." },
] as const;
export const atouts = [
  ["Agréé MINEFOP", "Un centre reconnu par le ministère de l'Emploi et de la Formation professionnelle."],
  ["Diplômes CQP et AQP", "Des formations qui préparent à des certifications professionnelles."],
  ["La pratique d'abord", "Des cours en salle et des ateliers pratiques, avec des formateurs qualifiés et expérimentés."],
  ["Cadre bilingue", "Un centre de formation professionnelle bilingue."],
];

// Activités mentionnées par le centre ; liste officielle à confirmer
export const details = {
  couture: { competences: ["Coupe", "Confection", "Haute couture"] },
  stylisme: { competences: ["Conception de modèles", "Stylisme", "Modélisme"] },
  confection: { competences: ["Habillement femme", "Habillement homme", "Habillement enfant", "Tenues de mariage et de cérémonie"] },
  decoration: { competences: ["Programme détaillé à confirmer"] },
};

// Exemples pour la maquette : à remplacer par les informations du centre.
export const exemples = { couture: "12 mois · CQP", stylisme: "12 mois · CQP", confection: "9 mois · AQP", decoration: "6 mois · AQP" };
