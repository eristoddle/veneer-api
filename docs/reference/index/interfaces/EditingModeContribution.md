# Interface: EditingModeContribution

Defined in: [index.ts:2080](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2080)

An editing mode contribution (FR-12, AD-7): a way of drawing the same file text, such as live
preview. `id` is the full contribution ID, `<pluginId>:<name>`; `title` is what the View menu
shows. The plugin attaches the mode's extension set with `api.editor.registerMode`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2081](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2081)

***

### title

> **title**: `string`

Defined in: [index.ts:2082](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2082)

***

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:2093](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2093)

File extensions (lowercase, no dot, 1 to 4, each also declared in the plugin's
`documentTypes`) this mode draws. A mode with `extensions` applies automatically while a file
of that type is open, is never listed in the View menu, and never applies to any other file.
Without it, the mode is a choice for markdown documents. Added in 0.69.0.

#### Example

```ts
// manifest.json: { "contributes": { "editingModes": [{ "id": "script:screenplay", "title": "Screenplay", "extensions": ["fountain"] }] } }
const mode: EditingModeContribution = { id: 'script:screenplay', title: 'Screenplay', extensions: ['fountain'] }
```
