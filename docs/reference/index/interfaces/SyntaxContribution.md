# Interface: SyntaxContribution

Defined in: [index.ts:2216](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2216)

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

Defined in: [index.ts:2218](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2218)

The full contribution ID, `<pluginId>:<name>`.

***

### kind

> **kind**: `"inline"` \| `"line"` \| `"block"`

Defined in: [index.ts:2219](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2219)

***

### pattern?

> `optional` **pattern?**: `string`

Defined in: [index.ts:2221](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2221)

A JavaScript regular expression source; the opening pattern for a `block`. Not needed with `callout`.

***

### end?

> `optional` **end?**: `string`

Defined in: [index.ts:2223](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2223)

The closing pattern of a `block`.

***

### hide?

> `optional` **hide?**: `number`[]

Defined in: [index.ts:2225](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2225)

Capture groups to hide off the caret line.

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:2227](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2227)

A `--vn-*` or `--vnp-<pluginId>-*` color token for the match.

***

### look?

> `optional` **look?**: [`SyntaxLook`](../type-aliases/SyntaxLook.md)

Defined in: [index.ts:2228](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2228)

***

### render?

> `optional` **render?**: `boolean`

Defined in: [index.ts:2230](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2230)

True when the plugin draws the match through `api.editor.onRenderSyntax`.

***

### callout?

> `optional` **callout?**: `object`

Defined in: [index.ts:2232](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2232)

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

Defined in: [index.ts:2242](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2242)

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

Defined in: [index.ts:2251](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L2251)

A tinted region: on a `block` entry, a `--vn-kind-*` token that washes every line from the
opening line to the closing line with that color and a thin rule at the left edge, on and off
the caret (the same look as a callout). The region does not swallow its lines: line and
inline entries still match inside it. Refused with `token`, `look`, `render`, and `hide`.

#### Example

```ts
{ "id": "docs:admonition", "kind": "block", "pattern": "^:::note\\b", "end": "^:::\\s*$", "tint": "--vn-kind-note" }
```
