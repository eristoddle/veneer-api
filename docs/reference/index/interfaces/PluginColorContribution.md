# Interface: PluginColorContribution

Defined in: [index.ts:3868](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3868)

A color token a plugin adds (FR-57). `id` is lowercase-hyphen; the variable is
`--vnp-<pluginId>-<id>`. `light` and `dark` are its defaults: in dark mode, a theme that doesn't
mention the token gets `dark`, and a theme that sets it overrides these. Use it in a raw-DOM view
(`var(--vnp-my-plugin-bar)`); the plugin never handles a theme switch.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3869](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3869)

***

### light

> **light**: `string`

Defined in: [index.ts:3870](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3870)

***

### dark

> **dark**: `string`

Defined in: [index.ts:3871](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3871)
