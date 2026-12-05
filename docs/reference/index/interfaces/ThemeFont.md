# Interface: ThemeFont

Defined in: [index.ts:3834](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3834)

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

Defined in: [index.ts:3835](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3835)

***

### files?

> `optional` **files?**: `object`[]

Defined in: [index.ts:3836](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3836)

#### path

> **path**: `string`

#### weight?

> `optional` **weight?**: `string` \| `number`

#### style?

> `optional` **style?**: `"normal"` \| `"italic"`
