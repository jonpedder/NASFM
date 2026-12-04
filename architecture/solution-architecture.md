# Solution architecture

## Status and boundary

This is a target architecture for an initial umbrella program. It is not a production registry, CAD replacement, dispatch platform, or guarantee of resource availability.

## Experience and workflow layers

1. **ArcGIS Hub Premium** provides the public program page, governed member destinations, documentation, and engagement entry points. Public content must not expose restricted resource, personnel, or incident details.
2. **Survey123** provides purpose-specific forms:
   - resource registry for department-owned facts;
   - status update for time-bound operational observations;
   - resource request for incident need and requested capability.
3. **Native ArcGIS Dashboards** summarize freshness, readiness, verification, request workflow, and exceptions for authorized roles. Every status visualization must expose observation time and source.
4. **ArcGIS Workflow Manager** governs verification, exception handling, approvals, assignment decisions, and completion evidence.
5. The **existing Resource Request System** remains an operational component. It will be adapted through stable service contracts and shared identifiers rather than copied into this scaffold.

## Data and integration layer

Shared hosted feature services/tables implement Departments, Resources, FEMA_Typing_Crosswalk, Resource_Status_History, Eligibility_Credentials, Incidents, Resource_Requests, Assignments, and Movements. Relationships use immutable UUID-style business keys; ArcGIS object IDs are implementation details, not integration keys.

A versioned **NERIS–FEMA crosswalk and ETL** normalizes source values while preserving original values, source version, mapping version, confidence, review state, and effective dates. The mapping is many-to-many and must never infer direct semantic equivalence without stewardship approval.

## Authority boundaries

- Departments own department and resource identity facts within their scope.
- Authorized operational reporters append status observations; they do not overwrite history.
- Credential reviewers verify evidence and eligibility; eligibility does not create an assignment.
- Incident/request coordinators manage needs and recommendations.
- Assigning authorities approve assignments under applicable mutual-aid and incident-command procedures.
- Auditors and program administrators can inspect history without acquiring blanket authority to alter department facts.

## Phases

### Phase I — Foundation

Establish governance, shared data contracts, identity and role mapping, Hub, the three Survey123 projects, native dashboards, Workflow Manager, crosswalk stewardship, retention rules, and controlled integration with the existing app.

### Phase II — Automation

Add scheduled and event-driven ETL, schema validation, deduplication, notification, partner-system interfaces, service monitoring, and a measured pilot. Automation must fail visibly and route exceptions to people.

### Phase III — AVL and Velocity

If approved, ingest minimum-necessary AVL/telemetry through ArcGIS Velocity, apply explicit retention and access controls, and expose delayed or generalized movement views appropriate to role. Telematics may support awareness but do not replace CAD, dispatch, or incident command.

## Quality attributes

- Least privilege and department-scoped editing
- Traceable, append-oriented operational history
- Explicit freshness and verification state
- Stable integration keys and versioned contracts
- Accessible, responsive public and authenticated experiences
- Graceful empty, stale, error, and signed-out states
- Recovery procedures and exportable audit evidence

## Licensing dependencies

Hub Premium, Survey123, Dashboards, hosted services, Workflow Manager, Velocity, organizational identity, geocoding, storage, and partner integrations require separate entitlement and capacity validation. Architecture approval is not a licensing commitment.