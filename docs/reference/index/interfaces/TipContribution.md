# Interface: TipContribution

Defined in: [index.ts:6932](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6932)

One `contributes.tips` entry (Story 114.1, AD-5): a one-sentence tip about a small thing a
writer would not find alone. `id` is `<pluginId>:<name>`; `text` is one plain sentence (up to
200 characters, one line); `command` names the command that does or shows it (a button beside
the tip runs it); `setting` names the setting the tip depends on (the tip says so when it is
off, with a button that opens the setting); `projectType` limits the tip to those project
types, like other contributions. A `command` or `setting` that carries this plugin's own id
must be declared in the same manifest. Added in 0.99.0.

## Example

```ts
// manifest.json: "contributes": { "tips": [{ "id": "my-plugin:edge", "text": "Move the pointer to the left edge and the sidebar slides out." }] }
const tip: TipContribution = { id: 'my-plugin:edge', text: 'Move the pointer to the left edge and the sidebar slides out.' }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6933](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6933)

***

### text

> **text**: `string`

Defined in: [index.ts:6934](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6934)

***

### command?

> `optional` **command?**: `string`

Defined in: [index.ts:6935](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6935)

***

### setting?

> `optional` **setting?**: `string`

Defined in: [index.ts:6936](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6936)

***

### projectType?

> `optional` **projectType?**: `string` \| `string`[]

Defined in: [index.ts:6937](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6937)
