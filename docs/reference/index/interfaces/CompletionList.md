# Interface: CompletionList

Defined in: [index.ts:5214](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5214)

The completion list a handler returns (Story 53.4, AD-4): `from` to the caret is the text the
writer has typed, and choosing a row replaces it. The kernel draws the list as a popup under
the caret, never as gray text in the line. Return `null` for no popup.

## Properties

### from

> **from**: `number`

Defined in: [index.ts:5215](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5215)

***

### options

> **options**: [`CompletionOption`](CompletionOption.md)[]

Defined in: [index.ts:5216](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5216)
