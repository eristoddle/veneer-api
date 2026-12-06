# Interface: DocumentTypeDeclaration

Defined in: [index.ts:4138](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4138)

One file type a plugin declares in its manifest (see `PluginManifest.documentTypes`). Added in 0.69.0.

## Properties

### extension

> **extension**: `string`

Defined in: [index.ts:4140](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4140)

Lowercase letters and digits, 1 to 16, no dot; never `md`, `markdown`, an image, or code.

***

### name

> **name**: `string`

Defined in: [index.ts:4142](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4142)

A short label for the type (up to 40 characters), such as `Screenplay`.

***

### markdown?

> `optional` **markdown?**: `boolean`

Defined in: [index.ts:4151](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4151)

True to open the type as a markdown document (live preview, front matter, links, selection
box) while the declaring plugin is on; it opens as plain text while the plugin is off.
Added in 0.72.0.

#### Example

```ts
const mdx: DocumentTypeDeclaration = { extension: 'mdx', name: 'MDX page', markdown: true }
```
