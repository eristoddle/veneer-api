# Interface: PluginSummary

Defined in: [index.ts:5991](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5991)

A read-only summary of one plugin or theme the app knows about (Epic 35). Added in 0.60.0.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:5993](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5993)

Lowercase-hyphen ID.

***

### name

> **name**: `string`

Defined in: [index.ts:5994](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5994)

***

### version

> **version**: `string`

Defined in: [index.ts:5995](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5995)

***

### description

> **description**: `string`

Defined in: [index.ts:5997](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5997)

The manifest's one-line description, or an empty string.

***

### kind

> **kind**: [`PluginKind`](../type-aliases/PluginKind.md)

Defined in: [index.ts:5999](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5999)

`theme` for a package that contributes only themes and colors, else `plugin`.

***

### tier

> **tier**: [`PluginTier`](../type-aliases/PluginTier.md)

Defined in: [index.ts:6000](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6000)

***

### enabled

> **enabled**: `boolean`

Defined in: [index.ts:6002](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6002)

False while the writer has switched it off or it failed to load.

***

### contributions

> **contributions**: `Record`\<`string`, `number`\>

Defined in: [index.ts:6004](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6004)

How many of each contribution kind it declares (`commands: 3`); kinds with none are left out.
