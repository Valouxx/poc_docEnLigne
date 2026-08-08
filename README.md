# poc_docEnLigne

Documentation statique basée sur **Astro + Starlight + Markdown**, déployée automatiquement sur **GitHub Pages**.

## Prérequis

- Node.js 22.12+ (Node 24 LTS recommandé)
- npm
- Git

## Installation locale

```bash
npm install
npm run dev
```

Puis ouvrir l'URL indiquée par Astro, généralement `http://localhost:4321/poc_docEnLigne/`.

## Vérifier le build

```bash
npm run build
npm run preview
```

## Ajouter une page

Créer simplement un fichier `.md` dans :

```text
src/content/docs/
```

Exemple :

```text
src/content/docs/
├── index.md
└── guides/
    ├── installation.md
    └── markdown.md
```

La navigation se configure dans `astro.config.mjs`.

## Mise en ligne sur GitHub Pages

1. Créer un dépôt GitHub nommé exactement `poc_docEnLigne`.
2. Remplacer `YOUR_GITHUB_USERNAME` dans `astro.config.mjs` par votre nom d'utilisateur GitHub.
3. Initialiser Git et pousser la branche `main` :

```bash
git init
git add .
git commit -m "Initialise la documentation"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/poc_docEnLigne.git
git push -u origin main
```

4. Dans GitHub : **Settings → Pages → Source → GitHub Actions**.
5. Le workflow `.github/workflows/deploy.yml` construira et publiera automatiquement le site.

Le site sera disponible à :

```text
https://YOUR_GITHUB_USERNAME.github.io/poc_docEnLigne/
```

## Modifier le nom ou le dépôt

Si le dépôt change de nom, modifier impérativement `base` dans `astro.config.mjs`.

Exemple pour un dépôt `ma-documentation` :

```js
base: '/ma-documentation',
```

## Structure

```text
poc_docEnLigne/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── src/
│   └── content/
│       └── docs/
│           ├── index.md
│           └── guides/
│               ├── installation.md
│               └── markdown.md
├── astro.config.mjs
├── package.json
└── README.md
```
