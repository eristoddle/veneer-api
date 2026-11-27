# Interface: WorkspaceState

Defined in: index.ts:252

What is open now (FR-10, AD-14).

## Properties

### project

> **project**: [`WorkspaceProject`](WorkspaceProject.md) \| `null`

Defined in: index.ts:254

The open project or loose file's folder, or null before anything opened.

***

### document

> **document**: `string` \| `null`

Defined in: index.ts:256

The open document's API path, or null (none, or the untitled page before its first save).
