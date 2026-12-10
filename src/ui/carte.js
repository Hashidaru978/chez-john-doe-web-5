// L'affichage de la carte : ce fichier construit le HTML des plats.

import { formaterPrix } from "../metier/carte.js";

// Les éléments de la page (voir index.html). (Fournis.)
export const liste = document.querySelector("#liste-plats");
export const zoneEtat = document.querySelector("#etat-carte");
export const champRecherche = document.querySelector("#recherche");
export const selectCategorie = document.querySelector("#filtre-categorie");
export const selectTri = document.querySelector("#tri");

// ---------------------------------------------------------------------------
// US-04 : afficherPlats(plats)

export function afficherPlats(plats) {
  liste.innerHTML = "";

  for (const plat of plats) {
    const { id, nom, categorie, prix } = plat;

    const li = document.createElement("li");
    li.className = "plat";

    li.innerHTML = `
      <h3 class="plat__nom">${nom}</h3>
      <span class="plat__categorie">${categorie}</span>
      <span class="plat__prix">${formaterPrix(prix)}</span>
      <button data-id="${id}">Ajouter</button>
    `;

    liste.appendChild(li);
  }
}

// US-08 : stocks est une Map id → quantite (ou undefined si le stock n'a pas pu être chargé).
// quantite === 0     → texte « Épuisé », classe "plat--epuise" sur le <li>, bouton disabled
// quantite inconnue  → texte « Stock inconnu » (pensez à ??)
// sinon              → texte « 12 disponibles »

// US-09 : Si plats est vide, affichez « Aucun plat trouvé ».

// ---------------------------------------------------------------------------
// US-05 : afficherChargement() / afficherErreur(message, reessayer) / effacerEtat()

export function afficherChargement() {
  zoneEtat.classList.remove("etat--erreur");
  zoneEtat.textContent = "Chargement…";
}

export function afficherErreur(message, reessayer) {
  zoneEtat.classList.add("etat--erreur");
  zoneEtat.textContent = message;

  const bouton = document.createElement("button");
  bouton.textContent = "Réessayer";
  bouton.addEventListener("click", reessayer);

  zoneEtat.appendChild(document.createElement("br"));
  zoneEtat.appendChild(bouton);
}

export function effacerEtat() {
  zoneEtat.textContent = "";
  zoneEtat.classList.remove("etat--erreur");
}

// ---------------------------------------------------------------------------
// US-06 : remplirCategories(categories)
// Ajoute une option par catégorie dans selectCategorie.

export function remplirCategories(categories) {
  selectCategorie.innerHTML =
    '<option value="toutes">Toutes les catégories</option>';

  for (const categorie of categories) {
    const option = document.createElement("option");

    option.value = categorie;
    option.textContent = categorie;

    selectCategorie.appendChild(option);
  }
}
