# Interface: SecondOpinionOffer

Defined in: [index.ts:2771](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2771)

What a row hands the kernel so the writer can ask for a Second opinion on it (0.98.0): the ask
the work answered, the work itself (a saved report's text, say), and optionally the context the
first model had. Nothing is sent when a plugin sets it: the kernel draws a "Second opinion"
button on that row, and only the writer pressing it starts the review, after the same send
question as the chat's own button.

## Example

```ts
const offer: SecondOpinionOffer = {
  request: 'Check this draft for AI writing',
  work: 'Sapling scored it 82% likely AI. Flagged: "First, it is important to note".'
}
api.surfaces.setView('my-plugin:panel', {
  kind: 'list',
  items: [{ id: 'second', label: '', secondOpinion: offer }]
})
```

## Properties

### request

> **request**: `string`

Defined in: [index.ts:2773](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2773)

What the writer (or the plugin) asked for, as the first model was given it.

***

### work

> **work**: `string`

Defined in: [index.ts:2775](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2775)

The work to review, plain text; up to 30,000 characters (more is cut).

***

### context?

> `optional` **context?**: `string`

Defined in: [index.ts:2777](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2777)

The context the first model had, if any; up to 6,000 characters.
