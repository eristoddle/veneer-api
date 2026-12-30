# Interface: ProjectTypeChatTranscripts

Defined in: [index.ts:3975](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3975)

How a project type takes a saved chat as one of its documents (Epic 33). Added in 0.59.0.

## Properties

### template

> **template**: `string`

Defined in: [index.ts:3984](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L3984)

The ID of one of the type's own `templates`. Its pattern names the file (the date is today's)
and its body is written first; the conversation follows it. If the file exists, the
conversation is added at the end. Added in 0.59.0.

#### Example

```ts
const template: string = 'chat'
```
