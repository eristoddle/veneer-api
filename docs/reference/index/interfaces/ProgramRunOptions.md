# Interface: ProgramRunOptions

Defined in: [index.ts:6307](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6307)

Options for `api.programs.run`. Added in 0.68.0.

## Properties

### cwd?

> `optional` **cwd?**: `string`

Defined in: [index.ts:6309](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6309)

A folder inside the project, relative to the project root. Default: the project root.

***

### input?

> `optional` **input?**: `string`

Defined in: [index.ts:6311](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6311)

Text written to the program's standard input.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [index.ts:6313](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6313)

How long it may run, in milliseconds. Default 30,000; at most 120,000.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:6315](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6315)

Aborting stops the program and rejects `program/failed`.
