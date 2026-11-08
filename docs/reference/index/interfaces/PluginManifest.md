# Interface: PluginManifest

Defined in: [index.ts:2800](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2800)

`manifest.json` (AD-5).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2802](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2802)

Lowercase-hyphen, e.g. `word-count`.

***

### name

> **name**: `string`

Defined in: [index.ts:2804](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2804)

Display name, used in notices ("<name> failed to load: ...").

***

### version

> **version**: `string`

Defined in: [index.ts:2805](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2805)

***

### apiVersion

> **apiVersion**: `string`

Defined in: [index.ts:2807](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2807)

The API versions this plugin accepts: `^x.y.z` or an exact `x.y.z`.

***

### main?

> `optional` **main?**: `string`

Defined in: [index.ts:2814](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2814)

Entry module path, relative to the plugin folder. Bundled plugins must use `index.ts`: the
composition root (`src/renderer/plugins.ts`) globs only that file. Optional only for a
package that contributes nothing but `themes` and `colors` (Epic 19, 0.48.0): such a package
has no code and nothing runs.

***

### contributes

> **contributes**: [`PluginContributions`](../type-aliases/PluginContributions.md)

Defined in: [index.ts:2815](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2815)

***

### requiredProjectType?

> `optional` **requiredProjectType?**: `string`

Defined in: [index.ts:2822](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2822)

A project type (`<pluginId>/<typeId>`) the open project must have, or have a type that
`extends` it, for the plugin to be active (FR-38, AD-13). Elsewhere it stays inactive and
Settings says which type it needs. A loose file has no type, so such a plugin is inactive
there; a plugin without this field works everywhere.

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:2831](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2831)

One line (at most 160 characters) saying what the plugin or theme does; Settings > Plugins
and Browse show it under the name. Added in 0.58.0.

#### Example

```ts
// manifest.json: { "id": "notes", "name": "Notes", "description": "Daily notes with a calendar." }
const description: string = 'Daily notes with a calendar.'
```

***

### activationEvents?

> `optional` **activationEvents?**: `` `${string}:${string}` ``[]

Defined in: [index.ts:2833](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2833)

Events that activate the plugin before first use of a contribution.

***

### needs?

> `optional` **needs?**: `string`[]

Defined in: [index.ts:2835](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2835)

Declared capabilities. Recorded, not enforced, until Epic 6.

***

### ai?

> `optional` **ai?**: [`PluginAiLevel`](../type-aliases/PluginAiLevel.md)

Defined in: [index.ts:2842](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2842)

How much the plugin depends on an AI model. `none` has no AI contribution; `optional` has
some, which are hidden while AI features are off; `required` is useless without AI and does
not load while it is off. When absent it is derived: `optional` if any contribution sets
`usesAI`, a tool sets `needsProvider`, or the plugin bundles skills, otherwise `none`.
