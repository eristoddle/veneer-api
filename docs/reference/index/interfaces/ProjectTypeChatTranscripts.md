# Interface: ProjectTypeChatTranscripts

Defined in: [index.ts:3565](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3565)

How a project type takes a saved chat as one of its documents (Epic 33). Added in 0.59.0.

## Properties

### template

> **template**: `string`

Defined in: [index.ts:3574](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3574)

The ID of one of the type's own `templates`. Its pattern names the file (the date is today's)
and its body is written first; the conversation follows it. If the file exists, the
conversation is added at the end. Added in 0.59.0.

#### Example

```ts
const template: string = 'chat'
```
