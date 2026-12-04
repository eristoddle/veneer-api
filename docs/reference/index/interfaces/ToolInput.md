# Interface: ToolInput

Defined in: [index.ts:4086](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4086)

What a tool handler receives; the fields it declared in `context` are present.

## Properties

### selection

> **selection**: \{ `text`: `string`; `from`: `number`; `to`: `number`; \} \| `null`

Defined in: [index.ts:4088](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4088)

The selected text and its range, or null with nothing selected.

***

### more?

> `optional` **more?**: `boolean`

Defined in: [index.ts:4093](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4093)

True when the writer picked the `more` row of this tool's earlier `replace` Result: answer
with only the extra options (as one or more `groups`), not the first ones again.

***

### paragraph?

> `optional` **paragraph?**: `string`

Defined in: [index.ts:4094](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4094)

***

### section?

> `optional` **section?**: `string`

Defined in: [index.ts:4095](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4095)

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:4096](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4096)

***

### frontmatter?

> `optional` **frontmatter?**: `string`

Defined in: [index.ts:4097](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4097)

***

### document?

> `optional` **document?**: `string`

Defined in: [index.ts:4098](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4098)
