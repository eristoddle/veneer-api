# Function: cleanStatus()

> **cleanStatus**(`text`): `string`

Defined in: [index.ts:4628](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L4628)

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
