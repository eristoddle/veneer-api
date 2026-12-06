# Function: renderMarkdownHtml()

> **renderMarkdownHtml**(`markdown`, `options?`): `string`

Defined in: [index.ts:678](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L678)

Markdown to HTML you can show or paste, with nothing in it that runs: the same GitHub-style
markdown the Read view draws (headings, lists, quotes, code, tables, links, images), but any
raw HTML in the text is escaped to plain text, and a link or image with an address other than
a path, `#anchor`, http, https, mailto, or tel is dropped to its text. Pure; it does no
styling (an email's inline styles are the plugin's job) and loads nothing. Strip front matter
first (`splitFrontmatter`). Added in 0.74.0. Plugins that do not bundle this module reach it
as `api.markdown.renderHtml`.

## Parameters

### markdown

`string`

### options?

[`RenderMarkdownHtmlOptions`](../interfaces/RenderMarkdownHtmlOptions.md) = `{}`

## Returns

`string`

## Example

```ts
const html = renderMarkdownHtml('# Hello\n\nSee [the shed](https://example.com/shed).\n')
console.log(html) // '<h1>Hello</h1>\n<p>See <a href="https://example.com/shed">the shed</a>.</p>\n'
```
