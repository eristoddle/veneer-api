# Interface: CommandContribution

Defined in: [index.ts:2134](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2134)

A command contribution. `id` is the full contribution ID, `<pluginId>:<name>`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2135](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2135)

***

### title

> **title**: `string`

Defined in: [index.ts:2136](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2136)

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: [index.ts:2141](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2141)

Extra words the command palette matches as if they were in the title (Story 18.4): at most
`MAX_KEYWORDS` (10), each 1 to `MAX_KEYWORD_LENGTH` (40) characters. Added in 0.47.0.

***

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:2151](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2151)

List this command (in the palette and the menus) only while the open document's extension is
one of these: 1 to 4 lowercase extensions, never `md` or `markdown`. With no document open
nothing matches. A keybinding to the command still runs it. Added in 0.75.0.

#### Example

```ts
// manifest.json: { "id": "script:export-pdf", "title": "Export PDF", "extensions": ["fountain"] }
const command: CommandContribution = { id: 'script:export-pdf', title: 'Export PDF', extensions: ['fountain'] }
```

***

### usesAI?

> `optional` **usesAI?**: `boolean`

Defined in: [index.ts:2153](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2153)

True when this feature needs an AI model; hidden while AI features are off.

***

### menu?

> `optional` **menu?**: `"export"` \| `"settings"`

Defined in: [index.ts:2169](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2169)

`"export"` lists this command in the File > Export submenu as well as the palette, so a
writer looking for ways to get a document out finds every plugin's export in one place. The
command shows there only while its plugin is on. Added in 0.90.0.

#### Examples

```ts
// manifest.json: { "id": "script:export-pdf", "title": "Export PDF", "menu": "export" }
const command: CommandContribution = { id: 'script:export-pdf', title: 'Export PDF', menu: 'export' }

`"settings"` (0.108.0) draws the command as a button at the top of its plugin's group on every
Settings page where that group shows, beside Help. The palette still lists it.
```

```ts
const command: CommandContribution = { id: 'research:manage-sources', title: 'Research sources', menu: 'settings' }
```

***

### projectType?

> `optional` **projectType?**: `string` \| `string`[]

Defined in: [index.ts:2180](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2180)

List this command (in the palette and the menus) only while the open project's type, or a type
it extends, is one of these: a project type ID such as `jekyll/blog`, or a list of 1 to 8.
Without it the command shows wherever its plugin is on. A keybinding still runs it. Added in
0.93.0.

#### Example

```ts
// manifest.json: { "id": "notes:ideas", "title": "Article Ideas", "projectType": ["jekyll/blog", "ghost/blog"] }
const command: CommandContribution = { id: 'notes:ideas', title: 'Article Ideas', projectType: ['jekyll/blog', 'ghost/blog'] }
```

***

### agent?

> `optional` **agent?**: `false`

Defined in: [index.ts:2190](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2190)

`false` keeps this command from the chat: the chat's command list never shows it and cannot
run it. Without it the chat may run the command (a command that changes anything shows the
writer a card first). Added in 0.100.0.

#### Example

```ts
// manifest.json: { "id": "notes:wipe", "title": "Wipe Notes", "agent": false }
const command: CommandContribution = { id: 'notes:wipe', title: 'Wipe Notes', agent: false }
```

***

### effect?

> `optional` **effect?**: [`CommandEffect`](../type-aliases/CommandEffect.md) \| [`CommandEffect`](../type-aliases/CommandEffect.md)[]

Defined in: [index.ts:2202](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2202)

What running the command does, so the chat knows whether to ask first: `show` only opens or
shows something (the chat runs it at once); `write` writes files; `settings` changes a
setting; `online` sends text to a service over the network; `spend` costs money. One name or
a list. A command with no `effect` is treated as `write` (the chat asks first) until you mark
it. Added in 0.100.0.

#### Example

```ts
// manifest.json: { "id": "notes:open-panel", "title": "Open Notes Panel", "effect": "show" }
const command: CommandContribution = { id: 'notes:open-panel', title: 'Open Notes Panel', effect: 'show' }
```

***

### args?

> `optional` **args?**: `Record`\<`string`, [`CommandArg`](CommandArg.md)\>

Defined in: [index.ts:2212](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2212)

The input the command takes, as up to 8 named values the chat can fill in. A command that
needs input and has no `args` is open to the chat only if it asks the writer itself. Added
in 0.100.0.

#### Example

```ts
// manifest.json: { "id": "notes:open-day", "title": "Open Day", "args": { "date": { "type": "string", "description": "YYYY-MM-DD", "required": true } } }
const command: CommandContribution = { id: 'notes:open-day', title: 'Open Day', args: { date: { type: 'string', description: 'YYYY-MM-DD', required: true } } }
```
