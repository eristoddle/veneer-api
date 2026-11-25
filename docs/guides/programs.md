# Running programs the writer has installed

A plugin can run a program that is already installed on the writer's computer, such as `git` or `pandoc`, with `api.programs` (API 0.68.0). Veneer never bundles, installs, or updates these programs. If one is missing, your plugin finds out and says so.

## Declare it

Every program a plugin runs is named in the manifest's `programs` list, up to 8. Each has a bare `name` (no path, no folders) and a one-sentence `reason` of at most 120 characters. The plugin's details page shows each as "Runs git on this Mac: <reason>", so the writer sees it before turning the plugin on. Running or asking about a program that is not declared rejects with `plugin/undeclared-contribution`.

## Ask, then run

`api.programs.available(name)` resolves with `found`, and when it is found, its `path` and the first line of its `--version`. Asking is quiet: it never raises a notice.

`api.programs.run(name, args, options)` runs the program with an argument array (there is no shell, so nothing in `args` is interpreted), in the project folder, and resolves with `{ code, stdout, stderr }`. A non-zero exit code resolves; it does not reject, so check `code`. `options` are `cwd` (a folder inside the project), `input` (text for standard input), `timeoutMs` (default 30,000, at most 120,000), and `signal` (an `AbortSignal` that stops the process).

## Errors

A failed run rejects with a code from `PROGRAM_ERROR`: `program/not-found`, `program/timed-out`, `program/too-large` (over 8 MiB of output), `program/out-of-scope` (`cwd` outside the project), `program/failed`, and `program/no-project`. The first time a program is missing in a session, Veneer raises one notice naming your plugin.

## Rules to keep in mind

- Programs run only in the open project's folder, never elsewhere on the disk.
- The program is found on the writer's usual search path; your plugin cannot choose a different copy.
- Output is text. Do not send document text you were told to keep from models anywhere a program might upload it.
- Test with the fake host: `createFakeHost({ programs: { results: [...] } })` in [testing](testing.md) answers `available` and `run` without starting anything.
