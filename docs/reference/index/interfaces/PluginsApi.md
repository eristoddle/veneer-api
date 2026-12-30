# Interface: PluginsApi

Defined in: [index.ts:6589](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L6589)

What is installed, read-only (Epic 35). Added in 0.60.0.

## Methods

### list()

> **list**(): `Promise`\<[`PluginSummary`](PluginSummary.md)[]\>

Defined in: [index.ts:6600](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L6600)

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

Defined in: [index.ts:6611](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L6611)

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
