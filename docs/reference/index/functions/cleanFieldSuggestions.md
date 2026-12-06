# Function: cleanFieldSuggestions()

> **cleanFieldSuggestions**(`values`): `string`[]

Defined in: [index.ts:703](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L703)

Checks and cleans a list for `api.workspace.setFieldSuggestions`: each value trimmed, empty and
repeated ones dropped, in order. Throws `workspace/bad-suggestions` when `values` is not a list
of strings, has more than `MAX_FIELD_SUGGESTIONS` left, or a value is longer than
`MAX_FIELD_SUGGESTION_LENGTH` characters. Pure. Added in 0.68.0.

## Parameters

### values

`unknown`

## Returns

`string`[]

## Example

```ts
const clean = cleanFieldSuggestions(['writing', ' writing ', 'craft', ''])
console.log(clean) // ['writing', 'craft']
```
