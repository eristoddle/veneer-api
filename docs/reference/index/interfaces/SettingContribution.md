# Interface: SettingContribution

Defined in: [index.ts:2305](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2305)

A setting contribution (FR-44, AD-5). `id` is the full contribution ID, `<pluginId>:<name>`.
The kernel draws the control from this declaration alone; plugins never draw settings UI.
`default` must match `type` (an `enum` default is one of `options`; a `folder` default is a
path, or `''` for none).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2306](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2306)

***

### type

> **type**: [`SettingType`](../type-aliases/SettingType.md)

Defined in: [index.ts:2307](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2307)

***

### default

> **default**: [`SettingValue`](../type-aliases/SettingValue.md)

Defined in: [index.ts:2308](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2308)

***

### label

> **label**: `string`

Defined in: [index.ts:2309](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2309)

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:2310](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2310)

***

### category?

> `optional` **category?**: `string`

Defined in: [index.ts:2316](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2316)

A page of this plugin's settings in the Settings sidebar, such as `Appearance`. Settings with
the same category (up to 40 characters) share a page, listed under the plugin's name; settings
with none stay on the plugin's own page. Optional, and a plugin with few settings can skip it.

***

### scope

> **scope**: [`SettingScope`](../type-aliases/SettingScope.md)

Defined in: [index.ts:2317](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2317)

***

### options?

> `optional` **options?**: [`SettingOption`](SettingOption.md)[]

Defined in: [index.ts:2319](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2319)

Required for `enum`, and only allowed there.

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:2321](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2321)

True when this feature needs an AI model; hidden while AI features are off.

***

### macOnly?

> `optional` **macOnly?**: `boolean`

Defined in: [index.ts:2323](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L2323)

Shown only on macOS (Story 17.8): for a setting about a macOS feature.
