# NASFM shared data model

**Status:** Planned. This is a technology-neutral project schema, not an ArcGIS REST service definition or a production source of record.

## Design goals

- Stable UUID-style keys independent of ArcGIS object IDs
- Department ownership and scoped editing
- Append-oriented status, credential, assignment, and movement history
- Source, verification, temporal validity, and schema version on consequential records
- Explicit separation of **status** (latest observation), **readiness** (capability/condition assessment), and **eligibility** (credential/policy result)
- Versioned, many-to-many NERIS–FEMA mappings

## Entities

| Entity | Purpose |
|---|---|
| Departments | Owning/participating organization and stewardship metadata |
| Resources | Department-owned resource identity and declared capabilities |
| FEMA_Typing_Crosswalk | Versioned NERIS-to-FEMA mappings with review state |
| Resource_Status_History | Immutable operational observations and readiness assessments |
| Eligibility_Credentials | Credential/evidence references and eligibility windows |
| Incidents | Minimal incident context for a request |
| Resource_Requests | Requested capability, quantity, location, time, and workflow state |
| Assignments | Explicit authority decision linking request and resource |
| Movements | Optional assignment-linked movement observations, not dispatch commands |

Canonical fields and relationships are in [schema.md](schema.md), domains in [domains.md](domains.md), and the concise machine-readable specification in [nasfm-schema.json](nasfm-schema.json).

## Lifecycle rule

A resource can exist without a current status, can be operationally available but not eligible for a requested role, and can be eligible but not available. Only an approved Assignment records a coordination decision; local dispatch and incident command remain authoritative.