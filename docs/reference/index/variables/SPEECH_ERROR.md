# Variable: SPEECH\_ERROR

> `const` **SPEECH\_ERROR**: `object`

Defined in: [index.ts:6085](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6085)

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

### badSkip

> `readonly` **badSkip**: `"speech/bad-skip"` = `'speech/bad-skip'`

`SpeechReadOptions.skip` is not a list of at most 5,000 `{ from, to }` ranges with whole, ordered offsets. Added in 0.86.0.
