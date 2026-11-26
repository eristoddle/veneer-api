# Tools and results

A **tool** is what the writer picks in the selection box after highlighting text: type `/`, choose a tool, get options. A tool never edits the page itself. It returns a **Result**, and only the kernel applies it, as one undo step, when the writer picks.

## Declaring a tool

```json
{
  "contributes": {
    "tools": [
      {
        "id": "my-plugin:shout",
        "name": "Shout",
        "description": "Make the selection upper case.",
        "appliesTo": ["word", "sentence", "paragraph"],
        "context": ["selection"],
        "readOnly": false,
        "needsProvider": false,
        "worksWithoutSelection": false
      }
    ]
  }
}
```

- `appliesTo`: selection kinds the tool works on: `word`, `phrase`, `sentence`, `paragraph`, or `any`. The box lists only tools that apply. How Veneer decides what a selection is: no whitespace in it is a **word**; a newline in it, or more than one sentence, is a **paragraph**; exactly one sentence ending in `.`, `!` or `?` (a closing quote or bracket may follow) is a **sentence**; anything else is a **phrase**. So a multi-paragraph selection is a paragraph, and a tool that applies to `sentence` is not offered on it.
- `context`: what the kernel assembles for your handler: any of `selection`, `paragraph`, `section`, `title`, `frontmatter`, `document`. Ask for the least you need; a bigger context is also what a remote model would be sent.
- `needsProvider`: true if you call `api.providers`. The first send to a remote provider shows the writer a disclosure.
- `projectRules` (0.80.0): the kernel adds the project's rules files (AGENTS.md and CLAUDE.md, nearest folder first, for the folders the writer said yes to) as a system message to every `api.providers` call your handler makes. Your handler never sees that text. Default true; set `false` for a tool whose calls rules make no sense in. A project with no rules files sends exactly what you wrote.
- `pluginContext` (0.84.0): the kernel also adds the blocks plugins provide (see Context providers below), for example the writer's voice, to every `api.providers` call your handler makes. Default true; set `false` for a tool whose model call returns no prose for the document (a check, a report).
- `worksWithoutSelection`: also offered with just a caret.
- `readOnly`: the tool only reads; see below.

**Required and optional.** `id`, `name`, `description`, and `appliesTo` are required. The rest may be left out of the manifest and default as shown: `context` is `["selection"]`, and `worksWithoutSelection`, `needsProvider`, and `readOnly` are `false`. `name` and `description` are one line of at most 200 characters each; the box searches both when the writer types after `/`.

## The handler

```ts
api.tools.handle('my-plugin:shout', async (input, signal, report) => {
  const text = input.selection?.text ?? ''
  return { kind: 'replace', options: [text.toUpperCase()] }
})
```

`input` has the context you declared. `signal` aborts when the writer closes the box or runs another tool. `report(options)` shows options as they arrive while you are still working (a model streaming several versions, say); the last call's list is the one you return.

## Results

- `{ kind: 'replace', options: string[] }`: replacement texts. The writer picks one (arrow keys or a click) and it replaces the selection. At least one option. An option is **plain text**: there is no separate label or preview, the box shows the option itself, numbered in the order you give, and inserts it exactly as written. Multi-line text is fine. Make each option recognizable on sight, and put your best one first.
- `{ kind: 'insert', text }`: text to insert at the caret or after the selection.
- `{ kind: 'info', items: [{ text, insertable? }] }`: something to read, such as synonyms, a count, or "Nothing to list here." The box shows the items as rows of text. An `insertable` item can be picked to insert it; the others are only read. A tool that applies to a selection may always answer `info` instead of options.

Returning anything else rejects with `plugin/bad-result` and fails the plugin.

### Groups and a "more" row

A `replace` Result can split its options under quiet labels and offer a last row that asks for more (the built-in Thesaurus does both). Add `groups` (each `{ label, options }`) and give `options` as every group's options in order: that flat list is what the card numbers (keys 1 to 9, then no number) and applies. Add `more: { label }` for a last row. The card draws it only while AI features are on; when the writer picks it, the handler runs again with `input.more === true` and returns only the extra options (as groups), which the card adds under their labels. A tool that works with no model but may ask one for that extra step declares `"canAskModel": true` in its manifest (so it stays available with AI off, and `api.providers` is open to it), and the plugin's `ai` is `optional`.

