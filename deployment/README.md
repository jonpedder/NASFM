# Deployment

**Status:** Planned

## Purpose

Define repeatable promotion of the public site and ArcGIS configuration across isolated development, test, and production environments.

## Inputs and outputs

Inputs: reviewed source, environment-specific non-secret configuration, approved schemas/domains, identity/group mappings, licensing inventory, and release notes. Outputs: validated Pages artifact, deployed ArcGIS items/services, configuration inventory, rollback package, and test evidence.

## Dependencies

GitHub Pages and Actions; Node 22 for static validation; ArcGIS organizational environments and entitlements; release approvers; secret management outside source; backup/export procedures.

## Acceptance criteria

- `npm test` and syntax/JSON checks pass before deployment.
- Public Pages uploads the repository root with no external runtime dependency.
- OAuth callback is exact HTTPS URL documented in [oauth.md](oauth.md).
- No secret, token, client ID, production portal item ID, or private endpoint is committed.
- Promotion, rollback, ownership, retention, and post-deployment smoke tests are documented.
- Public sharing requires explicit approval and signed-out verification.