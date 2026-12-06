# Interface: ProjectTypeKeepRule

Defined in: [index.ts:3593](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3593)

One front matter pair that keeps a file from models (Story 49.1). Added in 0.66.0.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3600](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3600)

The front matter key, such as `context`.

#### Example

```ts
const key: string = 'context'
```

***

### values

> **values**: `string`[]

Defined in: [index.ts:3607](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3607)

The values that keep the file out, matched ignoring case.

#### Example

```ts
const values: string[] = ['never']
```
