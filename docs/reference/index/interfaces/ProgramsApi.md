# Interface: ProgramsApi

Defined in: [index.ts:6885](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L6885)

Programs the writer has installed (Epic 51). Added in 0.68.0.

## Methods

### available()

> **available**(`name`): `Promise`\<[`ProgramAvailability`](ProgramAvailability.md)\>

Defined in: [index.ts:6896](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L6896)

Whether a declared program is installed, where, and its version. Rejects
`plugin/undeclared-contribution` when the manifest does not declare it. Added in 0.68.0.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<[`ProgramAvailability`](ProgramAvailability.md)\>

#### Example

```ts
const git = await api.programs.available('git')
if (!git.found) api.notify({ message: 'Git is not installed.' })
```

***

### run()

> **run**(`name`, `args`, `options?`): `Promise`\<[`ProgramResult`](ProgramResult.md)\>

Defined in: [index.ts:6908](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L6908)

Runs a declared program with `args` (no shell) in the project folder and resolves with its
exit code and output. Rejects with a code from `PROGRAM_ERROR`, or
`plugin/undeclared-contribution` when the manifest does not declare it. Added in 0.68.0.

#### Parameters

##### name

`string`

##### args

`string`[]

##### options?

[`ProgramRunOptions`](ProgramRunOptions.md)

#### Returns

`Promise`\<[`ProgramResult`](ProgramResult.md)\>

#### Example

```ts
const result = await api.programs.run('git', ['rev-parse', '--abbrev-ref', 'HEAD'])
console.log(result.code === 0 ? result.stdout.trim() : result.stderr)
```
