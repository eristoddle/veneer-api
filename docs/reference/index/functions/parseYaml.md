# Function: parseYaml()

> **parseYaml**(`text`): `unknown`

Defined in: [index.ts:547](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L547)

Parses YAML text (a site's `_config.yml`, a data file) to plain values: maps become objects,
lists arrays, and dates stay text. Pure. Bad YAML throws a `VeneerError` with code
`yaml/invalid` whose message names the line (`Line 3: ...`). Added in 0.68.0. Plugins that do
not bundle this module reach it as `api.yaml.parse`.

## Parameters

### text

`string`

## Returns

`unknown`

## Example

```ts
const config = parseYaml('title: My Blog\ncollections:\n  series:\n    output: true\n')
console.log(config) // { title: 'My Blog', collections: { series: { output: true } } }
```
