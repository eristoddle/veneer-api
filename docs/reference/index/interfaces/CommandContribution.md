# Interface: CommandContribution

Defined in: [index.ts:2032](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2032)

A command contribution. `id` is the full contribution ID, `<pluginId>:<name>`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2033](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2033)

***

### title

> **title**: `string`

Defined in: [index.ts:2034](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2034)

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: [index.ts:2039](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2039)

Extra words the command palette matches as if they were in the title (Story 18.4): at most
`MAX_KEYWORDS` (10), each 1 to `MAX_KEYWORD_LENGTH` (40) characters. Added in 0.47.0.

***

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:2049](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2049)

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

Defined in: [index.ts:2051](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2051)

True when this feature needs an AI model; hidden while AI features are off.

***

### menu?

> `optional` **menu?**: `"export"` \| `"settings"`

Defined in: [index.ts:2067](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2067)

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

Defined in: [index.ts:2078](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2078)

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

Defined in: [index.ts:2088](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2088)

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

Defined in: [index.ts:2100](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2100)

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

Defined in: [index.ts:2110](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2110)

The input the command takes, as up to 8 named values the chat can fill in. A command that
needs input and has no `args` is open to the chat only if it asks the writer itself. Added
in 0.100.0.

#### Example

```ts
// manifest.json: { "id": "notes:open-day", "title": "Open Day", "args": { "date": { "type": "string", "description": "YYYY-MM-DD", "required": true } } }
const command: CommandContribution = { id: 'notes:open-day', title: 'Open Day', args: { date: { type: 'string', description: 'YYYY-MM-DD', required: true } } }
```
