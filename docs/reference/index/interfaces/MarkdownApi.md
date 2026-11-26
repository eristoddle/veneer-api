# Interface: MarkdownApi

Defined in: [index.ts:6034](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6034)

Markdown to HTML (`api.markdown`). Added in 0.74.0.

## Methods

### renderHtml()

> **renderHtml**(`markdown`, `options?`): `string`

Defined in: [index.ts:6044](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6044)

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
