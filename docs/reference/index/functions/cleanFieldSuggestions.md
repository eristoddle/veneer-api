# Function: cleanFieldSuggestions()

> **cleanFieldSuggestions**(`values`): `string`[]

Defined in: [index.ts:703](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L703)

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
