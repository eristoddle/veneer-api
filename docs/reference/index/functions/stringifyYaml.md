# Function: stringifyYaml()

> **stringifyYaml**(`value`): `string`

Defined in: [index.ts:570](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L570)

Writes a plain value (objects, arrays, strings, numbers, booleans, null) as YAML text, ending in
a newline. Pure. A value YAML cannot hold throws `yaml/invalid`. Added in 0.68.0. Plugins that
do not bundle this module reach it as `api.yaml.stringify`.

## Parameters

### value

`unknown`

## Returns

`string`

## Example

```ts
console.log(stringifyYaml({ title: 'One', tags: ['a', 'b'] })) // 'title: One\ntags:\n  - a\n  - b\n'
```
