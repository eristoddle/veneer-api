# Interface: ProjectTypeKeepRule

Defined in: [index.ts:3496](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3496)

One front matter pair that keeps a file from models (Story 49.1). Added in 0.66.0.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3503](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3503)

The front matter key, such as `context`.

#### Example

```ts
const key: string = 'context'
```

***

### values

> **values**: `string`[]

Defined in: [index.ts:3510](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3510)

The values that keep the file out, matched ignoring case.

#### Example

```ts
const values: string[] = ['never']
```
