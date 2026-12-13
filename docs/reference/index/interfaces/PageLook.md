# Interface: PageLook

Defined in: [index.ts:8278](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8278)

A look for the page set with `api.workspace.setPageLook` (Story 28.3).

## Properties

### font?

> `optional` **font?**: `string`

Defined in: [index.ts:8280](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8280)

A family from this plugin's `contributes.fonts`; applies to the page's body text only.

***

### tint?

> `optional` **tint?**: `string`

Defined in: [index.ts:8282](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8282)

A color blended over the page at a fixed 12%, so text contrast stays the theme's.

***

### transitionMs?

> `optional` **transitionMs?**: `number`

Defined in: [index.ts:8284](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8284)

How long the tint takes to change, in milliseconds (0 to 20000, default 0).
