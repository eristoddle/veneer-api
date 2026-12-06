# Interface: ProjectSearchOptions

Defined in: [index.ts:9493](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9493)

Options for `api.projects.search` (0.95.0).

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:9495](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9495)

Fewer matches than `MAX_PROJECT_SEARCH_MATCHES`; never more.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:9497](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9497)

Aborting it ends the search; the call rejects `projects/canceled`.
