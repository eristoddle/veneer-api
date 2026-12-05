# Interface: YamlApi

Defined in: [index.ts:6366](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6366)

YAML reading and writing (`api.yaml`). Added in 0.68.0.

## Methods

### parse()

> **parse**(`text`): `unknown`

Defined in: [index.ts:6376](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6376)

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

Defined in: [index.ts:6385](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6385)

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
