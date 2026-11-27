# Interface: TextChange

Defined in: index.ts:4200

One replacement in the editor text: the span `from`..`to` (offsets into the current text,
`\n` line endings) becomes `text`. An insert has `from === to`; a delete has `text === ''`.

## Properties

### from

> **from**: `number`

Defined in: index.ts:4201

***

### to

> **to**: `number`

Defined in: index.ts:4202

***

### text

> **text**: `string`

Defined in: index.ts:4203
