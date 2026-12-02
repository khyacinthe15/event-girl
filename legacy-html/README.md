# event-girl

Site vitrine d'Events Girl's, agence d'hôtesses événementielles à Bouaké (Côte d'Ivoire).

- `index.html` : page unique autonome (CSS et JS en ligne, aucune dépendance)
- `img/` : photos optimisées

Ouvrir `index.html` dans un navigateur, ou déployer le dossier tel quel (Netlify, GitHub Pages).

## Deux versions du site

### 1. Version HTML simple (racine du dépôt)

- Fichiers : `index.html` et `img/` à la racine.
- Utilisation : ouvrir directement `index.html` dans un navigateur, aucune installation nécessaire.

### 2. Version Vite + TypeScript (`event-girl-vite/`)

```bash
cd event-girl-vite
npm install
npm run dev     # serveur de développement sur http://localhost:3030
npm run build   # génère le site de production dans dist/
```

Déploiement Netlify : définir le *base directory* sur `event-girl-vite`. Le fichier `event-girl-vite/netlify.toml` gère la commande de build et le dossier de publication.
