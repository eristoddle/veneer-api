# Interface: ProgramRunOptions

Defined in: [index.ts:6578](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6578)

Options for `api.programs.run`. Added in 0.68.0.

## Properties

### cwd?

> `optional` **cwd?**: `string`

Defined in: [index.ts:6580](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6580)

A folder inside the project, relative to the project root. Default: the project root.

***

### input?

> `optional` **input?**: `string`

Defined in: [index.ts:6582](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6582)

Text written to the program's standard input.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [index.ts:6584](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6584)

How long it may run, in milliseconds. Default 30,000; at most 120,000.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [index.ts:6586](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6586)

Aborting stops the program and rejects `program/failed`.
