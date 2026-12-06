# Interface: ContextApi

Defined in: [index.ts:6817](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6817)

Adds text to the selection box's and the chat's model calls (0.84.0). The manifest declares
`contributes.contextProviders`; the kernel asks the provider on every run, heads its block with
the plugin's name, shows a chip the writer can use to change it or turn it off, and puts the
block after the writer's rules (where the two disagree, the rules win).

## Methods

### provide()

> **provide**(`id`, `provider`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6829](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6829)

Attach the provider for a declared ID. Rejects `plugin/undeclared-contribution` for an
undeclared ID. The provider stops being asked when you dispose the returned subscription or
the plugin is unloaded.

#### Parameters

##### id

`string`

##### provider

[`ContextProvider`](ContextProvider.md)

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.context.provide('my-plugin:voice', {
  resolve: () => ({ label: 'Plain', text: 'Write in short, plain sentences.' })
})
```

***

### files()

> **files**(`id`, `request`): `Promise`\<[`ContextFile`](ContextFile.md)[]\>

Defined in: [index.ts:6839](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6839)

The files the provider declared, nearest folder first. Only declared names are read; a
subfolder's files only when the writer allowed that folder; each file up to 64 KB.

#### Parameters

##### id

`string`

##### request

[`ContextFilesRequest`](ContextFilesRequest.md)

#### Returns

`Promise`\<[`ContextFile`](ContextFile.md)[]\>

#### Example

```ts
const found = await api.context.files('my-plugin:voice', { path: 'drafts/a/post.md' })
const nearest = found[0]?.text
```
