# Interface: ProgramDeclaration

Defined in: [index.ts:4122](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L4122)

One program a plugin declares in its manifest (see `PluginManifest.programs`). Added in 0.68.0.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:4124](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L4124)

A bare program name: lowercase letters, digits, `.`, `_`, `-`; no path.

***

### reason

> **reason**: `string`

Defined in: [index.ts:4126](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L4126)

One sentence (1 to 120 characters) saying why the plugin runs it.
