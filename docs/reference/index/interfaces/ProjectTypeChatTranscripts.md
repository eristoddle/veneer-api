# Interface: ProjectTypeChatTranscripts

Defined in: [index.ts:3460](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3460)

How a project type takes a saved chat as one of its documents (Epic 33). Added in 0.59.0.

## Properties

### template

> **template**: `string`

Defined in: [index.ts:3469](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3469)

The ID of one of the type's own `templates`. Its pattern names the file (the date is today's)
and its body is written first; the conversation follows it. If the file exists, the
conversation is added at the end. Added in 0.59.0.

#### Example

```ts
const template: string = 'chat'
```
