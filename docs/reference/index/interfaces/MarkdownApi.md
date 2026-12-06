# Interface: MarkdownApi

Defined in: [index.ts:6413](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6413)

Markdown to HTML (`api.markdown`). Added in 0.74.0.

## Methods

### renderHtml()

> **renderHtml**(`markdown`, `options?`): `string`

Defined in: [index.ts:6423](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6423)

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
