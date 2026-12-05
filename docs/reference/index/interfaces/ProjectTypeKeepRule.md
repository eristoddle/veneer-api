# Interface: ProjectTypeKeepRule

Defined in: [index.ts:3511](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3511)

One front matter pair that keeps a file from models (Story 49.1). Added in 0.66.0.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3518](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3518)

The front matter key, such as `context`.

#### Example

```ts
const key: string = 'context'
```

***

### values

> **values**: `string`[]

Defined in: [index.ts:3525](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3525)

The values that keep the file out, matched ignoring case.

#### Example

```ts
const values: string[] = ['never']
```
