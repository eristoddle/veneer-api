# Interface: YamlApi

Defined in: [index.ts:6462](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6462)

YAML reading and writing (`api.yaml`). Added in 0.68.0.

## Methods

### parse()

> **parse**(`text`): `unknown`

Defined in: [index.ts:6472](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6472)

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

Defined in: [index.ts:6481](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6481)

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
