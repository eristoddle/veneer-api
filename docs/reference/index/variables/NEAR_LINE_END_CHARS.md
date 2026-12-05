# Variable: NEAR\_LINE\_END\_CHARS

> `const` **NEAR\_LINE\_END\_CHARS**: `8` = `8`

Defined in: [index.ts:8039](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8039)

How many character widths from the right edge of the text column the caret may sit for
`TypingDetail.nearLineEnd` to be true (Story 48.4, 0.65.0): where a typewriter's bell rings.

## Example

```ts
// The host decides; a plugin only reads the flag. This is the distance it uses.
const margin = NEAR_LINE_END_CHARS * 10 // pixels, for a 10px-wide character
```
