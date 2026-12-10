// L'affichage de la carte : ce fichier construit le HTML des plats.

import { formaterPrix } from "../metier/carte.js";

// Les éléments de la page (voir index.html). (Fournis.)
export const liste = document.querySelector("#liste-plats");
export const zoneEtat = document.querySelector("#etat-carte");
export const champRecherche = document.querySelector("#recherche");
export const selectCategorie = document.querySelector("#filtre-categorie");
export const selectTri = document.querySelector("#tri");

// ---------------------------------------------------------------------------
// US-04, US-08 et US-09 : afficherPlats(plats, stocks)

export function afficherPlats(plats, stocks) {
  liste.innerHTML = "";

  // US-09 : aucun résultat
  if (plats.length === 0) {
    liste.textContent = "Aucun plat trouvé";
    return;
  }

  for (const plat of plats) {
    const { id, nom, categorie, prix } = plat;

    const li = document.createElement("li");
    li.className = "plat";

    const quantite = stocks?.get(id);

    let texteStock = "";

    if (stocks?.has(id)) {
      if (quantite === 0) {
        texteStock = "Épuisé";
        li.classList.add("plat--epuise");
      } else {
        texteStock = quantite ?? "Stock inconnu";

        if (quantite !== undefined && quantite !== null) {
          texteStock = `${quantite} disponibles`;
        }
      }
    }

    li.innerHTML = `
      <h3 class="plat__nom">${nom}</h3>
      <span class="plat__categorie">${categorie}</span>
      <span class="plat__prix">${formaterPrix(prix)}</span>
      <span class="plat__stock">${texteStock}</span>
      <button data-id="${id}" ${quantite === 0 ? "disabled" : ""}>
        Ajouter
      </button>
    `;

    liste.appendChild(li);
  }
}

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
