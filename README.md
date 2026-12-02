# Events Girl's · site vitrine

Site de l'agence d'hôtesses Events Girl's (Bouaké), animé au défilement (GSAP + ScrollTrigger + Lenis).
Même structure que le projet Devolution : Vite + TypeScript.

## Démarrer

```bash
npm install      # une seule fois
npm run dev      # http://localhost:3030
```

> Ne pas ouvrir `index.html` en double-cliquant : la page a besoin du serveur Vite (`npm run dev`).

## Construire et déployer

```bash
npm run build    # génère dist/
npm run preview  # vérifie dist/ sur http://localhost:3030
```

Netlify : relier le dépôt (ou glisser-déposer le dossier `dist/`). Le site se construit depuis la racine
du dépôt, aucun *base directory* à définir. `netlify.toml` indique déjà la commande (`npm run build`)
et le dossier à publier (`dist`).

## Où modifier quoi

| Fichier | Contenu |
|---|---|
| `index.html` | Structure de la page et textes fixes |
| `src/content.ts` | Prestations, tarifs, options, FAQ, galerie, contacts |
| `src/main.ts` | Animations et interactions |
| `src/devis.ts` | Formulaire de devis (estimation, WhatsApp, e-mail) |
| `src/styles.css` | Charte : couleurs, typographies, mise en page |
| `public/img/` | Photos |

Règle : aucun chiffre, avis ou client inventé. Tout le contenu vient de la cliente ou du site d'origine.

`_modele-devolution/` contient le site Devolution qui a servi de modèle (non publié).

## Ancienne version HTML

L'ancienne version HTML simple du site est conservée dans `legacy-html/`. Elle ne fait pas partie du build Vite :
ouvrir directement `legacy-html/index.html` dans un navigateur, aucune installation nécessaire.
