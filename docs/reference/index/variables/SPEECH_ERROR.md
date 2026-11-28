# Variable: SPEECH\_ERROR

> `const` **SPEECH\_ERROR**: `object`

Defined in: [index.ts:6248](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6248)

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

### badWord

> `readonly` **badWord**: `"speech/bad-word"` = `'speech/bad-word'`

A pronunciation's word or sounds-like text is not plain words, or a phrase to say is empty or over 100 characters. Added in 0.89.0.
