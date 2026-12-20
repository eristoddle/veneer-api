# Interface: ThemeFont

Defined in: [index.ts:4114](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L4114)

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

Defined in: [index.ts:4115](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L4115)

***

### files?

> `optional` **files?**: `object`[]

Defined in: [index.ts:4116](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L4116)

#### path

> **path**: `string`

#### weight?

> `optional` **weight?**: `string` \| `number`

#### style?

> `optional` **style?**: `"normal"` \| `"italic"`
