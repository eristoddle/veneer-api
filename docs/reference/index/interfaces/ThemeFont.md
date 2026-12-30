# Interface: ThemeFont

Defined in: [index.ts:4252](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4252)

A font a theme names (Epic 19, 0.48.0). `family` is the CSS family name; `files` are font files
inside the package (`.woff2`, `.woff`, `.ttf`, or `.otf`) the kernel loads under a name private
to the theme.

## Example

```ts
const font: ThemeFont = {
  family: 'Literata',
  files: [{ path: 'fonts/literata.woff2', weight: 400, style: 'normal' }]
}
```

## Properties

### family

> **family**: `string`

Defined in: [index.ts:4253](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4253)

***

### files?

> `optional` **files?**: `object`[]

Defined in: [index.ts:4254](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4254)

#### path

> **path**: `string`

#### weight?

> `optional` **weight?**: `string` \| `number`

#### style?

> `optional` **style?**: `"normal"` \| `"italic"`
