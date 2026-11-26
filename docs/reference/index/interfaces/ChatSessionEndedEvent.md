# Interface: ChatSessionEndedEvent

Defined in: [index.ts:5874](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5874)

What `api.chat.onSessionEnded` hears (Epic 33). Added in 0.59.0.

## Properties

### saved

> **saved**: `boolean`

Defined in: [index.ts:5881](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5881)

Whether the writer saved the transcript. A discarded session reports false. Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => console.log(event.saved ? 'Saved' : 'Not saved'))
```

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:5890](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L5890)

The saved document's API path, when `saved` is true. Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => {
  if (event.path !== undefined) console.log(`Transcript at ${event.path}`)
})
```
