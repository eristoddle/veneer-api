# Interface: ProjectSearchOptions

Defined in: [index.ts:9647](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9647)

Options for `api.projects.search` (0.95.0).

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:9649](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9649)

Fewer matches than `MAX_PROJECT_SEARCH_MATCHES`; never more.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:9651](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9651)

Aborting it ends the search; the call rejects `projects/canceled`.
