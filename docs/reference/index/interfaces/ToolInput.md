# Interface: ToolInput

Defined in: [index.ts:4059](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4059)

What a tool handler receives; the fields it declared in `context` are present.

## Properties

### selection

> **selection**: \{ `text`: `string`; `from`: `number`; `to`: `number`; \} \| `null`

Defined in: [index.ts:4061](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4061)

The selected text and its range, or null with nothing selected.

***

### more?

> `optional` **more?**: `boolean`

Defined in: [index.ts:4066](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4066)

True when the writer picked the `more` row of this tool's earlier `replace` Result: answer
with only the extra options (as one or more `groups`), not the first ones again.

***

### paragraph?

> `optional` **paragraph?**: `string`

Defined in: [index.ts:4067](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4067)

***

### section?

> `optional` **section?**: `string`

Defined in: [index.ts:4068](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4068)

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:4069](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4069)

***

### frontmatter?

> `optional` **frontmatter?**: `string`

Defined in: [index.ts:4070](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4070)

***

### document?

> `optional` **document?**: `string`

Defined in: [index.ts:4071](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4071)
