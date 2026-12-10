// L'affichage du panier et de la commande.

import { formaterPrix } from "../metier/carte.js";

// Les éléments de la page (voir index.html). (Fournis.)
export const listeLignes = document.querySelector("#lignes-panier");
export const zoneTotal = document.querySelector("#total-panier");
export const compteur = document.querySelector("#compteur-panier");
export const formulaire = document.querySelector("#form-commande");
export const boutonCommander = document.querySelector("#bouton-commander");
export const zoneMessage = document.querySelector("#message-commande");

// ---------------------------------------------------------------------------
// US-12 : afficherPanier(lignes, total, nombreArticles)

export function afficherPanier(lignes, total, nombreArticles) {
  listeLignes.innerHTML = "";

  for (const ligne of lignes) {
    const { id, nom, quantite } = ligne;

    const li = document.createElement("li");
    li.className = "ligne";

    li.innerHTML = `
      <span class="ligne__nom">${nom}</span>

      <button class="bouton-secondaire"
        data-action="moins" data-id="${id}">−</button>

      <span class="ligne__quantite">${quantite}</span>

      <button class="bouton-secondaire"
        data-action="plus" data-id="${id}">+</button>

      <button class="bouton-secondaire"
        data-action="supprimer" data-id="${id}">✕</button>
    `;

    listeLignes.appendChild(li);
  }

  zoneTotal.textContent = formaterPrix(total);
  compteur.textContent = nombreArticles;
}

// ---------------------------------------------------------------------------
// US-14 et US-15 : afficherMessage(texte, type, details = [])
//   - type vaut "succes" ou "erreur" : ajoutez la classe
//     "message--succes" ou "message--erreur" ;
//   - si details n'est pas vide, affichez-les dans une liste <ul> (US-15).
//
// export function afficherMessage(texte, type, details = []) { … }
