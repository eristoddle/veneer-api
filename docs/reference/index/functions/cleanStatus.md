# Function: cleanStatus()

> **cleanStatus**(`text`): `string`

Defined in: [index.ts:4511](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L4511)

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
