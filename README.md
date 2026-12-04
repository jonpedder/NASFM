# NASFM Resource Coordination Program

> **Initial architecture and scaffold only.** This repository is not a production registry, source of record, dispatch system, or representation of real-time resource availability.

## Mission

Provide the National Association of State Fire Marshals (NASFM) with a governed umbrella program for discovering, qualifying, requesting, and coordinating fire-service resources while reusing the existing Resource Request System as an operational component.

## Scope

Phase I establishes a public program entry point, department-managed resource registry and status workflows, request intake, shared data services, native dashboards, a versioned NERIS–FEMA typing crosswalk, and review/approval orchestration. It deliberately separates authoritative department records, operational observations, eligibility evidence, and assignment decisions.

## Architecture

- **ArcGIS Hub Premium**: public and member-facing program gateway, content discovery, and engagement.
- **Survey123**: three focused workflows for resource registration, status updates, and requests.
- **Shared feature services/tables**: governed Departments, Resources, history, credentials, incidents, requests, assignments, movements, and crosswalk records.
- **ArcGIS Dashboards**: role-appropriate situational views without claiming dispatch authority.
- **ArcGIS Workflow Manager**: verification, exception, approval, and handoff workflows.
- **NERIS–FEMA crosswalk/ETL**: versioned, reviewable, many-to-many translation; never assumed to be direct equivalence.
- **Existing Resource Request System**: retained and adapted as an operational component rather than copied into this repository.
- **Later phases**: integration automation, then AVL/ArcGIS Velocity where policy, licensing, and data-sharing agreements permit.

See [solution architecture](architecture/solution-architecture.md), [security and governance](architecture/security-and-governance.md), and the [data model](data-model/README.md).

## Phased roadmap

1. **Phase I — Foundation:** governance, shared schema, Hub, Survey123 forms, dashboards, crosswalk, Workflow Manager, and controlled integration with the existing app.
2. **Phase II — Automation:** validated APIs/ETL, notifications, quality checks, partner integrations, and measured operational pilots.
3. **Phase III — Mobility:** optional AVL/telemetry ingestion and Velocity analytics with explicit retention, consent, security, and dispatch boundaries.

Full roadmap: [docs/roadmap.md](docs/roadmap.md).

## Public endpoints

- Project Pages site: <https://jonpedder.github.io/NASFM/>
- **Primary OAuth redirect/callback:** <https://jonpedder.github.io/NASFM/oauth-callback.html>
- ArcGIS public client ID: `2eURPxapfMdaZiS7`
- Existing deployed Resource Request System: <https://jonpedder.github.io/resource-asset-management/>

The public-client configuration is recorded in [`config/oauth.json`](config/oauth.json). OAuth registration details are in [deployment/oauth.md](deployment/oauth.md). A browser client ID is a public identifier, not a secret; no client secret belongs in this repository or Pages deployment.

## Project structure

```text
.github/workflows/          Pages validation and deployment
applications/               Existing operational component integration notes
architecture/               Solution, security, and governance decisions
assets/                     Public site CSS and JavaScript
config/                     Public browser OAuth configuration
dashboards/                 Native dashboard design package
data-model/                 Schema, domains, and machine-readable specification
deployment/                 Environment and OAuth guidance
docs/                       Roadmap, traceability, decisions
hub/                        Hub Premium implementation package
neris-fema-crosswalk/       Versioned crosswalk template and stewardship
survey123/                  Registry, status, and request form packages
tests/                      Dependency-free Node tests
workflow-manager/           Verification and approval workflow package
```

## Authority and operational caveats

Department-designated stewards remain responsible for authoritative department and resource facts. Status reports are time-bound operational observations and must show source and freshness. Credential records support eligibility review but do not by themselves authorize deployment. A displayed resource is **not dispatched, assigned, reserved, or guaranteed available** until the responsible authorities complete their established process.

This scaffold contains no production data, secrets, protected portal item IDs, tokens, or live service bindings. It contains the ArcGIS browser application's public OAuth client ID and exact redirect URI; neither is a secret. ArcGIS Hub Premium, Survey123, Dashboards, Workflow Manager, Velocity, hosting, identity, and partner systems have separate licensing and entitlement requirements that must be validated before implementation.

## Local validation

Requires Node.js 22 or a compatible current Node release.

```bash
npm test
node --check assets/app.js
node -e "JSON.parse(require('fs').readFileSync('data-model/nasfm-schema.json','utf8'))"
```

## Status

Initial public architecture/scaffold. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).