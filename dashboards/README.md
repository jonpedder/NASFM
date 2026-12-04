# Native ArcGIS Dashboards

**Status:** Planned

## Purpose

Deliver role-appropriate situational views for registry quality, status freshness, readiness, credential review, requests, assignments, and workflow exceptions without presenting a dispatch console.

## Inputs and outputs

Inputs: audience-specific hosted views, domains, freshness thresholds, accessibility labels, and action requirements. Outputs: native Dashboards for program administration, department stewardship, and authorized coordination; public summaries use only approved aggregate data.

## Dependencies

Shared services/tables; verified relationship keys; organization groups; crosswalk release; Workflow Manager links; dashboard licensing and support; data-classification policy.

## Acceptance criteria

- Every operational status shows source and observation/freshness context.
- Counts reconcile to documented filters and distinguish zero, empty, error, and stale.
- Department users cannot query another department beyond approved views.
- Status, readiness, eligibility, request, and assignment states are visually distinct.
- Keyboard, contrast, responsive layout, and signed-out behavior pass review.
- Availability-is-not-dispatch caveat is visible.