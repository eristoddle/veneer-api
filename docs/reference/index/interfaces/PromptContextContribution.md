# Interface: PromptContextContribution

Defined in: [index.ts:6554](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6554)

`contributes.promptContext` (Epic 46.3, AD-5): the project type whose open projects get this
plugin's context in the selection box. `projectType` is a full type ID (`<pluginId>/<typeId>`),
which the open project's type must be or extend. Example:
`"promptContext": { "projectType": "fiction/novel" }`.

## Properties

### projectType

> **projectType**: `string`

Defined in: [index.ts:6555](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6555)
