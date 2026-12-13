# Code0 activities

## Setup
1. In VS Code press Ctrl+P and run `ext install frigga.code0`.
2. Sign in to Frigga, then connect a free OpenRouter account in Code0 settings.
3. Commit the project first (Code0 indexes committed code), then add the repository with + in its Files view.

Fill "Verified" and "Outcome" only with what you saw. Commit after each task and keep a screenshot.

## 1. Application understanding
Prompt: "Trace what happens when I change an application's status, from React to MongoDB. Name each file."
Check: follow those files yourself.
- How it helped:
- Verified:
- Outcome:

## 2. Testing
Prompt: "Add tests to server/tests/api.test.js for duplicate email (409) and an invalid application id (400)."
Check: `npm test`; make one assertion wrong and confirm it fails.
- How it helped:
- Verified:
- Outcome:

## 3. Component development
Prompt: "Create components/ExportButton.jsx that downloads the filtered applications as CSV. Escape quotes and block spreadsheet formula injection."
Check: open the CSV; try a company named =1+1.
- How it helped:
- Verified:
- Outcome:

## 4. API and database
Prompt: "Add an optional ?status= filter to GET /api/applications, reject unknown values, and add a test."
Check: run tests; confirm one user still cannot see another's data.
- How it helped:
- Verified:
- Outcome:

## 5. Debugging and security review
Prompt: "Review the auth and application controllers for security problems. Rate each and propose the smallest fix."
Check: reproduce a finding before fixing it.
- How it helped:
- Verified:
- Outcome:
