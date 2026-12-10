// Les traitements sur la carte.
// Règle : ce fichier ne touche PAS au DOM (pas de document.…).
// Ses fonctions reçoivent des données et renvoient des données, sans modifier ce qu'elles reçoivent.

// Formate un prix : 3500 → "3 500 FCFA". (Fournie.)
export function formaterPrix(prix) {
  return `${prix.toLocaleString("fr-FR")} FCFA`;
}

// ---------------------------------------------------------------------------
// US-06 : listerCategories(plats)
// Renvoie le tableau des catégories, sans doublon.

export function listerCategories(plats) {
  return [...new Set(plats.map((plat) => plat.categorie))];
}

// US-06 : filtrerParCategorie(plats, categorie)

export function filtrerParCategorie(plats, categorie) {
  if (categorie === "toutes") {
    return plats;
  }

  return plats.filter((plat) => plat.categorie === categorie);
}

// ---------------------------------------------------------------------------
// US-07 : trierPlats(plats, critere)

export function trierPlats(plats, critere) {
  const copie = [...plats];

  if (critere === "prix-croissant") {
    return copie.sort((a, b) => a.prix - b.prix);
  }

  if (critere === "prix-decroissant") {
    return copie.sort((a, b) => b.prix - a.prix);
  }

  if (critere === "nom") {
    return copie.sort((a, b) => a.nom.localeCompare(b.nom));
  }

  return copie;
}
