# Interface: PrompterBlock

Defined in: [index.ts:3211](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3211)

One stretch of a teleprompter script (`PrompterView.blocks`). Added in 0.86.0.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3213](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3213)

Unique within the view.

***

### text

> **text**: `string`

Defined in: [index.ts:3215](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3215)

The words to read, as plain text (no markdown).

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3217](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L3217)

A quiet line above the block, such as a section title or a speaker's name.
