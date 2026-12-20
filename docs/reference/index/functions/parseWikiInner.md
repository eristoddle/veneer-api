# Function: parseWikiInner()

> **parseWikiInner**(`inner`): [`WikiParts`](../interfaces/WikiParts.md)

Defined in: [index.ts:442](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L442)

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
