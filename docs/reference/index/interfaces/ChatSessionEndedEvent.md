# Interface: ChatSessionEndedEvent

Defined in: [index.ts:5771](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5771)

What `api.chat.onSessionEnded` hears (Epic 33). Added in 0.59.0.

## Properties

### saved

> **saved**: `boolean`

Defined in: [index.ts:5778](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5778)

Whether the writer saved the transcript. A discarded session reports false. Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => console.log(event.saved ? 'Saved' : 'Not saved'))
```

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:5787](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5787)

The saved document's API path, when `saved` is true. Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => {
  if (event.path !== undefined) console.log(`Transcript at ${event.path}`)
})
```
