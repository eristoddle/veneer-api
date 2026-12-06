# Interface: ProgramRunOptions

Defined in: [index.ts:6485](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6485)

Options for `api.programs.run`. Added in 0.68.0.

## Properties

### cwd?

> `optional` **cwd?**: `string`

Defined in: [index.ts:6487](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6487)

A folder inside the project, relative to the project root. Default: the project root.

***

### input?

> `optional` **input?**: `string`

Defined in: [index.ts:6489](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6489)

Text written to the program's standard input.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [index.ts:6491](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6491)

How long it may run, in milliseconds. Default 30,000; at most 120,000.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:6493](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6493)

Aborting stops the program and rejects `program/failed`.
