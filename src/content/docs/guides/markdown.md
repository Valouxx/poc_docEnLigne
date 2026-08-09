---
title: Writing in Markdown
description: Some examples of Markdown syntax you can use in your documentation.
---

# Writing in Markdown

Starlight lets you write pages directly in Markdown.

## Headings

```markdown
# Heading 1
## Heading 2
### Heading 3
```

## Links

```markdown
[See installation](./installation/)
```

## Code

Code blocks automatically get syntax highlighting:

```js title="example.js"
const message = 'Hello from the documentation!';

console.log(message);
```

## Lists

- First item
- Second item
- Third item

## Notes

Starlight also provides handy callout boxes:

:::note
This is a note.
:::

:::tip
This is a tip.
:::

:::caution
Pay attention to this step.
:::

:::danger
This operation can have significant consequences.
:::

## Organization

A good rule of thumb is to organize documents by topic:

```text
src/content/docs/
├── index.md
├── guides/
│   ├── installation.md
│   └── markdown.md
├── concepts/
└── reference/
```

The folder structure naturally becomes the URL structure.