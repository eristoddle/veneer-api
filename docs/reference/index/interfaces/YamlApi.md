# Interface: YamlApi

Defined in: [index.ts:6004](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6004)

YAML reading and writing (`api.yaml`). Added in 0.68.0.

## Methods

### parse()

> **parse**(`text`): `unknown`

Defined in: [index.ts:6014](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6014)

Parses YAML text to plain values, the same as `parseYaml`. Bad YAML rejects `yaml/invalid`
with the line in the message.

#### Parameters

##### text

`string`

#### Returns

`unknown`

#### Example

```ts
const config = api.yaml.parse('title: Blog\n') as { title: string }
```

***

### stringify()

> **stringify**(`value`): `string`

Defined in: [index.ts:6023](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6023)

Writes a plain value as YAML text, the same as `stringifyYaml`.

#### Parameters

##### value

`unknown`

#### Returns

`string`

#### Example

```ts
const text = api.yaml.stringify({ tags: ['a', 'b'] })
```
