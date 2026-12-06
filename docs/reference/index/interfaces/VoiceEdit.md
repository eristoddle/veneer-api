# Interface: VoiceEdit

Defined in: [index.ts:6856](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6856)

One kept edit: what a model wrote in a voice, and what the writer left of it.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:6858](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6858)

When the edit was kept, milliseconds since the epoch.

***

### path

> **path**: `string`

Defined in: [index.ts:6860](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6860)

The project-relative path of the page it was made on.

***

### source

> **source**: `string`

Defined in: [index.ts:6862](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6862)

The tool ID, or `chat`, that made the model's text.

***

### before

> **before**: `string`

Defined in: [index.ts:6864](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6864)

What the model wrote.

***

### after

> **after**: `string`

Defined in: [index.ts:6866](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6866)

What the writer left; empty when the writer took the text out.
