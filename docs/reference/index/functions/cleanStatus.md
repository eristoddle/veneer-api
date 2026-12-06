# Function: cleanStatus()

> **cleanStatus**(`text`): `string`

Defined in: [index.ts:4712](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4712)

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
