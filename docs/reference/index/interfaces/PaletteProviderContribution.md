# Interface: PaletteProviderContribution

Defined in: [index.ts:3417](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3417)

A palette provider contribution (FR-9, UX-DR15, AD-5): items listed when the writer deletes
the `>` (files mode). `id` is `<pluginId>:<name>`; `title` names it.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3418](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3418)

***

### title

> **title**: `string`

Defined in: [index.ts:3419](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3419)

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:3421](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3421)

True when this feature needs an AI model; hidden while AI features are off.
