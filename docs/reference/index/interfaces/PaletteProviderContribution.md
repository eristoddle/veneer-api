# Interface: PaletteProviderContribution

Defined in: [index.ts:3718](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3718)

A palette provider contribution (FR-9, UX-DR15, AD-5): items listed when the writer deletes
the `>` (files mode). `id` is `<pluginId>:<name>`; `title` names it.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3719](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3719)

***

### title

> **title**: `string`

Defined in: [index.ts:3720](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3720)

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:3722](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3722)

True when this feature needs an AI model; hidden while AI features are off.
