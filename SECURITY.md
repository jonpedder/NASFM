# Security policy

## Project status

This repository is an initial public architecture/scaffold, not a production registry, dispatch system, or live operational service. Do not submit real incidents, resource locations, credentials, personal information, unapproved portal item IDs, tokens, response hashes, client secrets, or other secrets in issues, tests, examples, or pull requests. The configured ArcGIS browser client ID is a public application identifier and may be versioned; it is not an authentication secret.

## Reporting a vulnerability

Report suspected vulnerabilities privately to the repository owner through GitHub's private vulnerability reporting feature when enabled. If it is unavailable, use an approved private organizational channel; do not open a public issue containing exploit details or sensitive data. Include affected file/version, impact, reproduction steps using synthetic data, and a safe contact method.

## Supported versions

Before a production release policy exists, only the current default branch is considered for security fixes. Public Pages content is informational. ArcGIS services and the existing Resource Request System maintain their own operational ownership and response procedures.

## Baseline controls

- Exact HTTPS OAuth redirects and public-client flow; no client secret in static content.
- Least privilege, department-scoped access, MFA where supported, and periodic access review.
- Separate development, test, and production configuration.
- Minimum-necessary data, explicit retention, protected evidence, and generalized public locations.
- Dependency-free public runtime; CI validates structure, callback behavior, local assets, JSON, and caveats.
- Secret scanning and signed-out exposure testing before public release.

If a secret is exposed, revoke/rotate it first, then remove it from current and historical content under the responsible platform's incident procedure.