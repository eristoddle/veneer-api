# Interface: ProjectSearchOptions

Defined in: [index.ts:9587](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9587)

Options for `api.projects.search` (0.95.0).

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:9589](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9589)

Fewer matches than `MAX_PROJECT_SEARCH_MATCHES`; never more.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:9591](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9591)

Aborting it ends the search; the call rejects `projects/canceled`.
