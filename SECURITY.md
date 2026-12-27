# Security policy

Security fixes target the current default branch. Older snapshots have no separate maintenance commitment.

## Report privately

In this repository, choose **Security → Report a vulnerability** if available. If unavailable, request a private contact channel from the maintainer without disclosing any details publicly. Never attach account exports, cookies, invite codes, recovery codes, student records or real documents.

Include the affected commit, environment, expected behavior, observed impact and a minimal reproduction using only disposable local accounts. Avoid testing the hosted service or accessing another person's data. Please allow time for a fix before public disclosure.

## Maintainer response

Acknowledge reports privately, assess affected versions, reproduce locally and coordinate a fix and regression test. Agree on disclosure timing with the reporter. If a credential is exposed, revoke or rotate it first, assess access logs and remove the material from files and history before further distribution.

## Development boundaries

Keep development servers on loopback. Use local D1 only. A browser-based coach can download remote model assets, and imported material is stored through the app API. Never use private notes as fixtures. Review dependency advisories and vendored assets separately before each release.

## Security regression checks

Run `npm ci --ignore-scripts`, `npm audit --audit-level=moderate`, `npm test`, `npm run setup` and `npm run test:built`. CI checks the full lockfile including development packages. The overrides for esbuild under @esbuild-kit/core-utils and fflate under satori address GHSA-67mh-4wv8-2f99 and GHSA-px8p-9vwx-vf98. Reassess them when upstream requirements change.

The Worker generates a fresh script nonce for HTML, restricts framing and form destinations, and disables HTML caching. Check browser console messages after changes to rendering or third-party resources. The model worker downloads assets separately. Audit its dependencies and the vendored parsers independently of npm.

## Production changes

Use the existing Worker project and verify its active version, bindings, secrets, routes and rollback version before changing traffic. The checked-in DB identifier is for local emulation only. Never deploy it to replace a production binding. Test a candidate with synthetic data in an isolated environment first. Verify the public page, authenticated saves and sign-out after rollout. Restore the previous Worker version if those checks fail.
