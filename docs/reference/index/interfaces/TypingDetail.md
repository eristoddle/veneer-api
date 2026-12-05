# Interface: TypingDetail

Defined in: [index.ts:8092](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L8092)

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

Defined in: [index.ts:8099](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L8099)

True for a `char` keystroke after which the caret sits within `NEAR_LINE_END_CHARS` character
widths of the right edge of the text column on its visual line (a soft-wrapped line counts as
the line it shows on). Always false for `enter` and `delete`, and for a host that cannot
measure.
