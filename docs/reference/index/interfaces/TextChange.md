# Interface: TextChange

Defined in: [index.ts:4288](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L4288)

One replacement in the editor text: the span `from`..`to` (offsets into the current text,
`\n` line endings) becomes `text`. An insert has `from === to`; a delete has `text === ''`.

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4289](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L4289)

***

### to

> **to**: `number`

Defined in: [index.ts:4290](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L4290)

***

### text

> **text**: `string`

Defined in: [index.ts:4291](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L4291)
