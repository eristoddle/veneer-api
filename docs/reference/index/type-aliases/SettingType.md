# Type Alias: SettingType

> **SettingType** = `"boolean"` \| `"string"` \| `"number"` \| `"enum"` \| `"folder"`

Defined in: [index.ts:2285](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2285)

The control the kernel draws for a setting (FR-44, AD-4): `boolean` a switch, `string` and
`number` a text field (written on blur or Enter), `enum` a menu of `options`, `folder` the
path plus a "Choose…" button that opens the native folder picker.
