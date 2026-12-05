# Interface: ChatSessionEndedEvent

Defined in: [index.ts:6074](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L6074)

What `api.chat.onSessionEnded` hears (Epic 33). Added in 0.59.0.

## Properties

### saved

> **saved**: `boolean`

Defined in: [index.ts:6081](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L6081)

Whether the chat was saved as markdown (true) or deleted (false). Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => console.log(event.saved ? 'Saved' : 'Not saved'))
```

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6090](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L6090)

The saved document's API path, when `saved` is true. Added in 0.59.0.

#### Example

```ts
api.chat.onSessionEnded((event) => {
  if (event.path !== undefined) console.log(`Transcript at ${event.path}`)
})
```
