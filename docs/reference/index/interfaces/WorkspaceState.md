# Interface: WorkspaceState

Defined in: [index.ts:252](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L252)

What is open now (FR-10, AD-14).

## Properties

### project

> **project**: [`WorkspaceProject`](WorkspaceProject.md) \| `null`

Defined in: [index.ts:254](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L254)

The open project or loose file's folder, or null before anything opened.

***

### document

> **document**: `string` \| `null`

Defined in: [index.ts:256](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L256)

The open document's API path, or null (none, or the untitled page before its first save).
