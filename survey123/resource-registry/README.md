# Survey123 — Resource registry

**Status:** Planned

## Purpose

Allow an authorized department steward to create and maintain department-owned resource identity, declared typing, capabilities, support needs, and effective dates without mixing those facts with current status or assignment.

## Inputs and outputs

Inputs: authenticated steward identity, department scope, resource facts, declared NERIS/FEMA typing values, capability tags, and verification evidence references. Outputs: validated Departments/Resources edits plus a review work item when typing, ownership, duplication, or evidence needs attention.

## Dependencies

Shared schema/domains; organization identity and department groups; versioned reference lists/crosswalk; hosted feature services/views; Workflow Manager review; retention and public-release rules.

## Acceptance criteria

- Steward can edit only authorized department records.
- Stable IDs survive source-system and platform changes.
- Required fields, coded domains, duplicates, and effective dates are validated.
- Status/readiness/eligibility are not edited as resource identity fields.
- Verification actor/time/source and edit audit are retained.
- Accessible form provides clear signed-out, validation, success, and failure states.