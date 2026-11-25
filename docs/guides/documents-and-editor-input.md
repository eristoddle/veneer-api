# Your own file type, and an editing mode for it

A plugin can make its own kind of file a document, give it an editing mode, and answer the keys and popups that mode needs, all as data (API 0.69.0). The Screenplay plugin does this for `.fountain` files; read `shelf/plugins/screenplay/` for a whole example. Nothing here lets a plugin draw its own interface (AD-4): you hand the kernel data, and it draws.

## Declare the file type

In the manifest, `documentTypes: [{ "extension": "fountain", "name": "Screenplay" }]` (up to 4). The extension is lowercase letters and digits and is never `md` or `markdown`. Files with that extension then show in Files, open, save through the same atomic write as markdown (line endings, byte-order mark, and encoding kept), are searched as text, are counted by word count, and open from a markdown link. They have no front matter, links, or tags. With your plugin switched off, the file still opens as plain text; it is never refused or changed.

## Register a mode for it

`api.editor.registerMode(id, extension)` registers an editing mode, and the manifest's mode contribution lists `extensions: ["fountain"]` so the mode applies to those files only and never shows in the View menu. A shelf plugin imports no CodeMirror, so pass `[]` for the extension and draw with the calls below. The editor turns off the markdown typing helpers (paragraph Enter, smart quotes, `[[` completion) on these files.

## Style text from a closed vocabulary

`api.editor.setTextStyles(setId, styles)` replaces a set of styles. A `TextStyle` has a range (`from`, `to`, offsets into the document text) and a fixed set of properties, never CSS or colors: `scope: 'line'` styles whole lines (`face: 'typewriter'`, `indent`, `width`, `align`), and both scopes take `weight: 'bold'`, `caps` (drawn as capitals; the text is unchanged), and `dim` (`true`, or `'off-caret'` to dim until the caret is on that line). `[]` clears the set. At most `MAX_TEXT_STYLES` (20,000) per plugin; malformed input rejects with `plugin/bad-text-styles`. Re-style after a short pause in typing, not on every key.

## Answer Enter and Tab, and offer a popup

`api.editor.onKey(handler)` is asked about `Enter`, `Tab`, and `Shift-Tab`. Return `{ changes, caret? }` to answer; the editor applies it as one undo step, so the editor stays the one writer (AD-8). Return `null` to leave the key alone. `api.editor.onComplete(handler)` is given `{ head }` and returns `{ from, options }` (at most 30 rows, each with `label`, optional `detail` and `insert`); the editor draws a popup under the caret, never ghost text. Both handlers are synchronous because the editor needs the answer at once, so keep any lookup in a cache you refresh in the background. A throw or a bad answer counts as no answer.

## Show one line of status

`api.editor.setStatus(text)` shows a single faint line at the foot of the page (cut to `MAX_STATUS_LENGTH`, 80 characters, and made one line). `null` clears it. The newest plugin's line shows, and it clears when the document changes or the plugin is turned off.

## Export a PDF

`api.export.exportPdf({ html, css, pageSize, suggestedName, fonts })` renders your HTML in a hidden window with scripts off and no network, then the writer picks where to save it. Only `data:` URLs and the fonts you list (files in your own plugin folder) load; scripts, frames, links, and handlers are cut. The result is `{ saved, name? }`; `saved: false` means the writer cancelled. Output is limited to `MAX_PDF_BYTES` (32 MiB); a bad request rejects with `export/bad-pdf`. Build the HTML from your own page layout so the PDF breaks where your plugin said it would.

## Test it

The fake host in [testing](testing.md) records `setTextStyles`, `setStatus`, key and completion handlers, and PDF requests, and accepts files of a declared document type in `workspace.open`.
