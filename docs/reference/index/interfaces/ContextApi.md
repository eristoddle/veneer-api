# Interface: ContextApi

Defined in: [index.ts:6513](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6513)

Adds text to the selection box's and the chat's model calls (0.84.0). The manifest declares
`contributes.contextProviders`; the kernel asks the provider on every run, heads its block with
the plugin's name, shows a chip the writer can use to change it or turn it off, and puts the
block after the writer's rules (where the two disagree, the rules win).

## Methods

### provide()

> **provide**(`id`, `provider`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6525](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6525)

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

Defined in: [index.ts:6535](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6535)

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
