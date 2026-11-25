# Variable: CLIPBOARD\_ERROR

> `const` **CLIPBOARD\_ERROR**: `object`

Defined in: [index.ts:7225](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L7225)

Why an `api.clipboard` call was refused.

## Type Declaration

### invalid

> `readonly` **invalid**: `"clipboard/invalid"` = `'clipboard/invalid'`

The text or HTML is not a string, or is over `MAX_CLIPBOARD_BYTES`.

### badImage

> `readonly` **badImage**: `"clipboard/bad-image"` = `'clipboard/bad-image'`

`writeImage` was given a path that is not an image inside the open project.

### failed

> `readonly` **failed**: `"clipboard/failed"` = `'clipboard/failed'`

The system clipboard could not be read or written.
