// Les appels au serveur d'entraînement.
// Toutes les requêtes de l'application passent par ce fichier.

// US-16 : l'adresse de l'API vient d'une variable d'environnement.
export const API = import.meta.env.VITE_API_URL ?? "/api";

// Une erreur HTTP (404, 400, 500…)
export class ErreurHttp extends Error {
  constructor(statut, message, details = []) {
    super(message);
    this.name = "ErreurHttp";
    this.statut = statut;
    this.details = details;
  }
}

// ---------------------------------------------------------------------------
// US-03 : obtenirJSON(url, options)

export async function obtenirJSON(url, options = {}) {
  const reponse = await fetch(url, options);
  const corps = await reponse.json();

  if (!reponse.ok) {
    throw new ErreurHttp(reponse.status, corps.erreur, corps.details);
  }

  return corps;
}

// ---------------------------------------------------------------------------
// US-14 : envoyerJSON(url, donnees, options)

export async function envoyerJSON(url, donnees, options = {}) {
  return obtenirJSON(url, {
    ...options,
    method: "POST",
    headers: {
      ...options.headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(donnees),
  });
}
