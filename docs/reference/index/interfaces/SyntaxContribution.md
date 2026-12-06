# Interface: SyntaxContribution

Defined in: [index.ts:2262](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2262)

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

Defined in: [index.ts:2264](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2264)

The full contribution ID, `<pluginId>:<name>`.

***

### kind

> **kind**: `"inline"` \| `"line"` \| `"block"`

Defined in: [index.ts:2265](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2265)

***

### pattern?

> `optional` **pattern?**: `string`

Defined in: [index.ts:2267](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2267)

A JavaScript regular expression source; the opening pattern for a `block`. Not needed with `callout`.

***

### end?

> `optional` **end?**: `string`

Defined in: [index.ts:2269](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2269)

The closing pattern of a `block`.

***

### hide?

> `optional` **hide?**: `number`[]

Defined in: [index.ts:2271](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2271)

Capture groups to hide off the caret line.

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:2273](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2273)

A `--vn-*` or `--vnp-<pluginId>-*` color token for the match.

***

### look?

> `optional` **look?**: [`SyntaxLook`](../type-aliases/SyntaxLook.md)

Defined in: [index.ts:2274](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2274)

***

### render?

> `optional` **render?**: `boolean`

Defined in: [index.ts:2276](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2276)

True when the plugin draws the match through `api.editor.onRenderSyntax`.

***

### callout?

> `optional` **callout?**: `object`

Defined in: [index.ts:2278](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2278)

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

Defined in: [index.ts:2288](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2288)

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

Defined in: [index.ts:2297](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2297)

A tinted region: on a `block` entry, a `--vn-kind-*` token that washes every line from the
opening line to the closing line with that color and a thin rule at the left edge, on and off
the caret (the same look as a callout). The region does not swallow its lines: line and
inline entries still match inside it. Refused with `token`, `look`, `render`, and `hide`.

#### Example

```ts
{ "id": "docs:admonition", "kind": "block", "pattern": "^:::note\\b", "end": "^:::\\s*$", "tint": "--vn-kind-note" }
```
