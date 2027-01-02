# Interface: ProgramDeclaration

Defined in: [index.ts:4492](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L4492)

One program a plugin declares in its manifest (see `PluginManifest.programs`). Added in 0.68.0.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:4494](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L4494)

A bare program name: lowercase letters, digits, `.`, `_`, `-`; no path.

***

### reason

> **reason**: `string`

Defined in: [index.ts:4496](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L4496)

One sentence (1 to 120 characters) saying why the plugin runs it.
