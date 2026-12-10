# Chez John Doe — Commande en ligne

## Présentation

Chez John Doe est une application web permettant aux clients
d'un restaurant de consulter la carte, rechercher des plats,
vérifier leur disponibilité, gérer un panier et passer commande.

## Technologies utilisées

- HTML
- CSS
- JavaScript
- Node.js
- npm
- Vite
- ESLint
- Prettier
- Babel
- Terser

## Installation

Cloner le dépôt :

```bash
git clone https://github.com/Hashidaru978/chez-john-doe-web-5.git
```

Accéder au dossier :

```bash
cd chez-john-doe-web-5
```

Installer les dépendances :

```bash
npm install
```

## Lancer le projet

Dans un premier terminal, lancer le serveur d'entraînement :

```bash
node serveur/serveur.js
```

Dans un deuxième terminal, lancer Vite :

```bash
npm run dev
```

Ouvrir http://localhost:5173 dans le navigateur.

## Vérifier le code

```bash
npm run lint
```

## Formater le code

```bash
npm run format
```

## Construire la version de production

```bash
npm run build
```

Les fichiers optimisés sont générés dans le dossier dist/.

Pour prévisualiser la version de production :

```bash
npm run preview
```

Ouvrir http://localhost:4173 dans le navigateur.
Le serveur d'entraînement doit rester lancé.

## Configuration de l'API

L'adresse de l'API peut être configurée avec la variable
d'environnement VITE_API_URL.

Par défaut, l'application utilise /api.

## Compatibilité avec les anciens navigateurs

Un transpileur est un outil qui transforme du JavaScript moderne
en une version compatible avec des navigateurs plus anciens.
Le plugin @vitejs/plugin-legacy utilise Babel pour générer cette
version compatible lors de la construction du projet.
Cela permet à davantage de navigateurs d'exécuter l'application.

## Structure du projet

- src/api/ : communication avec le serveur.
- src/metier/ : gestion des données et règles métier.
- src/ui/ : affichage et interface utilisateur.
- src/main.js : point d'entrée de l'application.
- src/style.css : mise en forme du site.
- serveur/ : serveur d'entraînement.
- donnees/ : données du restaurant.
- dist/ : version de production générée.

## Répartition des user stories

| User story | Fonctionnalité                 | Responsable        |
| ---------- | ------------------------------ | ------------------ |
| US-01      | Créer le projet                | Sayed Hussein Hadi |
| US-02      | Linter et formateur            | Sayed Hussein Hadi |
| US-03      | Relier au serveur              | Sayed Hussein Hadi |
| US-04      | Afficher la carte              | Sayed Hussein Hadi |
| US-05      | Chargement et erreurs          | Sayed Hussein Hadi |
| US-06      | Filtrer par catégorie          | Sayed Hussein Hadi |
| US-07      | Trier les plats                | Rehuel             |
| US-08      | Disponibilité                  | Rehuel             |
| US-09      | Rechercher un plat             | Rehuel             |
| US-10      | Dernière recherche             | Rehuel             |
| US-11      | Ajouter au panier              | Rehuel             |
| US-12      | Afficher et modifier le panier | Rehuel             |
| US-13      | Conserver le panier            | Courtois David     |
| US-14      | Envoyer la commande            | Courtois David     |
| US-15      | Erreurs de la commande         | Courtois David     |
| US-16      | Version de production          | Courtois David     |
| US-17      | Anciens navigateurs            | Courtois David     |
