# Interface: VoiceEdit

Defined in: [index.ts:6918](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6918)

One kept edit: what a model wrote in a voice, and what the writer left of it.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:6920](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6920)

When the edit was kept, milliseconds since the epoch.

***

### path

> **path**: `string`

Defined in: [index.ts:6922](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6922)

The project-relative path of the page it was made on.

***

### source

> **source**: `string`

Defined in: [index.ts:6924](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6924)

The tool ID, or `chat`, that made the model's text.

***

### before

> **before**: `string`

Defined in: [index.ts:6926](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6926)

What the model wrote.

***

### after

> **after**: `string`

Defined in: [index.ts:6928](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6928)

What the writer left; empty when the writer took the text out.
