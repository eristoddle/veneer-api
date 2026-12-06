# Interface: ProgramsApi

Defined in: [index.ts:6472](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6472)

Programs the writer has installed (Epic 51). Added in 0.68.0.

## Methods

### available()

> **available**(`name`): `Promise`\<[`ProgramAvailability`](ProgramAvailability.md)\>

Defined in: [index.ts:6483](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6483)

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

Defined in: [index.ts:6495](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6495)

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
