# Function: parseWikiInner()

> **parseWikiInner**(`inner`): [`WikiParts`](../interfaces/WikiParts.md)

Defined in: [index.ts:442](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L442)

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
