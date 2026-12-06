# Interface: AiApi

Defined in: [index.ts:6573](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6573)

Whether AI features are on (Epic 12).

## Methods

### enabled()

> **enabled**(): `boolean`

Defined in: [index.ts:6584](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6584)

Whether AI features are on. While they are off the kernel already hides every contribution
the manifest marks `usesAI`; use this to leave AI rows out of data you hand the kernel, such
as a surface's items or palette items.

#### Returns

`boolean`

#### Example

```ts
const rows: ViewItem[] = [{ id: 'plain', label: 'Plain row' }]
if (api.ai.enabled()) rows.push({ id: 'ask', label: 'Ask the model' })
```

***

### onChanged()

> **onChanged**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6593](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6593)

Calls `listener` each time the writer turns AI features on or off, with the new state. The
subscription ends when you dispose it or the plugin unloads.

#### Parameters

##### listener

(`enabled`) => `void`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.ai.onChanged((on) => console.log(on ? 'AI is on' : 'AI is off'))
```

***

### onModelTool()

> **onModelTool**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6609](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6609)

Answers the model's calls to one of this plugin's declared `contributes.modelTools`. The
handler gets the arguments the model gave (checked against the declared parameters: strings
and numbers only) and returns plain text, at most `MAX_MODEL_TOOL_RESULT` characters (longer
is cut). A throw becomes a short error sentence for the model. Rejects
`plugin/undeclared-contribution` for an ID the manifest does not declare. The handler ends
when you dispose the subscription or the plugin unloads. Never called
while AI features are off or from a `/` tool run (Story 27.2). The writer's answer to "Let
the model use this tool?" also covers the network the handler needs (`api.net.fetch` asks no
separate question while it answers), but local addresses still need the writer's allowance.

#### Parameters

##### id

`string`

##### handler

[`ModelToolHandler`](../type-aliases/ModelToolHandler.md)

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.ai.onModelTool('notes:find', async (args) => `Found nothing for ${String(args.query)}.`)
```

***

### onPromptContext()

> **onPromptContext**(`handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6629](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6629)

Adds this plugin's project-type context to a plain-words request in the selection box (Epic
46.3, 0.64.0). The manifest names the type in `contributes.promptContext`; when the open
project is that type, or one that extends it, and the writer sends a request, the kernel
calls the handler with the open file's path and the selection and waits at most
`PROMPT_CONTEXT_TIMEOUT_MS` (no answer in time means none, and the request goes without it).
The handler returns the context as `text` and a list of `items` (what it holds and how many
words, which the box's context line counts and opens to), or `null` for none. Only one
plugin's context is used: the one whose type is nearest in the open type's chain, the first
enabled on a tie. Text tools get nothing new. Rejects `plugin/undeclared-contribution` when
the manifest has no `promptContext`. The subscription ends when you dispose it or the plugin unloads. Logs never hold the context text.

#### Parameters

##### handler

[`PromptContextHandler`](../type-aliases/PromptContextHandler.md)

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.ai.onPromptContext(({ path }) => {
  if (!path.startsWith('Manuscript/')) return null
  return { text: 'The story is set in 1920s Paris.', items: [{ label: 'Setting', words: 6 }] }
})
```

***

### onRewriteMarks()

> **onRewriteMarks**(`handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:6650](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6650)

Marks words in each rewrite option the selection box offers (Story 60.3, 0.76.0), such as
typical AI phrasing. The manifest declares `contributes.rewriteMarks` (one per plugin, with a
`label`); when a rewrite finishes, the kernel calls the handler once per option with the
option's `text` and the writer's `original` selection, and waits at most
`PROMPT_CONTEXT_TIMEOUT_MS` for all of them (no answer in time means no marks). Return the
marks as offsets into `text`, each with a short `note` (at most `MAX_REWRITE_MARK_NOTE`
characters). The kernel draws a wavy underline, and only where the mark covers words the
rewrite added, so a phrase the writer already had is never flagged. It runs whether AI
features are on or off, and a mark only explains: nothing is rewritten for the writer. Rejects
`plugin/undeclared-contribution` when the manifest has no `rewriteMarks`. The subscription
ends when you dispose it or the plugin unloads. Logs never hold the text.

#### Parameters

##### handler

[`RewriteMarksHandler`](../type-aliases/RewriteMarksHandler.md)

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.ai.onRewriteMarks(({ text }) => {
  const at = text.indexOf('delve')
  return at === -1 ? [] : [{ from: at, to: at + 5, note: 'Stock word' }]
})
```

***

### describeModelTool()

> **describeModelTool**(`id`, `detail`): `void`

Defined in: [index.ts:6662](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6662)

Says what a model tool will reach right now, for the writer's permission question: the card
asks "Let the model use <plugin>: <tool name>?" and adds "It would search <detail>." Keep it
a short phrase such as `your Obsidian vault and Joplin`; more than 120 characters or a line
break is cut. Call it in `onload` and again when the answer changes. Rejects
`plugin/undeclared-contribution` for an ID the manifest does not declare.

#### Parameters

##### id

`string`

##### detail

`string`

#### Returns

`void`

#### Example

```ts
api.ai.describeModelTool('notes:find', 'your Obsidian vault')
```
