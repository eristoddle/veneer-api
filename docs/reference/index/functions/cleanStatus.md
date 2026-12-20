# Function: cleanStatus()

> **cleanStatus**(`text`): `string`

Defined in: [index.ts:4855](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L4855)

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
