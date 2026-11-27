# Interface: PageLook

Defined in: index.ts:7735

A look for the page set with `api.workspace.setPageLook` (Story 28.3).

## Properties

### font?

> `optional` **font?**: `string`

Defined in: index.ts:7737

A family from this plugin's `contributes.fonts`; applies to the page's body text only.

***

### tint?

> `optional` **tint?**: `string`

Defined in: index.ts:7739

A color blended over the page at a fixed 12%, so text contrast stays the theme's.

***

### transitionMs?

> `optional` **transitionMs?**: `number`

Defined in: index.ts:7741

How long the tint takes to change, in milliseconds (0 to 20000, default 0).
