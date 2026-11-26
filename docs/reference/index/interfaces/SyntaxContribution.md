# Interface: SyntaxContribution

Defined in: [index.ts:2195](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2195)

A syntax contribution (Story 22.4, AD-5, AD-7): a pattern the editor draws in the page, so a
plugin can add markup (`#tags`, `%%comments%%`, `$math$`) without touching the editor. Declared
in `contributes.syntax`; the kernel runs the patterns over the lines in view, never inside code,
front matter, or comments the core draws, and (unless the entry sets `inHtml`) never inside HTML,
and only off the caret (the text under the caret always shows as source). The text in the file never changes. A pattern that does not compile, or
is too slow on a test string, is dropped with a notice naming the plugin. Declare an activation
event (such as `app:started`) so the plugin is loaded before the page is drawn.

- `inline` matches within one line. `pattern` is a JavaScript regular expression source; the
  kernel sets the flags (`u`, with capture indices).
- `line` matches a whole line (anchor it with `^` and `$`).
- `block` spans lines: `pattern` matches the opening line and `end` the closing line (they may
  be the same line for a one-line span; a block that is never closed does not match).

`hide` lists capture groups (1 is the first) to hide off the caret. `token` colors the match
(`--vn-*`, or the plugin's own `--vnp-<pluginId>-*`). `look` picks a chip, faint, or superscript
dress. With `render: true` the plugin answers `api.editor.onRenderSyntax` with a `SyntaxView`
that replaces the match. A `callout` contribution adds a kind of callout (`> [!kind] Title`) the
core draws; it needs no `pattern`.

## Extended by

- [`SyntaxEntry`](SyntaxEntry.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2197](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2197)

The full contribution ID, `<pluginId>:<name>`.

***

### kind

> **kind**: `"inline"` \| `"line"` \| `"block"`

Defined in: [index.ts:2198](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2198)

***

### pattern?

> `optional` **pattern?**: `string`

Defined in: [index.ts:2200](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2200)

A JavaScript regular expression source; the opening pattern for a `block`. Not needed with `callout`.

***

### end?

> `optional` **end?**: `string`

Defined in: [index.ts:2202](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2202)

The closing pattern of a `block`.

***

### hide?

> `optional` **hide?**: `number`[]

Defined in: [index.ts:2204](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2204)

Capture groups to hide off the caret line.

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:2206](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2206)

A `--vn-*` or `--vnp-<pluginId>-*` color token for the match.

***

### look?

> `optional` **look?**: [`SyntaxLook`](../type-aliases/SyntaxLook.md)

Defined in: [index.ts:2207](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2207)

***

### render?

> `optional` **render?**: `boolean`

Defined in: [index.ts:2209](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2209)

True when the plugin draws the match through `api.editor.onRenderSyntax`.

***

### callout?

> `optional` **callout?**: `object`

Defined in: [index.ts:2211](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2211)

A callout kind the core draws: its lower-case name, its label, and a `--vn-kind-*` tint token.

#### kind

> **kind**: `string`

#### label

> **label**: `string`

#### tint

> **tint**: `string`

***

### inHtml?

> `optional` **inHtml?**: `boolean`

Defined in: [index.ts:2221](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2221)

True lets an `inline` or `line` entry also match inside HTML the core draws (an HTML block
or an inline tag), such as the JSX tags of an MDX page. Code, front matter, HTML comments,
URLs, and wikilinks stay out of reach. Where an entry matches, the core stops drawing that
HTML as a widget or faint text, so the plugin's dress shows on the page's source. Refused on
`block` and with `callout`.

#### Example

```ts
{ "id": "docs:jsx-tag", "kind": "inline", "pattern": "</?[A-Z][A-Za-z0-9.]*[^>]*>", "look": "chip", "inHtml": true }
```

***

### tint?

> `optional` **tint?**: `string`

Defined in: [index.ts:2230](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L2230)

A tinted region: on a `block` entry, a `--vn-kind-*` token that washes every line from the
opening line to the closing line with that color and a thin rule at the left edge, on and off
the caret (the same look as a callout). The region does not swallow its lines: line and
inline entries still match inside it. Refused with `token`, `look`, `render`, and `hide`.

#### Example

```ts
{ "id": "docs:admonition", "kind": "block", "pattern": "^:::note\\b", "end": "^:::\\s*$", "tint": "--vn-kind-note" }
```
