# Interface: SourcePickOptions

Defined in: [index.ts:7341](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7341)

Options for `api.sources.pickFolder` (0.108.0).

## Properties

### scope?

> `optional` **scope?**: `"project"` \| `"user"`

Defined in: [index.ts:7347](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7347)

`user` (the default) grants the folder to every project. `project` lists it in the open
project's `.veneer/sources.json`, so it travels with the project folder; it needs an open
project (`sources/no-project` otherwise).
