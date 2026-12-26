# Interface: PromptContextContribution

Defined in: [index.ts:7088](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7088)

`contributes.promptContext` (Epic 46.3, AD-5): the project type whose open projects get this
plugin's context in the selection box. `projectType` is a full type ID (`<pluginId>/<typeId>`),
which the open project's type must be or extend. Example:
`"promptContext": { "projectType": "fiction/novel" }`.

## Properties

### projectType

> **projectType**: `string`

Defined in: [index.ts:7089](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7089)
