# Interface: ProjectSearchOptions

Defined in: [index.ts:9750](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9750)

Options for `api.projects.search` (0.95.0).

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:9752](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9752)

Fewer matches than `MAX_PROJECT_SEARCH_MATCHES`; never more.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:9754](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9754)

Aborting it ends the search; the call rejects `projects/canceled`.
