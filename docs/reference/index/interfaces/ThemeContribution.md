# Interface: ThemeContribution

Defined in: [index.ts:3768](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3768)

A theme a plugin offers (FR-45, AD-5): a light and dark pair of color values. The ID is
`<pluginId>:<name>`. A token a mode leaves out keeps Veneer's own value for that mode, so a
theme can change just the accent. Typography and layout are page settings and never part of a
theme. The writer picks a theme and a mode in Settings; lists, settings, and results restyle
with no plugin code involved.

With `scope: 'code'` it is a code theme (Story 9.5, AD-19): it may set only the `syntax-*`
tokens and `surface-code`, is chosen in the Code theme setting rather than the Theme menu, and
lays over whichever theme is showing.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3769](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3769)

***

### name

> **name**: `string`

Defined in: [index.ts:3770](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3770)

***

### scope?

> `optional` **scope?**: `"code"`

Defined in: [index.ts:3771](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3771)

***

### fonts?

> `optional` **fonts?**: `object`

Defined in: [index.ts:3777](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3777)

The page fonts this theme brings (Epic 19, 0.48.0): body text, headings, and code. The face
the writer chose in page settings still wins. Ignored on a code-scope theme. Interface
controls are never restyled.

#### body?

> `optional` **body?**: [`ThemeFont`](ThemeFont.md)

#### heading?

> `optional` **heading?**: [`ThemeFont`](ThemeFont.md)

#### code?

> `optional` **code?**: [`ThemeFont`](ThemeFont.md)

***

### codeTheme?

> `optional` **codeTheme?**: `string`

Defined in: [index.ts:3782](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3782)

The ID of a `scope: 'code'` theme in the same package that goes with this page theme (Epic
19, 0.48.0). Used while the Code theme setting is on "Match page theme".

***

### light

> **light**: [`ThemeColors`](../type-aliases/ThemeColors.md)

Defined in: [index.ts:3783](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3783)

***

### dark

> **dark**: [`ThemeColors`](../type-aliases/ThemeColors.md)

Defined in: [index.ts:3784](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3784)
