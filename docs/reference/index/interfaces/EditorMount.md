# Interface: EditorMount

Defined in: [index.ts:4280](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4280)

The surface the kernel hands the editor: a raw DOM element (AD-4's escape hatch). The editor
fills it and scrolls itself; the kernel never touches what it draws.

## Properties

### parent

> **parent**: `HTMLElement`

Defined in: [index.ts:4281](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4281)
