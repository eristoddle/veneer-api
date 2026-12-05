# Interface: CompletionList

Defined in: [index.ts:4901](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4901)

The completion list a handler returns (Story 53.4, AD-4): `from` to the caret is the text the
writer has typed, and choosing a row replaces it. The kernel draws the list as a popup under
the caret, never as gray text in the line. Return `null` for no popup.

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4902](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4902)

***

### options

> **options**: [`CompletionOption`](CompletionOption.md)[]

Defined in: [index.ts:4903](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4903)
