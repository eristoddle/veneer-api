# Interface: DocumentTypeDeclaration

Defined in: [index.ts:4044](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4044)

One file type a plugin declares in its manifest (see `PluginManifest.documentTypes`). Added in 0.69.0.

## Properties

### extension

> **extension**: `string`

Defined in: [index.ts:4046](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4046)

Lowercase letters and digits, 1 to 16, no dot; never `md`, `markdown`, an image, or code.

***

### name

> **name**: `string`

Defined in: [index.ts:4048](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4048)

A short label for the type (up to 40 characters), such as `Screenplay`.

***

### markdown?

> `optional` **markdown?**: `boolean`

Defined in: [index.ts:4057](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4057)

True to open the type as a markdown document (live preview, front matter, links, selection
box) while the declaring plugin is on; it opens as plain text while the plugin is off.
Added in 0.72.0.

#### Example

```ts
const mdx: DocumentTypeDeclaration = { extension: 'mdx', name: 'MDX page', markdown: true }
```
