# Variable: NEAR\_LINE\_END\_CHARS

> `const` **NEAR\_LINE\_END\_CHARS**: `8` = `8`

Defined in: [index.ts:8300](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8300)

How many character widths from the right edge of the text column the caret may sit for
`TypingDetail.nearLineEnd` to be true (Story 48.4, 0.65.0): where a typewriter's bell rings.

## Example

```ts
// The host decides; a plugin only reads the flag. This is the distance it uses.
const margin = NEAR_LINE_END_CHARS * 10 // pixels, for a 10px-wide character
```
