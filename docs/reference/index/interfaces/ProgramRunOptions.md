# Interface: ProgramRunOptions

Defined in: [index.ts:6328](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6328)

Options for `api.programs.run`. Added in 0.68.0.

## Properties

### cwd?

> `optional` **cwd?**: `string`

Defined in: [index.ts:6330](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6330)

A folder inside the project, relative to the project root. Default: the project root.

***

### input?

> `optional` **input?**: `string`

Defined in: [index.ts:6332](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6332)

Text written to the program's standard input.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [index.ts:6334](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6334)

How long it may run, in milliseconds. Default 30,000; at most 120,000.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:6336](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6336)

Aborting stops the program and rejects `program/failed`.
