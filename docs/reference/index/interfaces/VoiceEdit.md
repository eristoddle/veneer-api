# Interface: VoiceEdit

Defined in: [index.ts:6984](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6984)

One kept edit: what a model wrote in a voice, and what the writer left of it.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:6986](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6986)

When the edit was kept, milliseconds since the epoch.

***

### path

> **path**: `string`

Defined in: [index.ts:6988](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6988)

The project-relative path of the page it was made on.

***

### source

> **source**: `string`

Defined in: [index.ts:6990](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6990)

The tool ID, or `chat`, that made the model's text.

***

### before

> **before**: `string`

Defined in: [index.ts:6992](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6992)

What the model wrote.

***

### after

> **after**: `string`

Defined in: [index.ts:6994](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L6994)

What the writer left; empty when the writer took the text out.
