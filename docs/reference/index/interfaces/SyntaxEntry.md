# Interface: SyntaxEntry

Defined in: [index.ts:2336](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2336)

One available syntax contribution as the kernel hands it to the editor (`EditorHost.setSyntax`).

## Extends

- [`SyntaxContribution`](SyntaxContribution.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2264](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2264)

The full contribution ID, `<pluginId>:<name>`.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`id`](SyntaxContribution.md#id)

***

### kind

> **kind**: `"inline"` \| `"line"` \| `"block"`

Defined in: [index.ts:2265](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2265)

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`kind`](SyntaxContribution.md#kind)

***

### pattern?

> `optional` **pattern?**: `string`

Defined in: [index.ts:2267](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2267)

A JavaScript regular expression source; the opening pattern for a `block`. Not needed with `callout`.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`pattern`](SyntaxContribution.md#pattern)

***

### end?

> `optional` **end?**: `string`

Defined in: [index.ts:2269](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2269)

The closing pattern of a `block`.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`end`](SyntaxContribution.md#end)

***

### hide?

> `optional` **hide?**: `number`[]

Defined in: [index.ts:2271](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2271)

Capture groups to hide off the caret line.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`hide`](SyntaxContribution.md#hide)

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:2273](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2273)

A `--vn-*` or `--vnp-<pluginId>-*` color token for the match.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`token`](SyntaxContribution.md#token)

***

### look?

> `optional` **look?**: [`SyntaxLook`](../type-aliases/SyntaxLook.md)

Defined in: [index.ts:2274](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2274)

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`look`](SyntaxContribution.md#look)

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

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`callout`](SyntaxContribution.md#callout)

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

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`inHtml`](SyntaxContribution.md#inhtml)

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

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`tint`](SyntaxContribution.md#tint)

***

### render?

> `optional` **render?**: `boolean`

Defined in: [index.ts:2337](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2337)

True when the plugin draws the match through `api.editor.onRenderSyntax`.

#### Overrides

[`SyntaxContribution`](SyntaxContribution.md).[`render`](SyntaxContribution.md#render)

***

### renderer?

> `optional` **renderer?**: [`SyntaxRenderer`](../type-aliases/SyntaxRenderer.md)

Defined in: [index.ts:2338](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2338)

***

### onClick?

> `optional` **onClick?**: [`SyntaxClickHandler`](../type-aliases/SyntaxClickHandler.md)

Defined in: [index.ts:2339](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2339)

## Methods

### report()

> **report**(`err`): `void`

Defined in: [index.ts:2341](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2341)

Called at most once per contribution per session with a failure; the kernel raises the notice.

#### Parameters

##### err

`unknown`

#### Returns

`void`
