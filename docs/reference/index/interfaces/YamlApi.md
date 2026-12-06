# Interface: YamlApi

Defined in: [index.ts:6440](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6440)

YAML reading and writing (`api.yaml`). Added in 0.68.0.

## Methods

### parse()

> **parse**(`text`): `unknown`

Defined in: [index.ts:6450](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6450)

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

Defined in: [index.ts:6459](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6459)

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
