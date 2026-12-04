# Interface: ProjectSummaryContribution

Defined in: [index.ts:9041](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9041)

One summary a plugin offers: which project types it summarizes. The handler is attached with
`api.projects.registerSummary`. Added in 0.91.0.

## Example

```ts
// manifest.json: { "contributes": { "projectSummaries": [{ "id": "my-plugin:summary", "projectType": "my-plugin/notes" }] } }
const summary: ProjectSummaryContribution = { id: 'my-plugin:summary', projectType: 'my-plugin/notes' }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9043](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9043)

`<pluginId>:<name>`.

***

### projectType

> **projectType**: `string` \| `string`[]

Defined in: [index.ts:9045](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9045)

The project type id (or several) this summary is for; a project whose type extends it is included.
