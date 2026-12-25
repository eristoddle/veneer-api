# Interface: DocumentTypeDeclaration

Defined in: [index.ts:4337](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4337)

One file type a plugin declares in its manifest (see `PluginManifest.documentTypes`). Added in 0.69.0.

## Properties

### extension

> **extension**: `string`

Defined in: [index.ts:4339](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4339)

Lowercase letters and digits, 1 to 16, no dot; never `md`, `markdown`, an image, or code.

***

### name

> **name**: `string`

Defined in: [index.ts:4341](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4341)

A short label for the type (up to 40 characters), such as `Screenplay`.

***

### markdown?

> `optional` **markdown?**: `boolean`

Defined in: [index.ts:4350](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4350)

True to open the type as a markdown document (live preview, front matter, links, selection
box) while the declaring plugin is on; it opens as plain text while the plugin is off.
Added in 0.72.0.

#### Example

```ts
const mdx: DocumentTypeDeclaration = { extension: 'mdx', name: 'MDX page', markdown: true }
```
