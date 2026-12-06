# Interface: PrompterBlock

Defined in: [index.ts:3030](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3030)

One stretch of a teleprompter script (`PrompterView.blocks`). Added in 0.86.0.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3032](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3032)

Unique within the view.

***

### text

> **text**: `string`

Defined in: [index.ts:3034](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3034)

The words to read, as plain text (no markdown).

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3036](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3036)

A quiet line above the block, such as a section title or a speaker's name.
