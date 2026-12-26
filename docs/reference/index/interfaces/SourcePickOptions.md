# Interface: SourcePickOptions

Defined in: [index.ts:7478](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7478)

Options for `api.sources.pickFolder` (0.108.0).

## Properties

### scope?

> `optional` **scope?**: `"project"` \| `"user"`

Defined in: [index.ts:7484](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7484)

`user` (the default) grants the folder to every project. `project` lists it in the open
project's `.veneer/sources.json`, so it travels with the project folder; it needs an open
project (`sources/no-project` otherwise).
