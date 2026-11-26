# Variable: SPEECH\_ERROR

> `const` **SPEECH\_ERROR**: `object`

Defined in: [index.ts:5964](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5964)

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
