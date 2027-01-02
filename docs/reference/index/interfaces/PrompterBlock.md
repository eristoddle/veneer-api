# Interface: PrompterBlock

Defined in: [index.ts:3340](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3340)

One stretch of a teleprompter script (`PrompterView.blocks`). Added in 0.86.0.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3342](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3342)

Unique within the view.

***

### text

> **text**: `string`

Defined in: [index.ts:3344](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3344)

The words to read, as plain text (no markdown).

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3346](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3346)

A quiet line above the block, such as a section title or a speaker's name.
