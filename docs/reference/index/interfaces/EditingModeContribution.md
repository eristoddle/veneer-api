# Interface: EditingModeContribution

Defined in: [index.ts:2341](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2341)

An editing mode contribution (FR-12, AD-7): a way of drawing the same file text, such as live
preview. `id` is the full contribution ID, `<pluginId>:<name>`; `title` is what the View menu
shows. The plugin attaches the mode's extension set with `api.editor.registerMode`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2342](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2342)

***

### title

> **title**: `string`

Defined in: [index.ts:2343](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2343)

***

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:2354](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2354)

File extensions (lowercase, no dot, 1 to 4, each also declared in the plugin's
`documentTypes`) this mode draws. A mode with `extensions` applies automatically while a file
of that type is open, is never listed in the View menu, and never applies to any other file.
Without it, the mode is a choice for markdown documents. Added in 0.69.0.

#### Example

```ts
// manifest.json: { "contributes": { "editingModes": [{ "id": "script:screenplay", "title": "Screenplay", "extensions": ["fountain"] }] } }
const mode: EditingModeContribution = { id: 'script:screenplay', title: 'Screenplay', extensions: ['fountain'] }
```
