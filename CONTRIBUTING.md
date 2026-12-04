# Contributing

Contributions should strengthen the architecture, schema, accessibility, governance, tests, or deployment documentation without implying that the scaffold is operational.

## Before proposing a change

1. Open or reference a narrowly scoped issue without sensitive operational details.
2. Identify affected authority, privacy, licensing, accessibility, and integration boundaries.
3. Use synthetic examples only; never add secrets, client IDs, portal item IDs, tokens, PII, protected locations, or production endpoints.
4. Preserve the distinction among status, readiness, eligibility, request, assignment, movement, and dispatch.
5. Treat NERIS–FEMA mapping as versioned and many-to-many.

## Local checks

Use Node.js 22 or later:

```bash
npm test
npm run check
```

Also review HTML with keyboard-only navigation, narrow/mobile layouts, high zoom, reduced motion, and signed-out assumptions. New public runtime dependencies require an explicit architecture and security decision; the default is no external JS, CSS, font, or CDN dependency.

## Documentation and schema changes

Update requirements traceability and the decision log when behavior or authority changes. Schema/domain changes need rationale, migration/versioning impact, data owner, and backward-compatibility notes. Never change an approved mapping release in place.

## Review expectations

A change is ready when tests pass, links and exact OAuth URL are intact, acceptance criteria are testable, caveats remain visible, and reviewers for security/privacy/accessibility and the relevant operational owner have approved. Public sharing and production deployment require separate authorization.