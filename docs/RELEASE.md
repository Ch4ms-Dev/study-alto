# Release checklist

## Before a release

1. Check redistribution rights for illustrations, fonts, study material and third-party software against [the notices](../THIRD_PARTY.md).
2. Inspect the staged diff and exclude local databases, personal material and credentials.
3. Review the CI results and verify local screenshots and links.
4. Check the security reporting channel and release notes. Tag the reviewed commit. Keep deployment to the live Worker separate.

## Local verification

Run these commands in a clean checkout with Node.js 24.

```sh
npm ci --ignore-scripts
npm audit --audit-level=moderate
npm run lint
npm test
npm run setup
npm run test:built
```

Use a fresh local database. Confirm the welcome screen loads, sign in with synthetic data, add a study block and reopen it. Check the French and English views. Never run the test suite against a production account.
