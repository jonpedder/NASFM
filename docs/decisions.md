# Architecture decision log

## ADR-001 — Umbrella program, not replacement application

**Decision:** Establish NASFM as an umbrella program and reuse the existing Resource Request System as an operational component.  
**Reason:** Preserve working capability while introducing shared governance, identifiers, and contracts.  
**Consequence:** Adaptation happens in the component repository; this scaffold does not copy its code.

## ADR-002 — Separate status, readiness, eligibility, and assignment

**Decision:** Model these as distinct facts and decisions.  
**Reason:** Availability does not establish capability, eligibility, or authority to deploy.  
**Consequence:** Forms, dashboards, APIs, and tests must not collapse the concepts.

## ADR-003 — Append operational history

**Decision:** Status, credentials, assignments, and movements use temporal/history records with correction or supersession.  
**Reason:** Operational truth and audit need provenance and time context.  
**Consequence:** Current-state views are derived; destructive updates are exceptions.

## ADR-004 — Versioned many-to-many crosswalk

**Decision:** NERIS–FEMA mappings are versioned many-to-many relationships.  
**Reason:** Similar labels do not prove semantic equivalence.  
**Consequence:** ETL preserves source values and routes ambiguity to stewardship.

## ADR-005 — Static public site with no external runtime dependencies

**Decision:** GitHub Pages serves root HTML/CSS/minimal JavaScript.  
**Reason:** Reduce supply-chain and availability dependencies for the public architecture site.  
**Consequence:** The site contains no live counts or protected data.

## ADR-006 — Popup OAuth callback

**Decision:** Use the exact callback `https://jonpedder.github.io/NASFM/oauth-callback.html` for the current ArcGIS JS popup pattern.  
**Reason:** Keep callback behavior narrow and avoid token handling.  
**Consequence:** It requires a connected opener and contains no client secret.