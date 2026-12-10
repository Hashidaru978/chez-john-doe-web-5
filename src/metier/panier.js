// Le panier du client.
// Règle : ce fichier ne touche PAS au DOM.

// ---------------------------------------------------------------------------
// US-11 : creerPanier(lignesInitiales = [])
// Une fabrique à closure : le contenu du panier est une variable privée,
// inaccessible depuis l'extérieur.

export function creerPanier(lignesInitiales = []) {
  const contenu = new Map(
    lignesInitiales.map((ligne) => [ligne.id, { ...ligne }]),
  );

  return {
    // US-11 : ajouter un plat
    ajouter(plat) {
      const ligne = contenu.get(plat.id);

      if (ligne) {
        contenu.set(plat.id, {
          ...ligne,
          quantite: ligne.quantite + 1,
        });
      } else {
        contenu.set(plat.id, {
          id: plat.id,
          nom: plat.nom,
          prix: plat.prix,
          quantite: 1,
        });
      }
    },

    // US-11 : renvoyer les lignes du panier
    lignes() {
      return [...contenu.values()];
    },

    // US-12 : changerQuantite(id, ecart)
    // US-12 : retirer(id)
    // US-12 : total()
    // US-12 : nombreArticles()
    // US-14 : vider()
  };
}
