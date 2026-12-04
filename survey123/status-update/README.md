# Survey123 — Resource status update

**Status:** Planned

## Purpose

Append a time-bound operational status and readiness observation for an authorized resource. This workflow never overwrites history and never treats reported availability as dispatch authority.

## Inputs and outputs

Inputs: resource ID, reporter role, status code, readiness code, observed time, valid-until time, limitations, generalized location, and source. Output: a Resource_Status_History record and, when needed, a verification/exception work item.

## Dependencies

Authorized resource view; status/readiness domains; identity and department scope; shared hosted tables; Workflow Manager; dashboard freshness rules; offline/synchronization policy.

## Acceptance criteria

- Update is append-only and linked to a valid resource.
- Observation time, report time, source, validity window, and reporter role are required.
- Unknown, stale, and unverified are shown explicitly.
- Eligibility and assignment cannot be changed in this form.
- Department boundary and audit tests pass.
- User sees an availability-is-not-dispatch notice before submission.