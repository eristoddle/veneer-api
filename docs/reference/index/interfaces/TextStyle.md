# Interface: TextStyle

Defined in: [index.ts:4645](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4645)

How the kernel draws a range of the open document (Story 53.3, API 0.69.0, AD-4, AD-7): a
closed vocabulary, never CSS and never a color, so the host's look and the writer's theme stay
in charge. `from` and `to` are character offsets into the text `api.editor.getText` returns.
With `scope: 'line'` the style covers every whole line the range touches and may set `face`,
`indent`, `width`, and `align`; with `scope: 'text'` (the default) it covers just the range.
`weight`, `caps`, and `dim` work in both. `caps` draws lower case as capitals without changing
the text.

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4646](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4646)

***

### to

> **to**: `number`

Defined in: [index.ts:4647](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4647)

***

### scope?

> `optional` **scope?**: `"line"` \| `"text"`

Defined in: [index.ts:4649](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4649)

`line` styles whole lines; `text` (the default) only the range.

***

### face?

> `optional` **face?**: `"typewriter"`

Defined in: [index.ts:4651](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4651)

Line only: `typewriter` draws the line in a Courier-style face (a screenplay page).

***

### indent?

> `optional` **indent?**: `number`

Defined in: [index.ts:4653](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4653)

Line only: columns of space on the left, in characters of the line's face (0 to 120).

***

### width?

> `optional` **width?**: `number`

Defined in: [index.ts:4655](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4655)

Line only: the line's text is at most this many characters wide after the indent (1 to 200); the block is centered on the page.

***

### align?

> `optional` **align?**: `"left"` \| `"right"` \| `"center"`

Defined in: [index.ts:4657](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4657)

Line only: where the text sits inside its width.

***

### weight?

> `optional` **weight?**: `"bold"`

Defined in: [index.ts:4658](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4658)

***

### caps?

> `optional` **caps?**: `boolean`

Defined in: [index.ts:4659](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4659)

***

### dim?

> `optional` **dim?**: `boolean` \| `"off-caret"`

Defined in: [index.ts:4661](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4661)

Draw the text in the muted color; `off-caret` only while the caret is not on the range's line, so it shows raw where the writer is typing.

***

### accent?

> `optional` **accent?**: `"stress"` \| `"slack"`

Defined in: [index.ts:4663](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4663)

Text only (API 0.87.0): a small mark above each character of the range, for stress marks in a poem. `stress` is a solid mark, `slack` an open one. Never changes the line height.

***

### tone?

> `optional` **tone?**: `"string"` \| `"function"` \| `"keyword"` \| `"comment"` \| `"variable"` \| `"accent"`

Defined in: [index.ts:4665](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4665)

Text only (API 0.87.0): the range's color from the theme's syntax colors, so a mode can color its syntax without naming a color.
