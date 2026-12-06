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

**Margin notes, stress marks, tones, and chords above a line (API 0.87.0).** `api.editor.setLineNotes(setId, notes)` puts a faint note (at most 16 characters, one line) in the page margin beside a line: each `LineNote` is `{ at, text, tone? }`, `at` an offset anywhere in the line. Notes follow edits, are never clickable or copied, and sit at the end of the line when the window leaves no margin; up to `MAX_LINE_NOTES` (5000) per plugin, an empty list clears the set. A text `TextStyle` may also carry `accent` (`'stress'` or `'slack'`: a small mark above each character of the range, never changing the line height) and `tone` (`'accent'`, `'keyword'`, `'variable'`, `'function'`, `'string'`, or `'comment'`: the theme's color for it, so you never name a color). A syntax contribution's `look` may be `'above'`: the match is drawn small and muted above the text after it, takes no width, and shows raw while the caret is on it.

The fake host in [testing](testing.md) records `setTextStyles`, `setLineNotes` (read back as `lineNotes`), `setStatus`, key and completion handlers, and PDF requests, and accepts files of a declared document type in `workspace.open`.

## Counting words and time

`countWords(text)` is the one word rule in Veneer: a run of text holding a letter or a digit, so a bare `-` or `#` is not a word and markup around a word does not split it. `textStats(text)` skips YAML front matter and returns the words, characters (with and without spaces), sentences, paragraphs, the average sentence in words, and the longest sentence with its `from` and `to`, so a panel can select it with `api.editor.select`. `readingSeconds(words, wpm = 238)` and `speakingSeconds(words, wpm = 150)` give seconds, and `formatDuration(seconds)` words them for a writer ("Under a minute", "4 min", "1 h 12 min"). A plugin written as plain JavaScript that cannot import the API at run time may keep a copy of these rules, as the Scripts plugin does, and test it against the API. Added in 0.102.0.
