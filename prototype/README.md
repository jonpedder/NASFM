# NASFM Resource Coordination Prototype

This organization-authenticated ArcGIS web application adapts the proven Resource Request System as the operational component of the NASFM Phase I architecture.

## Live prototype

<https://jonpedder.github.io/NASFM/prototype/>

The static Pages application is public, but its operational Web Map, feature service, Workflow Manager item, and role groups are restricted to authorized members of the ArcGIS organization.

## Reused operational capabilities

- ArcGIS OAuth sign-in and group-based personas
- Resource and facility map with live organization data
- NERIS department, station, contact, and apparatus discovery
- NERIS routing, ranking, selection, and reporting
- ICS 213RR-style request creation
- Workflow Manager job creation, verification, approval, denial, and audit history
- Assignment and movement tracking
- PDF and CSV reporting, including high-resolution maps
- Operator settings and complete/per-section help PDF export

## ArcGIS bindings

- Portal: `https://publicsafety.maps.arcgis.com`
- OAuth public client ID: `2eURPxapfMdaZiS7`
- OAuth callback: `https://jonpedder.github.io/NASFM/oauth-callback.html`
- NASFM prototype Web Map: `31c460526ac34b62b0a492fdf8299a13` (organization shared)
- Resource service item: `6cca40eeed1d4fb39c0885f4ffd223f3` (organization shared)
- Workflow Manager item: `404315b1c9cc460681310d32f4c348ec` (organization shared)

Item IDs and the browser OAuth client ID are public identifiers, not secrets. No token or client secret is stored in this repository.

## Scope boundary

This prototype demonstrates discovery, requests, review, mapping, movement, and reporting. It does not make the displayed status a dispatch authority, does not guarantee availability, and does not yet deploy the planned NASFM shared registry, credential/eligibility model, Survey123 forms, Hub site, native Dashboards, or automated versioned NERIS-FEMA crosswalk. Those remain separate Phase I implementation workstreams.

## Configuration isolation

The prototype uses the local-storage key `nasfm-prototype-config-overrides-v1`, intentionally separate from the existing Resource Request System. Its OAuth popup returns through the registered repository-root callback rather than an unregistered nested callback.
