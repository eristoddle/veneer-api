# Function: parseWikiInner()

> **parseWikiInner**(`inner`): [`WikiParts`](../interfaces/WikiParts.md)

Defined in: [index.ts:442](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L442)

Reads the text between `[[` and `]]` into its target, heading, and alias. Pure.

## Parameters

### inner

`string`

## Returns

[`WikiParts`](../interfaces/WikiParts.md)

## Example

```ts
const { target, heading, alias } = parseWikiInner('chapters/one#Opening|the start')
console.log(target, heading, alias) // 'chapters/one' 'Opening' 'the start'
```
