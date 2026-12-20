# Interface: ProgramDeclaration

Defined in: [index.ts:4252](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L4252)

One program a plugin declares in its manifest (see `PluginManifest.programs`). Added in 0.68.0.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:4254](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L4254)

A bare program name: lowercase letters, digits, `.`, `_`, `-`; no path.

***

### reason

> **reason**: `string`

Defined in: [index.ts:4256](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L4256)

One sentence (1 to 120 characters) saying why the plugin runs it.
