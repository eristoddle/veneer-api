# Interface: PageLook

Defined in: [index.ts:7753](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7753)

A look for the page set with `api.workspace.setPageLook` (Story 28.3).

## Properties

### font?

> `optional` **font?**: `string`

Defined in: [index.ts:7755](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7755)

A family from this plugin's `contributes.fonts`; applies to the page's body text only.

***

### tint?

> `optional` **tint?**: `string`

Defined in: [index.ts:7757](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7757)

A color blended over the page at a fixed 12%, so text contrast stays the theme's.

***

### transitionMs?

> `optional` **transitionMs?**: `number`

Defined in: [index.ts:7759](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L7759)

How long the tint takes to change, in milliseconds (0 to 20000, default 0).
