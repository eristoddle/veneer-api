# Interface: SourcePickOptions

Defined in: [index.ts:7485](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7485)

Options for `api.sources.pickFolder` (0.108.0).

## Properties

### scope?

> `optional` **scope?**: `"project"` \| `"user"`

Defined in: [index.ts:7491](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7491)

`user` (the default) grants the folder to every project. `project` lists it in the open
project's `.veneer/sources.json`, so it travels with the project folder; it needs an open
project (`sources/no-project` otherwise).
