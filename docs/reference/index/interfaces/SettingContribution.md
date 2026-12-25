# Interface: SettingContribution

Defined in: [index.ts:2480](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2480)

A setting contribution (FR-44, AD-5). `id` is the full contribution ID, `<pluginId>:<name>`.
The kernel draws the control from this declaration alone; plugins never draw settings UI.
`default` must match `type` (an `enum` default is one of `options`; a `folder` default is a
path, or `''` for none).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2481](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2481)

***

### type

> **type**: [`SettingType`](../type-aliases/SettingType.md)

Defined in: [index.ts:2482](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2482)

***

### default

> **default**: [`SettingValue`](../type-aliases/SettingValue.md)

Defined in: [index.ts:2483](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2483)

***

### label

> **label**: `string`

Defined in: [index.ts:2484](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2484)

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:2485](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2485)

***

### category?

> `optional` **category?**: `string`

Defined in: [index.ts:2491](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2491)

A page of this plugin's settings in the Settings sidebar, such as `Appearance`. Settings with
the same category (up to 40 characters) share a page, listed under the plugin's name; settings
with none stay on the plugin's own page. Optional, and a plugin with few settings can skip it.

***

### scope

> **scope**: [`SettingScope`](../type-aliases/SettingScope.md)

Defined in: [index.ts:2492](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2492)

***

### options?

> `optional` **options?**: [`SettingOption`](SettingOption.md)[]

Defined in: [index.ts:2494](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2494)

Required for `enum`, and only allowed there.

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:2496](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2496)

True when this feature needs an AI model; hidden while AI features are off.

***

### macOnly?

> `optional` **macOnly?**: `boolean`

Defined in: [index.ts:2498](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2498)

Shown only on macOS (Story 17.8): for a setting about a macOS feature.

***

### projectType?

> `optional` **projectType?**: `string` \| `string`[]

Defined in: [index.ts:2511](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L2511)

Shown at the Project level of Settings only while the open project's type, or a type it
extends, is one of these: a project type ID such as `screenplay/screenplay`, or a list of 1 to
8. A page left with no setting is hidden, and search follows the same rule. The User level
still lists the setting, so a default can be set before such a project is opened. Without it
the setting shows in every project. Same meaning as `CommandContribution.projectType`. Added
in 0.101.0.

#### Example

```ts
// manifest.json: { "id": "notes:rhyme-scheme", "type": "string", "default": "ABAB", "label": "Rhyme scheme", "scope": "both", "projectType": ["verse/poetry", "verse/lyrics"] }
const setting: Pick<SettingContribution, 'id' | 'projectType'> = { id: 'notes:rhyme-scheme', projectType: ['verse/poetry', 'verse/lyrics'] }
```
