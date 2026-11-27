# Interface: ToolInput

Defined in: index.ts:4059

What a tool handler receives; the fields it declared in `context` are present.

## Properties

### selection

> **selection**: \{ `text`: `string`; `from`: `number`; `to`: `number`; \} \| `null`

Defined in: index.ts:4061

The selected text and its range, or null with nothing selected.

***

### more?

> `optional` **more?**: `boolean`

Defined in: index.ts:4066

True when the writer picked the `more` row of this tool's earlier `replace` Result: answer
with only the extra options (as one or more `groups`), not the first ones again.

***

### paragraph?

> `optional` **paragraph?**: `string`

Defined in: index.ts:4067

***

### section?

> `optional` **section?**: `string`

Defined in: index.ts:4068

***

### title?

> `optional` **title?**: `string`

Defined in: index.ts:4069

***

### frontmatter?

> `optional` **frontmatter?**: `string`

Defined in: index.ts:4070

***

### document?

> `optional` **document?**: `string`

Defined in: index.ts:4071
