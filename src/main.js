// Le point d'entrée de l'application : il relie les données (api, metier) et l'affichage (ui).
// Chaque membre du groupe complète la partie de sa user story.
// Conseil : faites un « git pull » avant de modifier ce fichier, pour limiter les conflits.

import "./style.css";

import { API, obtenirJSON, envoyerJSON, ErreurHttp } from "./api/client.js";

import {
  listerCategories,
  filtrerParCategorie,
  trierPlats,
} from "./metier/carte.js";

import { creerPanier } from "./metier/panier.js";

import { sauvegarderPanier, chargerPanier } from "./metier/stockage.js";

import * as uiCarte from "./ui/carte.js";
import * as uiPanier from "./ui/panier.js";

// ---------------------------------------------------------------------------
// L'état de l'application
// ---------------------------------------------------------------------------
let plats = []; // la carte complète, telle que reçue du serveur
const stocks = new Map(); // id → quantité (US-08)
let idsRecherche = null; // résultats de la recherche (US-09)
const panier = creerPanier(chargerPanier()); // US-13

// ---------------------------------------------------------------------------
// US-04 et US-05 : charger la carte
// US-06 : remplir aussi la liste des catégories.
// US-08 : charger les stocks.
// ---------------------------------------------------------------------------
async function chargerCarte() {
  uiCarte.afficherChargement();

  let chargementReussi = false;

  try {
    plats = await obtenirJSON(`${API}/plats`);

    stocks.clear();

    uiCarte.remplirCategories(listerCategories(plats));

    rafraichirCarte();

    chargerStocks();

    chargementReussi = true;
  } catch (erreur) {
    console.error(erreur);

    uiCarte.afficherErreur(
      "Impossible de charger la carte. Veuillez réessayer.",
      chargerCarte,
    );
  } finally {
    if (chargementReussi) {
      uiCarte.effacerEtat();
    }
  }
}

// ---------------------------------------------------------------------------
// US-06, US-07 et US-09 : réafficher selon la recherche, le filtre et le tri
// ---------------------------------------------------------------------------
function rafraichirCarte() {
  const categorie = uiCarte.selectCategorie.value;
  const critere = uiCarte.selectTri.value;

  const platsRecherche =
    idsRecherche === null
      ? plats
      : plats.filter((plat) => idsRecherche.has(plat.id));

  const platsFiltres = filtrerParCategorie(platsRecherche, categorie);
  const platsTries = trierPlats(platsFiltres, critere);

  uiCarte.afficherPlats(platsTries, stocks);
}

uiCarte.selectCategorie.addEventListener("change", rafraichirCarte);
uiCarte.selectTri.addEventListener("change", rafraichirCarte);

// ---------------------------------------------------------------------------
// US-08 : charger les stocks de tous les plats en même temps
// ---------------------------------------------------------------------------
async function chargerStocks() {
  const resultats = await Promise.allSettled(
    plats.map((plat) => obtenirJSON(`${API}/stock/${plat.id}`)),
  );

  resultats.forEach((resultat, index) => {
    const id = plats[index].id;

    if (resultat.status === "fulfilled") {
      stocks.set(id, resultat.value.quantite);
    } else {
      stocks.set(id, undefined);
    }
  });

  rafraichirCarte();
}

// ---------------------------------------------------------------------------
// US-09 et US-10 : la recherche
// ---------------------------------------------------------------------------

let controleur = null;

async function rechercherPlats() {
  const texte = uiCarte.champRecherche.value.trim();

  if (controleur !== null) {
    controleur.abort();
    controleur = null;
  }

  if (texte.length < 2) {
    idsRecherche = null;
    uiCarte.effacerEtat();
    rafraichirCarte();
    return;
  }

  controleur = new AbortController();

  const signal = controleur.signal;

  try {
    const resultats = await obtenirJSON(
      `${API}/recherche?q=${encodeURIComponent(texte)}`,
      { signal },
    );

    if (signal.aborted) {
      return;
    }

    idsRecherche = new Set(resultats.resultats.map((plat) => plat.id));

    uiCarte.effacerEtat();
    rafraichirCarte();
  } catch (erreur) {
    if (erreur.name === "AbortError" || signal.aborted) {
      return;
    }

    console.error(erreur);

    uiCarte.afficherErreur(
      "Impossible d'effectuer la recherche.",
      rechercherPlats,
    );
  }
}

uiCarte.champRecherche.addEventListener("input", rechercherPlats);

// ---------------------------------------------------------------------------
// US-11 : le bouton « Ajouter » de chaque plat
// Un seul écouteur sur la liste (délégation d'événements).
// ---------------------------------------------------------------------------

uiCarte.liste.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-id]");

  if (!bouton || bouton.disabled) {
    return;
  }

  const id = bouton.dataset.id;

  const plat = plats.find((p) => p.id === id);

  if (plat) {
    panier.ajouter(plat);

    rafraichirPanier();
  }
});

// ---------------------------------------------------------------------------
// US-12 : les boutons + / − / ✕ du panier
// US-13 : sauvegarder après chaque changement
// ---------------------------------------------------------------------------

function rafraichirPanier() {
  uiPanier.afficherPanier(
    panier.lignes(),
    panier.total(),
    panier.nombreArticles(),
  );

  sauvegarderPanier(panier.lignes());
}

uiPanier.listeLignes.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-action]");

  if (!bouton) {
    return;
  }

  const { id, action } = bouton.dataset;

  if (action === "plus") {
    panier.changerQuantite(id, 1);
  }

  if (action === "moins") {
    panier.changerQuantite(id, -1);
  }

  if (action === "supprimer") {
    panier.retirer(id);
  }

  rafraichirPanier();
});

// ---------------------------------------------------------------------------
// US-14 et US-15 : envoyer la commande
// ---------------------------------------------------------------------------

uiPanier.formulaire.addEventListener("submit", async (evenement) => {
  evenement.preventDefault();

  if (uiPanier.boutonCommander.disabled) {
    return;
  }

  const client = document.querySelector("#client").value.trim();

  const lignes = panier.lignes().map((ligne) => ({
    platId: ligne.id,
    quantite: ligne.quantite,
  }));

  const donnees = {
    client,
    lignes,
  };

  uiPanier.boutonCommander.disabled = true;

  try {
    const commande = await envoyerJSON(`${API}/commandes`, donnees);

    uiPanier.afficherMessage(
      `Commande n° ${commande.id} enregistrée`,
      "succes",
    );

    panier.vider();

    rafraichirPanier();
  } catch (erreur) {
    console.error(erreur);

    // US-15 : erreur de validation
    if (erreur instanceof ErreurHttp && erreur.statut === 400) {
      uiPanier.afficherMessage(erreur.message, "erreur", erreur.details);
    } else {
      // US-15 : erreur générale
      uiPanier.afficherMessage(
        "Le restaurant ne répond pas, réessayez plus tard.",
        "erreur",
      );
    }
  } finally {
    uiPanier.boutonCommander.disabled = false;
  }
});

// ---------------------------------------------------------------------------
// Démarrage
// ---------------------------------------------------------------------------
chargerCarte();
rafraichirPanier();
