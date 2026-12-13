# Interface: ProjectTypeChatTranscripts

Defined in: [index.ts:3729](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3729)

How a project type takes a saved chat as one of its documents (Epic 33). Added in 0.59.0.

## Properties

### template

> **template**: `string`

Defined in: [index.ts:3738](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3738)

The ID of one of the type's own `templates`. Its pattern names the file (the date is today's)
and its body is written first; the conversation follows it. If the file exists, the
conversation is added at the end. Added in 0.59.0.

#### Example

```ts
const template: string = 'chat'
```
