# Interface: PluginColorContribution

Defined in: [index.ts:3833](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3833)

A color token a plugin adds (FR-57). `id` is lowercase-hyphen; the variable is
`--vnp-<pluginId>-<id>`. `light` and `dark` are its defaults: in dark mode, a theme that doesn't
mention the token gets `dark`, and a theme that sets it overrides these. Use it in a raw-DOM view
(`var(--vnp-my-plugin-bar)`); the plugin never handles a theme switch.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3834](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3834)

***

### light

> **light**: `string`

Defined in: [index.ts:3835](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3835)

***

### dark

> **dark**: `string`

Defined in: [index.ts:3836](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3836)
