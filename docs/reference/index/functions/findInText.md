# Function: findInText()

> **findInText**(`text`, `query`, `max?`): [`SearchMatch`](../interfaces/SearchMatch.md)[]

Defined in: [index.ts:375](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L375)

Project search's matching (FR-59), the same as the editor's find: case-insensitive, literal,
non-overlapping substrings over the whole text, frontmatter included. Returns at most `max`
hits with snippets (see `SearchMatch`). `text` must already use `\n` line endings.

## Parameters

### text

`string`

### query

`string`

### max?

`number` = `MAX_SEARCH_MATCHES`

## Returns

[`SearchMatch`](../interfaces/SearchMatch.md)[]

## Example

```ts
const hits = findInText('A dark and stormy night.', 'stormy')
console.log(hits[0].snippet)
```
