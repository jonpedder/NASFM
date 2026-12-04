# ArcGIS Workflow Manager

**Status:** Planned

## Purpose

Orchestrate verification, duplicate resolution, mapping exceptions, request triage, assignment approval, and closure with named roles and durable audit evidence.

## Inputs and outputs

Inputs: record IDs, workflow type, department scope, validation results, evidence references, requester/approver roles, and service-level targets. Outputs: decisions, reason codes, verification metadata, assignment state changes, exception queues, and completion evidence written through approved interfaces.

## Dependencies

Workflow Manager entitlement; identity/groups; shared feature services/tables; notification channels; policy-defined assigning authorities; crosswalk stewardship; recovery and audit procedures.

## Acceptance criteria

- Diagrams cover happy path, rejection, correction, cancellation, timeout, and unavailable dependency.
- Steps enforce separation of duties and department boundaries.
- Retries are idempotent; automation failures remain visible and recoverable.
- Only the designated authority step can approve an Assignment.
- Actor, role, time, input version, decision, and reason are auditable.
- Workflow completion never claims CAD dispatch or incident-command authority.