# Interface: ProjectTypeKeepRule

Defined in: [index.ts:3647](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L3647)

One front matter pair that keeps a file from models (Story 49.1). Added in 0.66.0.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3654](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L3654)

The front matter key, such as `context`.

#### Example

```ts
const key: string = 'context'
```

***

### values

> **values**: `string`[]

Defined in: [index.ts:3661](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L3661)

The values that keep the file out, matched ignoring case.

#### Example

```ts
const values: string[] = ['never']
```
