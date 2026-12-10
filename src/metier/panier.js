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

    // US-12 : modifier la quantité
    changerQuantite(id, ecart) {
      const ligne = contenu.get(id);

      if (!ligne) {
        return;
      }

      const nouvelleQuantite = ligne.quantite + ecart;

      if (nouvelleQuantite <= 0) {
        contenu.delete(id);
      } else {
        contenu.set(id, {
          ...ligne,
          quantite: nouvelleQuantite,
        });
      }
    },

    // US-12 : retirer un plat
    retirer(id) {
      contenu.delete(id);
    },

    // US-12 : calculer le prix total
    total() {
      return [...contenu.values()].reduce(
        (somme, ligne) => somme + ligne.prix * ligne.quantite,
        0,
      );
    },

    // US-12 : calculer le nombre d'articles
    nombreArticles() {
      return [...contenu.values()].reduce(
        (somme, ligne) => somme + ligne.quantite,
        0,
      );
    },

    // US-14 : vider le panier
    vider() {
      contenu.clear();
    },
  };
}
