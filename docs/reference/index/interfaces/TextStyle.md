# Interface: TextStyle

Defined in: [index.ts:4994](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L4994)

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

Defined in: [index.ts:4995](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L4995)

***

### to

> **to**: `number`

Defined in: [index.ts:4996](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L4996)

***

### scope?

> `optional` **scope?**: `"line"` \| `"text"`

Defined in: [index.ts:4998](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L4998)

`line` styles whole lines; `text` (the default) only the range.

***

### face?

> `optional` **face?**: `"typewriter"`

Defined in: [index.ts:5000](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5000)

Line only: `typewriter` draws the line in a Courier-style face (a screenplay page).

***

### indent?

> `optional` **indent?**: `number`

Defined in: [index.ts:5002](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5002)

Line only: columns of space on the left, in characters of the line's face (0 to 120).

***

### width?

> `optional` **width?**: `number`

Defined in: [index.ts:5004](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5004)

Line only: the line's text is at most this many characters wide after the indent (1 to 200); the block is centered on the page.

***

### align?

> `optional` **align?**: `"left"` \| `"right"` \| `"center"`

Defined in: [index.ts:5006](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5006)

Line only: where the text sits inside its width.

***

### weight?

> `optional` **weight?**: `"bold"`

Defined in: [index.ts:5007](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5007)

***

### caps?

> `optional` **caps?**: `boolean`

Defined in: [index.ts:5008](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5008)

***

### dim?

> `optional` **dim?**: `boolean` \| `"off-caret"`

Defined in: [index.ts:5010](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5010)

Draw the text in the muted color; `off-caret` only while the caret is not on the range's line, so it shows raw where the writer is typing.

***

### accent?

> `optional` **accent?**: `"stress"` \| `"slack"`

Defined in: [index.ts:5012](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5012)

Text only (API 0.87.0): a small mark above each character of the range, for stress marks in a poem. `stress` is a solid mark, `slack` an open one. Never changes the line height.

***

### tone?

> `optional` **tone?**: `"string"` \| `"function"` \| `"keyword"` \| `"comment"` \| `"variable"` \| `"accent"`

Defined in: [index.ts:5014](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L5014)

Text only (API 0.87.0): the range's color from the theme's syntax colors, so a mode can color its syntax without naming a color.
