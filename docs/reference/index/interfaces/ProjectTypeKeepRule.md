# Interface: ProjectTypeKeepRule

Defined in: index.ts:3490

One front matter pair that keeps a file from models (Story 49.1). Added in 0.66.0.

## Properties

### key

> **key**: `string`

Defined in: index.ts:3497

The front matter key, such as `context`.

#### Example

```ts
const key: string = 'context'
```

***

### values

> **values**: `string`[]

Defined in: index.ts:3504

The values that keep the file out, matched ignoring case.

#### Example

```ts
const values: string[] = ['never']
```
