# Interface: SecondOpinionOffer

Defined in: [index.ts:2786](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2786)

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

Defined in: [index.ts:2788](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2788)

What the writer (or the plugin) asked for, as the first model was given it.

***

### work

> **work**: `string`

Defined in: [index.ts:2790](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2790)

The work to review, plain text; up to 30,000 characters (more is cut).

***

### context?

> `optional` **context?**: `string`

Defined in: [index.ts:2792](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2792)

The context the first model had, if any; up to 6,000 characters.
