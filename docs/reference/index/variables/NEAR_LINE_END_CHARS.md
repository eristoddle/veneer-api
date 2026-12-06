# Variable: NEAR\_LINE\_END\_CHARS

> `const` **NEAR\_LINE\_END\_CHARS**: `8` = `8`

Defined in: [index.ts:8157](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8157)

How many character widths from the right edge of the text column the caret may sit for
`TypingDetail.nearLineEnd` to be true (Story 48.4, 0.65.0): where a typewriter's bell rings.

## Example

```ts
// The host decides; a plugin only reads the flag. This is the distance it uses.
const margin = NEAR_LINE_END_CHARS * 10 // pixels, for a 10px-wide character
```
