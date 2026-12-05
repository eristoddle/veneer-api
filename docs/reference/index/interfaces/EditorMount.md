# Interface: EditorMount

Defined in: [index.ts:4350](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4350)

The surface the kernel hands the editor: a raw DOM element (AD-4's escape hatch). The editor
fills it and scrolls itself; the kernel never touches what it draws.

## Properties

### parent

> **parent**: `HTMLElement`

Defined in: [index.ts:4351](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4351)
