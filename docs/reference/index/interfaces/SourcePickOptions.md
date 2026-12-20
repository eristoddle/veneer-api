# Interface: SourcePickOptions

Defined in: [index.ts:7164](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7164)

Options for `api.sources.pickFolder` (0.108.0).

## Properties

### scope?

> `optional` **scope?**: `"project"` \| `"user"`

Defined in: [index.ts:7170](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7170)

`user` (the default) grants the folder to every project. `project` lists it in the open
project's `.veneer/sources.json`, so it travels with the project folder; it needs an open
project (`sources/no-project` otherwise).
