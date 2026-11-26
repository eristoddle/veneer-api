# Interface: MarkdownApi

Defined in: [index.ts:6204](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6204)

Markdown to HTML (`api.markdown`). Added in 0.74.0.

## Methods

### renderHtml()

> **renderHtml**(`markdown`, `options?`): `string`

Defined in: [index.ts:6214](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6214)

Renders markdown to HTML, the same as `renderMarkdownHtml`: raw HTML in the text is escaped
and a link or image with a script-like address is dropped to its text.

#### Parameters

##### markdown

`string`

##### options?

[`RenderMarkdownHtmlOptions`](RenderMarkdownHtmlOptions.md)

#### Returns

`string`

#### Example

```ts
const html = api.markdown.renderHtml('# Issue 4\n\n- one\n- two\n')
```
