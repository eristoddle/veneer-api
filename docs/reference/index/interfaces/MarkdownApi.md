# Interface: MarkdownApi

Defined in: [index.ts:6270](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6270)

Markdown to HTML (`api.markdown`). Added in 0.74.0.

## Methods

### renderHtml()

> **renderHtml**(`markdown`, `options?`): `string`

Defined in: [index.ts:6280](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6280)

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
