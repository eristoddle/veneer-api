# Interface: ProgramDeclaration

Defined in: [index.ts:4491](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L4491)

One program a plugin declares in its manifest (see `PluginManifest.programs`). Added in 0.68.0.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:4493](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L4493)

A bare program name: lowercase letters, digits, `.`, `_`, `-`; no path.

***

### reason

> **reason**: `string`

Defined in: [index.ts:4495](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L4495)

One sentence (1 to 120 characters) saying why the plugin runs it.
