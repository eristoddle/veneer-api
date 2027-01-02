# Type Alias: SettingsShows

> **SettingsShows** = \{ `secret`: `string`; \} \| \{ `signIn`: `string`; \} \| \{ `folders`: `true`; \} \| \{ `projectData`: `string`; `field?`: `string`; \}

Defined in: [index.ts:2210](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2210)

What a Settings button's command sets (see `CommandContribution.shows`). Added in 0.111.0.

## Example

```ts
const shows: SettingsShows = { projectData: 'images.style', field: 'text' }
```
