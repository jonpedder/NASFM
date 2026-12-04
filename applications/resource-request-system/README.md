# Resource Request System integration

**Status:** Existing component

## Purpose

Reuse the existing Resource Request System as an operational component of the NASFM umbrella program rather than copying its code into this repository.

- Deployed app: <https://jonpedder.github.io/resource-asset-management/>
- Source repository: <https://github.com/jonpedder/resource-asset-management>

## Inputs and outputs

The component currently accepts operational request/resource inputs defined by its own implementation. The target integration will exchange stable department, resource, incident, request, and assignment identifiers through documented contracts while preserving source values, timestamps, and decision authority.

## Dependencies

Shared NASFM schema/domains; OAuth and organization configuration; environment-specific service bindings; crosswalk release; Workflow Manager handoffs; application owner approval; licensing and security review.

## Adaptation plan

1. Inventory the existing app's fields, workflows, identity assumptions, and service dependencies.
2. Map to the shared schema without silently renaming or losing source semantics.
3. Add adapters and feature flags in the existing repository, not copied code here.
4. Separate availability, readiness, eligibility, request, and assignment states.
5. Add source/freshness labels, authority caveats, idempotent writes, and audit identifiers.
6. Pilot in non-production, reconcile outcomes, and preserve a rollback path.

## Acceptance criteria

- Existing operational behavior remains available during controlled migration.
- Contract tests prove identifier, status, and request round trips.
- No client secret, token, portal item ID, or production binding enters this scaffold.
- Department boundaries and assigning-authority decisions are enforced server-side where possible.
- UI never represents a recommendation or availability observation as dispatch.
- Accessibility, failure, stale-data, and signed-out states pass review.