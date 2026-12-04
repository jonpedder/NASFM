# Logical schema

All identifiers named `*_id` are stable globally unique strings. Every entity also carries `schema_version`, `recorded_at`, `source_system`, `created_by`, and `updated_at` unless immutable by design. Times are UTC ISO 8601 in interchange.

## Departments

**Key:** `department_id`. Required: `name`, `state_code`, `organization_type`, `participation_status`, `steward_contact`, `verification_status`, `verified_at`. Optional: NERIS/FDID identifiers, service-area reference, public contact, effective dates.

## Resources

**Key:** `resource_id`; parent `department_id`. Required: `resource_name`, `resource_category`, `local_resource_identifier`, `ownership_status`, `declared_typing_system`, `declared_type_code`, `home_location_generalized`, `active_flag`, `effective_from`. Capability fields include staffing baseline, mobility, equipment/capability tags, and support requirements. Manufacturer/model/year/serial values are collected only when justified; serial and exact home location are restricted.

## FEMA_Typing_Crosswalk

**Key:** `crosswalk_id`. Required: `mapping_version`, `source_system`, `source_version`, `source_code`, `target_system`, `target_version`, `target_code`, `relationship_type`, `review_status`, `effective_from`, `provenance_reference`. Multiple rows express many-to-many mappings. Confidence and notes aid review but never create direct equivalence.

## Resource_Status_History

**Key:** `status_id`; parent `resource_id`. Required: `status_code`, `readiness_code`, `observed_at`, `reported_at`, `reporter_role`, `valid_until`, `verification_status`, `source_system`. Optional: generalized location, limitation codes, notes, and superseded status ID. This is append-only; current status is a derived view.

## Eligibility_Credentials

**Key:** `credential_id`; parent `resource_id` or department/personnel scope approved later. Required: `credential_type`, `issuer`, `credential_reference`, `eligibility_code`, `effective_from`, `expires_at`, `verification_status`, `verified_at`. Store a protected evidence reference rather than documents or unnecessary personal data.

## Incidents

**Key:** `incident_id`. Required: `incident_name`, `incident_type`, `incident_status`, `jurisdiction_department_id`, `reported_at`, `location_generalized`, `sensitivity_code`. External incident numbers are source-scoped, not global keys.

## Resource_Requests

**Key:** `request_id`; parent `incident_id`; requester department `requesting_department_id`. Required: `requested_category`, `requested_type_system`, `requested_type_code`, `quantity`, `need_by`, `report_to_location`, `request_status`, `priority_code`, `requested_at`, `requester_role`. Include mission, duration, support, demobilization, and constraint fields as structured values where possible.

## Assignments

**Key:** `assignment_id`; parents `request_id` and `resource_id`. Required: `assignment_status`, `decision_code`, `authorizing_role`, `authorized_at`, `effective_from`, `report_to_location`, `verification_status`. An Assignment is a coordination record, not a CAD dispatch command. A resource may have multiple historical assignments but overlapping active windows require an exception.

## Movements

**Key:** `movement_id`; parent `assignment_id`, optionally `resource_id`. Required: `movement_type`, `observed_at`, `source_system`, `location_precision`, `retention_class`. Exact coordinates are restricted; public/member views use generalized or delayed locations. A movement observation never issues a dispatch instruction.

## Relationships

- Department 1—many Resources, Incidents, and Resource_Requests.
- Resource 1—many Status records and Credentials.
- Incident 1—many Resource_Requests.
- Request many—many Resources through Assignments.
- Assignment 1—many Movements.
- Crosswalk mappings are many-to-many by repeated source/target rows within a released mapping version.

## Versioning and verification

Use `effective_from`/`effective_to` for business validity, `observed_at` for real-world observation, `recorded_at` for system receipt, and `mapping_version` or `schema_version` for reproducibility. Verification records `verification_status`, `verified_by`, `verified_at`, and `verification_note`; absence of verification is never interpreted as verified.