---
title: Écrire en Markdown
description: Quelques exemples de syntaxe Markdown utilisables dans la documentation.
---

# Écrire en Markdown

Starlight permet d'écrire les pages directement en Markdown.

## Titres

```markdown
# Titre 1
## Titre 2
### Titre 3
```

## Liens

```markdown
[Voir l'installation](./installation/)
```

## Code

Les blocs de code bénéficient automatiquement de la coloration syntaxique :

```js title="example.js"
const message = 'Bonjour depuis la documentation !';

console.log(message);
```

## Listes

- Premier élément
- Deuxième élément
- Troisième élément

---

## Notes

Starlight fournit aussi des encadrés pratiques :

:::note
Ceci est une note.
:::

:::tip
Ceci est un conseil.
:::

:::caution
Attention à cette étape.
:::

:::danger
Cette opération peut avoir des conséquences importantes.
:::

## Organisation

Une bonne règle consiste à organiser les documents par domaine :

```text
src/content/docs/
├── index.md
├── guides/
│   ├── installation.md
│   └── markdown.md
├── concepts/
└── reference/
```

La structure des dossiers devient naturellement la structure des URL.
