# Interface: ProjectSummaryContribution

Defined in: [index.ts:9233](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9233)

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

Defined in: [index.ts:9235](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9235)

`<pluginId>:<name>`.

***

### projectType

> **projectType**: `string` \| `string`[]

Defined in: [index.ts:9237](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9237)

The project type id (or several) this summary is for; a project whose type extends it is included.
