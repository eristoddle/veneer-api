# Interface: TypingDetail

Defined in: [index.ts:7585](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7585)

What the host knows about a keystroke beyond its kind, the second argument of an
`api.editor.onTyping` listener (Story 48.4, 0.65.0). Never carries text.

## Example

```ts
// Ring a bell once per line: again only after the caret has left the line end.
let rang = false
api.editor.onTyping((kind, detail) => {
  if (kind !== 'char') return
  if (detail.nearLineEnd && !rang) api.sound.play('my-plugin:bell')
  rang = detail.nearLineEnd
})
```

## Properties

### nearLineEnd

> **nearLineEnd**: `boolean`

Defined in: [index.ts:7592](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7592)

True for a `char` keystroke after which the caret sits within `NEAR_LINE_END_CHARS` character
widths of the right edge of the text column on its visual line (a soft-wrapped line counts as
the line it shows on). Always false for `enter` and `delete`, and for a host that cannot
measure.
