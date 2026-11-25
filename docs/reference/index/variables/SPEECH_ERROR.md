# Variable: SPEECH\_ERROR

> `const` **SPEECH\_ERROR**: `object`

Defined in: [index.ts:5954](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L5954)

Error codes `api.speech` rejects with (Epic 50). Added in 0.67.0.

## Type Declaration

### busy

> `readonly` **busy**: `"speech/busy"` = `'speech/busy'`

Another listening session is open in this window.

### permissionDenied

> `readonly` **permissionDenied**: `"speech/permission-denied"` = `'speech/permission-denied'`

The writer or the system did not allow the microphone.

### noMicrophone

> `readonly` **noMicrophone**: `"speech/no-microphone"` = `'speech/no-microphone'`

No input device was found.

### modelMissing

> `readonly` **modelMissing**: `"speech/model-missing"` = `'speech/model-missing'`

The model is not downloaded and the writer chose not to download it.

### failed

> `readonly` **failed**: `"speech/failed"` = `'speech/failed'`

The model failed while turning the audio into text.

### unavailable

> `readonly` **unavailable**: `"speech/unavailable"` = `'speech/unavailable'`

Speech has no build for this computer.
