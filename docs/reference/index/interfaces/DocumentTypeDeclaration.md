# Interface: DocumentTypeDeclaration

Defined in: [index.ts:3963](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3963)

One file type a plugin declares in its manifest (see `PluginManifest.documentTypes`). Added in 0.69.0.

## Properties

### extension

> **extension**: `string`

Defined in: [index.ts:3965](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3965)

Lowercase letters and digits, 1 to 16, no dot; never `md`, `markdown`, an image, or code.

***

### name

> **name**: `string`

Defined in: [index.ts:3967](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3967)

A short label for the type (up to 40 characters), such as `Screenplay`.

***

### markdown?

> `optional` **markdown?**: `boolean`

Defined in: [index.ts:3976](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L3976)

True to open the type as a markdown document (live preview, front matter, links, selection
box) while the declaring plugin is on; it opens as plain text while the plugin is off.
Added in 0.72.0.

#### Example

```ts
const mdx: DocumentTypeDeclaration = { extension: 'mdx', name: 'MDX page', markdown: true }
```
