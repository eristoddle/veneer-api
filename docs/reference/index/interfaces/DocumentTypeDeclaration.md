# Interface: DocumentTypeDeclaration

Defined in: [index.ts:3969](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3969)

One file type a plugin declares in its manifest (see `PluginManifest.documentTypes`). Added in 0.69.0.

## Properties

### extension

> **extension**: `string`

Defined in: [index.ts:3971](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3971)

Lowercase letters and digits, 1 to 16, no dot; never `md`, `markdown`, an image, or code.

***

### name

> **name**: `string`

Defined in: [index.ts:3973](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3973)

A short label for the type (up to 40 characters), such as `Screenplay`.

***

### markdown?

> `optional` **markdown?**: `boolean`

Defined in: [index.ts:3982](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3982)

True to open the type as a markdown document (live preview, front matter, links, selection
box) while the declaring plugin is on; it opens as plain text while the plugin is off.
Added in 0.72.0.

#### Example

```ts
const mdx: DocumentTypeDeclaration = { extension: 'mdx', name: 'MDX page', markdown: true }
```
