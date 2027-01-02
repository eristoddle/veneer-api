# Interface: ProjectSearchOptions

Defined in: [index.ts:10123](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10123)

Options for `api.projects.search` (0.95.0).

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:10125](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10125)

Fewer matches than `MAX_PROJECT_SEARCH_MATCHES`; never more.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:10127](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10127)

Aborting it ends the search; the call rejects `projects/canceled`.
