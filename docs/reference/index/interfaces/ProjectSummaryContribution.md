# Interface: ProjectSummaryContribution

Defined in: [index.ts:9210](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9210)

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

Defined in: [index.ts:9212](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9212)

`<pluginId>:<name>`.

***

### projectType

> **projectType**: `string` \| `string`[]

Defined in: [index.ts:9214](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9214)

The project type id (or several) this summary is for; a project whose type extends it is included.
