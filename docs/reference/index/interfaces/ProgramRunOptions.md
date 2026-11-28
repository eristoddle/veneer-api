# Interface: ProgramRunOptions

Defined in: [index.ts:6315](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6315)

Options for `api.programs.run`. Added in 0.68.0.

## Properties

### cwd?

> `optional` **cwd?**: `string`

Defined in: [index.ts:6317](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6317)

A folder inside the project, relative to the project root. Default: the project root.

***

### input?

> `optional` **input?**: `string`

Defined in: [index.ts:6319](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6319)

Text written to the program's standard input.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [index.ts:6321](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6321)

How long it may run, in milliseconds. Default 30,000; at most 120,000.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:6323](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6323)

Aborting stops the program and rejects `program/failed`.
