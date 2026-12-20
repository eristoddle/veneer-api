# Interface: SettingContribution

Defined in: [index.ts:2378](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2378)

A setting contribution (FR-44, AD-5). `id` is the full contribution ID, `<pluginId>:<name>`.
The kernel draws the control from this declaration alone; plugins never draw settings UI.
`default` must match `type` (an `enum` default is one of `options`; a `folder` default is a
path, or `''` for none).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2379](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2379)

***

### type

> **type**: [`SettingType`](../type-aliases/SettingType.md)

Defined in: [index.ts:2380](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2380)

***

### default

> **default**: [`SettingValue`](../type-aliases/SettingValue.md)

Defined in: [index.ts:2381](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2381)

***

### label

> **label**: `string`

Defined in: [index.ts:2382](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2382)

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:2383](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2383)

***

### category?

> `optional` **category?**: `string`

Defined in: [index.ts:2389](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2389)

A page of this plugin's settings in the Settings sidebar, such as `Appearance`. Settings with
the same category (up to 40 characters) share a page, listed under the plugin's name; settings
with none stay on the plugin's own page. Optional, and a plugin with few settings can skip it.

***

### scope

> **scope**: [`SettingScope`](../type-aliases/SettingScope.md)

Defined in: [index.ts:2390](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2390)

***

### options?

> `optional` **options?**: [`SettingOption`](SettingOption.md)[]

Defined in: [index.ts:2392](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2392)

Required for `enum`, and only allowed there.

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:2394](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2394)

True when this feature needs an AI model; hidden while AI features are off.

***

### macOnly?

> `optional` **macOnly?**: `boolean`

Defined in: [index.ts:2396](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2396)

Shown only on macOS (Story 17.8): for a setting about a macOS feature.

***

### projectType?

> `optional` **projectType?**: `string` \| `string`[]

Defined in: [index.ts:2409](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2409)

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