```ts
api.tools.handle('words:synonyms', async (input) => {
  if (input.more) {
    const reply = await api.providers.complete({
      role: 'quick',
      messages: [{ role: 'user', content: `Give 5 synonyms for "${input.selection?.text}", one per line.` }]
    })
    const options = reply.split('\n').map((l) => l.trim()).filter(Boolean)
    return { kind: 'replace', options, groups: [{ label: 'From AI', options }] }
  }
  return {
    kind: 'replace',
    options: ['glad', 'sunny'],
    groups: [{ label: 'happy: pleased', options: ['glad'] }, { label: 'happy: bright', options: ['sunny'] }],
    more: { label: 'More from AI' }
  }
})
```

## Marks on options

A plugin can mark words in the options of a `replace` Result, whoever's tool made them (API 0.76.0). Declare one `rewriteMarks` in the manifest and answer `api.ai.onRewriteMarks`; the kernel asks once per finished run, with each option's `text` and the writer's `original` selection, and draws a wavy underline under each mark that sits on words the rewrite **added** (a phrase the writer already had is never underlined). Marks only explain: nothing is rewritten, and the writer picks or asks again. It runs with AI features on or off.

```json
"contributes": { "rewriteMarks": { "label": "Typical AI phrasing" } }
```

```ts
api.ai.onRewriteMarks(({ text }) => {
  const at = text.indexOf('delve')
  return at === -1 ? [] : [{ from: at, to: at + 5, note: 'Stock word' }]
})
```

`from` and `to` are offsets into `text`; `note` is at most 60 characters and shows on hover. The handler gets about a second and a half for all the options together.

## Tools with side effects

A tool that is not `readOnly` and writes another file (`api.vault.create`, `createFolder`, `rename`, `trash`, `saveImage`, or `process` on a file other than the open one) is **confirmed by the writer the first time**: the box names the effect ("Back up from My Plugin wants to create backup.md. Allow it?"). Declining ends the run with nothing written, and it is not counted as a failure. After Allow, that tool runs without asking again.

A tool marked `readOnly: true` is never asked and is refused outright if it tries to write a file.

Writes made outside a tool run (a command, an event handler) are not confirmed.

## Context providers

A plugin can add a block of text to every selection-box and chat request, such as a writing voice (0.84.0). Declare `contributes.contextProviders` with one entry: an `id`, a `title` (up to 24 characters, the chip's name), a `description` (up to 200, shown in the install warning), and optional `files`. `files` are the only files `api.context.files` can read, looked up in each folder from the document's folder to the project root (nearest first): a plain relative path such as `voice.md` or `.content-tools/voice-profile.md`, or one folder level of `*.md` such as `.content-tools/voice-samples/*.md`. No `..`, no leading `/`, no `**`. Dot-named files are allowed here and nowhere else in the API; a subfolder's files are read only when the writer has allowed that folder, and each file is read up to 64 KB.

```ts
api.context.provide('my-plugin:voice', {
  async resolve({ path }) {
    const found = await api.context.files('my-plugin:voice', { path: path ?? '' })
    const nearest = found[0]
    if (nearest === undefined) return null
    return { label: 'House voice', text: nearest.text, detail: `from ${nearest.path}` }
  }
})
```

The kernel asks on every run and every chat message (nothing is cached), waits 3 seconds, cuts the text at 12,000 characters, heads it with the plugin's name, and puts it after the writer's rules; where the two disagree, the rules win. A throw or a timeout leaves the block out. The writer sees a chip with `label` and can change it or turn it off for one request. `choices` on the provider fills the chip's menu, and `request.choice` carries the pick (null for the default). A tool can opt out with `pluginContext: false`.

## Tools are commands too

Every tool is also a palette command and can take a key, with no extra work. Running it raises the selection box on the current selection.
