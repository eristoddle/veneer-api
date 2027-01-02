# Interface: PaletteProviderContribution

Defined in: [index.ts:3718](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3718)

A palette provider contribution (FR-9, UX-DR15, AD-5): items listed when the writer deletes
the `>` (files mode). `id` is `<pluginId>:<name>`; `title` names it.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3719](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3719)

***

### title

> **title**: `string`

Defined in: [index.ts:3720](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3720)

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:3722](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3722)

True when this feature needs an AI model; hidden while AI features are off.
