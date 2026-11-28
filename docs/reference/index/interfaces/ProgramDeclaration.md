# Interface: ProgramDeclaration

Defined in: [index.ts:3996](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3996)

One program a plugin declares in its manifest (see `PluginManifest.programs`). Added in 0.68.0.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:3998](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3998)

A bare program name: lowercase letters, digits, `.`, `_`, `-`; no path.

***

### reason

> **reason**: `string`

Defined in: [index.ts:4000](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4000)

One sentence (1 to 120 characters) saying why the plugin runs it.
