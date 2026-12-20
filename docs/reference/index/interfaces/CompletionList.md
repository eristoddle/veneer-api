# Interface: CompletionList

Defined in: [index.ts:5092](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L5092)

The completion list a handler returns (Story 53.4, AD-4): `from` to the caret is the text the
writer has typed, and choosing a row replaces it. The kernel draws the list as a popup under
the caret, never as gray text in the line. Return `null` for no popup.

## Properties

### from

> **from**: `number`

Defined in: [index.ts:5093](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L5093)

***

### options

> **options**: [`CompletionOption`](CompletionOption.md)[]

Defined in: [index.ts:5094](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L5094)
