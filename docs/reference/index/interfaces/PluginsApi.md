# Interface: PluginsApi

Defined in: [index.ts:6041](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6041)

What is installed, read-only (Epic 35). Added in 0.60.0.

## Methods

### list()

> **list**(): `Promise`\<[`PluginSummary`](PluginSummary.md)[]\>

Defined in: [index.ts:6052](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6052)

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

Defined in: [index.ts:6063](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6063)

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
