---
title: Installation
description: Installer et lancer la documentation en local.
---

# Installation

## 1. Vérifier Node.js

Le projet utilise une version moderne de Node.js.

```bash
node --version
npm --version
```

## 2. Installer les dépendances

À la racine du projet :

```bash
npm install
```

## 3. Lancer le serveur de développement

```bash
npm run dev
```

Astro indique alors l'adresse locale du site.

## 4. Vérifier le build de production

```bash
npm run build
```

Puis, si le build est correct :

```bash
npm run preview
```

:::caution
Le fichier `astro.config.mjs` contient volontairement `YOUR_GITHUB_USERNAME`. Remplacez cette valeur avant de publier le projet.
:::

[goto](../sousg/ggg/)

#tests