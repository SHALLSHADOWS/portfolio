# Portfolio de Lem Israel Aroukoume

Portfolio professionnel construit avec React, Vite, Motion, Base UI et Iconoir.

## Développement

```bash
npm install
npm run dev
```

## Vérification

```bash
npm run build
node --test tests/*.test.mjs
```

## Déploiement

Le workflow GitHub Actions publie automatiquement `dist/client` sur GitHub
Pages après chaque push sur `main`.

## Études de cas

Les huit projets de `src/projects.mjs` possèdent une page dédiée, accessible par
`#/projets/<id>` (exemple : `#/projets/soundcharts`). Ces liens fonctionnent après
rechargement et sur GitHub Pages sans règle de réécriture serveur.

Les contenus de parcours et les choix expliqués sont dans `src/project-stories.mjs`.
`ProjectStudy.jsx` affiche le document, ses chapitres et un parcours illustré
contrôlable. Les mouvements sont des explications visuelles, pas des appels réels
aux caméras, APIs ou modèles IA. Ils s'arrêtent hors écran et respectent la
réduction des mouvements. Le retour conserve la sélection, le filtre et la
position du portfolio pendant la navigation.

Pour ajouter un projet, fournir aussi son étude et ses deux images WebP. Les tests
vérifient la couverture de chaque projet et la validité de ses liens directs.
