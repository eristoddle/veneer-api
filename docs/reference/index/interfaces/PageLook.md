# Interface: PageLook

Defined in: [index.ts:7637](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7637)

A look for the page set with `api.workspace.setPageLook` (Story 28.3).

## Properties

### font?

> `optional` **font?**: `string`

Defined in: [index.ts:7639](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7639)

A family from this plugin's `contributes.fonts`; applies to the page's body text only.

***

### tint?

> `optional` **tint?**: `string`

Defined in: [index.ts:7641](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7641)

A color blended over the page at a fixed 12%, so text contrast stays the theme's.

***

### transitionMs?

> `optional` **transitionMs?**: `number`

Defined in: [index.ts:7643](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7643)

How long the tint takes to change, in milliseconds (0 to 20000, default 0).
