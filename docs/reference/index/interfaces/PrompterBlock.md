# Interface: PrompterBlock

Defined in: [index.ts:3039](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3039)

One stretch of a teleprompter script (`PrompterView.blocks`). Added in 0.86.0.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3041](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3041)

Unique within the view.

***

### text

> **text**: `string`

Defined in: [index.ts:3043](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3043)

The words to read, as plain text (no markdown).

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3045](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3045)

A quiet line above the block, such as a section title or a speaker's name.
