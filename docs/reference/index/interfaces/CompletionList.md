# Interface: CompletionList

Defined in: index.ts:4815

The completion list a handler returns (Story 53.4, AD-4): `from` to the caret is the text the
writer has typed, and choosing a row replaces it. The kernel draws the list as a popup under
the caret, never as gray text in the line. Return `null` for no popup.

## Properties

### from

> **from**: `number`

Defined in: index.ts:4816

***

### options

> **options**: [`CompletionOption`](CompletionOption.md)[]

Defined in: index.ts:4817
