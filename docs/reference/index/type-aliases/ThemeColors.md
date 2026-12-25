# Type Alias: ThemeColors

> **ThemeColors** = `Partial`\<`Record`\<[`ColorToken`](ColorToken.md), `string`\>\> & `object`

Defined in: [index.ts:4057](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4057)

One mode of a theme: the tokens it changes, each a CSS color (`#RRGGBB` or `rgba(...)`). A theme
may also set a plugin's own token by its variable name, `--vnp-<pluginId>-<token>` (Story 8.4).
