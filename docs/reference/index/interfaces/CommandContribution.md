# Interface: CommandContribution

Defined in: [index.ts:2217](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2217)

A command contribution. `id` is the full contribution ID, `<pluginId>:<name>`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2218](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2218)

***

### title

> **title**: `string`

Defined in: [index.ts:2219](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2219)

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: [index.ts:2224](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2224)

Extra words the command palette matches as if they were in the title (Story 18.4): at most
`MAX_KEYWORDS` (10), each 1 to `MAX_KEYWORD_LENGTH` (40) characters. Added in 0.47.0.

***

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:2234](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2234)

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

Defined in: [index.ts:2236](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2236)

True when this feature needs an AI model; hidden while AI features are off.

***

### menu?

> `optional` **menu?**: `"export"` \| `"settings"`

Defined in: [index.ts:2252](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2252)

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

### shows?

> `optional` **shows?**: [`SettingsShows`](../type-aliases/SettingsShows.md)

Defined in: [index.ts:2264](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2264)

What a `"settings"` command sets, so its Settings page shows the current state above the
button. The app reads it; no secret value is ever shown. `secret`: a key in `api.secrets`
("Stored" or "Not set", with Remove). `signIn`: a `contributes.oauth` name ("Signed in" or
not). `folders`: the folders granted through `api.sources`, each with Remove. `projectData`: an
`api.projectData` key, showing the open project's value, or its `field`. Commands with the same
`shows` share one row. Added in 0.111.0.

#### Example

```ts
const command: CommandContribution = { id: 'freelance:set-payment', title: 'Set invoice payment details', menu: 'settings', shows: { secret: 'payment-details' } }
```

***

### projectType?

> `optional` **projectType?**: `string` \| `string`[]

Defined in: [index.ts:2275](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2275)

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

### projectMenu?

> `optional` **projectMenu?**: [`ProjectMenuPlace`](ProjectMenuPlace.md) \| [`ProjectMenuPlace`](ProjectMenuPlace.md)[]

Defined in: [index.ts:2287](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2287)

Lists this command in the menu of a kind of project, and maybe on its panel: one place, or up
to 8 when different kinds want it in different groups (the place for the project's own type
wins over one for a type it extends). Unlike `projectType`, it hides nothing: the command stays
in the palette wherever it was. A command of a plugin that is off, one hidden in the project,
or one that uses AI while AI features are off gets no place. Added in 0.111.0.

#### Example

```ts
// manifest.json: { "id": "notes:check", "title": "Check My Notes", "projectMenu": { "projectType": ["jekyll/blog", "ghost/blog"], "group": "links", "order": 330, "panel": true } }
const command: CommandContribution = { id: 'notes:check', title: 'Check My Notes', projectMenu: { projectType: ['jekyll/blog', 'ghost/blog'], group: 'links', order: 330, panel: true } }
```

***

### agent?

> `optional` **agent?**: `false`

Defined in: [index.ts:2297](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2297)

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

Defined in: [index.ts:2309](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2309)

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

Defined in: [index.ts:2319](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2319)

The input the command takes, as up to 8 named values the chat can fill in. A command that
needs input and has no `args` is open to the chat only if it asks the writer itself. Added
in 0.100.0.

#### Example

```ts
// manifest.json: { "id": "notes:open-day", "title": "Open Day", "args": { "date": { "type": "string", "description": "YYYY-MM-DD", "required": true } } }
const command: CommandContribution = { id: 'notes:open-day', title: 'Open Day', args: { date: { type: 'string', description: 'YYYY-MM-DD', required: true } } }
```
