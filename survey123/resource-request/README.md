# Survey123 — Resource request

**Status:** Planned

## Purpose

Capture a structured incident resource need and route it for triage. Submission is a request, not an assignment or dispatch order.

## Inputs and outputs

Inputs: incident context, requesting department, requested category/type and typing system, quantity, mission, need-by time, duration, report-to location, support needs, constraints, priority, and requester role. Outputs: Incident/Resource_Request records and a Workflow Manager triage item.

## Dependencies

Incident and request services; current domain/crosswalk release; organizational identity; controlled location handling; Workflow Manager; existing Resource Request System integration contract; notification policy.

## Acceptance criteria

- Required operational need, time, location, quantity, and requester fields validate.
- Original requested type is preserved through crosswalk translation.
- Sensitive details are withheld from public views.
- Duplicate/idempotent submission handling is defined.
- Request status changes are auditable.
- Confirmation states that only an authorized Assignment records a coordination decision.