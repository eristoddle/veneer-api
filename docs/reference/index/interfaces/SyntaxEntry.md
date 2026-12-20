# Interface: SyntaxEntry

Defined in: [index.ts:2342](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2342)

One available syntax contribution as the kernel hands it to the editor (`EditorHost.setSyntax`).

## Extends

- [`SyntaxContribution`](SyntaxContribution.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2270](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2270)

The full contribution ID, `<pluginId>:<name>`.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`id`](SyntaxContribution.md#id)

***

### kind

> **kind**: `"inline"` \| `"line"` \| `"block"`

Defined in: [index.ts:2271](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2271)

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`kind`](SyntaxContribution.md#kind)

***

### pattern?

> `optional` **pattern?**: `string`

Defined in: [index.ts:2273](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2273)

A JavaScript regular expression source; the opening pattern for a `block`. Not needed with `callout`.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`pattern`](SyntaxContribution.md#pattern)

***

### end?

> `optional` **end?**: `string`

Defined in: [index.ts:2275](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2275)

The closing pattern of a `block`.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`end`](SyntaxContribution.md#end)

***

### hide?

> `optional` **hide?**: `number`[]

Defined in: [index.ts:2277](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2277)

Capture groups to hide off the caret line.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`hide`](SyntaxContribution.md#hide)

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:2279](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2279)

A `--vn-*` or `--vnp-<pluginId>-*` color token for the match.

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`token`](SyntaxContribution.md#token)

***

### look?

> `optional` **look?**: [`SyntaxLook`](../type-aliases/SyntaxLook.md)

Defined in: [index.ts:2280](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2280)

#### Inherited from

[`SyntaxContribution`](SyntaxContribution.md).[`look`](SyntaxContribution.md#look)

***

### callout?

> `optional` **callout?**: `object`

Defined in: [index.ts:2284](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2284)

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

Defined in: [index.ts:2294](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2294)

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

Defined in: [index.ts:2303](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2303)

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

Defined in: [index.ts:2343](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2343)

True when the plugin draws the match through `api.editor.onRenderSyntax`.

#### Overrides

[`SyntaxContribution`](SyntaxContribution.md).[`render`](SyntaxContribution.md#render)

***

### renderer?

> `optional` **renderer?**: [`SyntaxRenderer`](../type-aliases/SyntaxRenderer.md)

Defined in: [index.ts:2344](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2344)

***

### onClick?

> `optional` **onClick?**: [`SyntaxClickHandler`](../type-aliases/SyntaxClickHandler.md)

Defined in: [index.ts:2345](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2345)

## Methods

### report()

> **report**(`err`): `void`

Defined in: [index.ts:2347](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2347)

Called at most once per contribution per session with a failure; the kernel raises the notice.

#### Parameters

##### err

`unknown`

#### Returns

`void`
