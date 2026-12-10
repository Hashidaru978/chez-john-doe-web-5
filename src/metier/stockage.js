// La sauvegarde du panier dans le navigateur (localStorage).

const CLE = "chez-john-doe:panier";

// ---------------------------------------------------------------------------
// US-13 : sauvegarderPanier(lignes)

export function sauvegarderPanier(lignes) {
  localStorage.setItem(CLE, JSON.stringify(lignes));
}

// ---------------------------------------------------------------------------
// US-13 : chargerPanier()

export function chargerPanier() {
  try {
    const lignes = JSON.parse(localStorage.getItem(CLE)) ?? [];

    return Array.isArray(lignes) ? lignes : [];
  } catch {
    return [];
  }
}
