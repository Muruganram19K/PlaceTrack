# Testing

## Results of the starter code (13 Dec 2026)
Run by Claude in a Linux sandbox. Re-run on your machine.

| Check | Result |
|---|---|
| API tests: auth guard, validation, ownership, CRUD, bad login (3 tests) | Pass |
| Production build of the client | Pass |
| Browser: register, add 3, search, change status, delete | Pass |
| 360px width, no horizontal scroll | Pass |
| Page errors in the browser | None |

Not covered by the browser run: editing through the form, logout, a second account in the UI.

## Bug fixed during testing
None found in app code. The test database download was blocked in the sandbox, so a local `mongod` was supplied with `MONGOMS_SYSTEM_BINARY`.
