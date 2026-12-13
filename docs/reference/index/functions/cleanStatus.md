# Function: cleanStatus()

> **cleanStatus**(`text`): `string`

Defined in: [index.ts:4849](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L4849)

Cleans the text handed to `api.editor.setStatus`: one line, at most `MAX_STATUS_LENGTH` characters.

## Parameters

### text

`string` \| `null` \| `undefined`

## Returns

`string`

## Example

```ts
console.log(cleanStatus('Page 3\nof 90')) // 'Page 3 of 90'
console.log(cleanStatus(null) === '') // true
```
