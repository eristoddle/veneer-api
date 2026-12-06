# Interface: MarkdownApi

Defined in: [index.ts:6400](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6400)

Markdown to HTML (`api.markdown`). Added in 0.74.0.

## Methods

### renderHtml()

> **renderHtml**(`markdown`, `options?`): `string`

Defined in: [index.ts:6410](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6410)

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
