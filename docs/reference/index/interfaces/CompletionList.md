# Interface: CompletionList

Defined in: [index.ts:5369](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5369)

The completion list a handler returns (Story 53.4, AD-4): `from` to the caret is the text the
writer has typed, and choosing a row replaces it. The kernel draws the list as a popup under
the caret, never as gray text in the line. Return `null` for no popup.

## Properties

### from

> **from**: `number`

Defined in: [index.ts:5370](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5370)

***

### options

> **options**: [`CompletionOption`](CompletionOption.md)[]

Defined in: [index.ts:5371](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5371)
