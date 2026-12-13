# Interface: ThemeFont

Defined in: [index.ts:3942](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3942)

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

Defined in: [index.ts:3943](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3943)

***

### files?

> `optional` **files?**: `object`[]

Defined in: [index.ts:3944](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3944)

#### path

> **path**: `string`

#### weight?

> `optional` **weight?**: `string` \| `number`

#### style?

> `optional` **style?**: `"normal"` \| `"italic"`
