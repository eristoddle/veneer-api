# Interface: PrompterBlock

Defined in: [index.ts:3109](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3109)

One stretch of a teleprompter script (`PrompterView.blocks`). Added in 0.86.0.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3111](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3111)

Unique within the view.

***

### text

> **text**: `string`

Defined in: [index.ts:3113](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3113)

The words to read, as plain text (no markdown).

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3115](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3115)

A quiet line above the block, such as a section title or a speaker's name.
