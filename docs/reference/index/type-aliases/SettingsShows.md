# Type Alias: SettingsShows

> **SettingsShows** = \{ `secret`: `string`; \} \| \{ `signIn`: `string`; \} \| \{ `folders`: `true`; \} \| \{ `projectData`: `string`; `field?`: `string`; \}

Defined in: [index.ts:2210](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2210)

What a Settings button's command sets (see `CommandContribution.shows`). Added in 0.111.0.

## Example

```ts
const shows: SettingsShows = { projectData: 'images.style', field: 'text' }
```
