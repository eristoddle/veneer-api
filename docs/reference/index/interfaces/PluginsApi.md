# Interface: PluginsApi

Defined in: [index.ts:5917](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5917)

What is installed, read-only (Epic 35). Added in 0.60.0.

## Methods

### list()

> **list**(): `Promise`\<[`PluginSummary`](PluginSummary.md)[]\>

Defined in: [index.ts:5928](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5928)

Lists every plugin and theme the app knows about, core and built-in ones included, with
counts of what each contributes. It holds no code and no files. Added in 0.60.0.

#### Returns

`Promise`\<[`PluginSummary`](PluginSummary.md)[]\>

#### Example

```ts
const plugins = await api.plugins.list()
const taken = plugins.some((plugin) => plugin.id === 'my-plugin')
```

***

### manifest()

> **manifest**(`id`): `Promise`\<[`PluginManifest`](PluginManifest.md)\>

Defined in: [index.ts:5939](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5939)

The validated manifest of one plugin or theme, for copying a real pattern or checking what
commands exist. Rejects `plugin/unknown-plugin` for an ID nothing has. Added in 0.60.0.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<[`PluginManifest`](PluginManifest.md)\>

#### Example

```ts
const manifest = await api.plugins.manifest('word-count')
console.log(manifest.contributes.commands?.length)
```
