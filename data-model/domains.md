# Coded domains

Codes are stable interchange values; labels may be localized. `UNKNOWN` is explicit and never treated as a favorable state. Additions require governance review and a schema/domain release.

| Domain | Initial codes |
|---|---|
| participation_status | `PLANNED`, `ONBOARDING`, `ACTIVE`, `SUSPENDED`, `WITHDRAWN` |
| organization_type | `STATE`, `TRIBAL`, `COUNTY`, `MUNICIPAL`, `DISTRICT`, `FEDERAL`, `PRIVATE_PARTNER`, `OTHER` |
| resource_category | `APPARATUS`, `TEAM`, `PERSONNEL`, `EQUIPMENT`, `FACILITY`, `OTHER` |
| operational_status | `UNKNOWN`, `AVAILABLE`, `CONDITIONALLY_AVAILABLE`, `UNAVAILABLE`, `ASSIGNED`, `OUT_OF_SERVICE`, `DEMOBILIZING` |
| readiness_code | `UNKNOWN`, `READY`, `READY_WITH_LIMITATIONS`, `NOT_READY`, `UNDER_REVIEW` |
| eligibility_code | `UNKNOWN`, `ELIGIBLE`, `CONDITIONALLY_ELIGIBLE`, `NOT_ELIGIBLE`, `EXPIRED`, `PENDING_REVIEW` |
| verification_status | `UNVERIFIED`, `PENDING`, `VERIFIED`, `REJECTED`, `EXPIRED`, `SUPERSEDED` |
| request_status | `DRAFT`, `SUBMITTED`, `TRIAGE`, `SOURCING`, `PARTIALLY_FILLED`, `FILLED`, `CANCELLED`, `CLOSED` |
| assignment_status | `PROPOSED`, `PENDING_AUTHORITY`, `APPROVED`, `ACCEPTED`, `EN_ROUTE`, `ARRIVED`, `RELEASED`, `DECLINED`, `CANCELLED`, `CLOSED` |
| mapping_relationship | `EXACT_REVIEWED`, `BROADER_THAN`, `NARROWER_THAN`, `PARTIAL`, `CONTEXT_DEPENDENT`, `NO_MATCH` |
| mapping_review | `DRAFT`, `IN_REVIEW`, `APPROVED`, `DEPRECATED` |
| priority_code | `ROUTINE`, `ELEVATED`, `URGENT`, `IMMEDIATE` |
| movement_type | `DEPARTED`, `POSITION_OBSERVED`, `ARRIVED`, `STAGED`, `RELEASED`, `RETURNED` |
| sensitivity_code | `PUBLIC`, `MEMBER`, `OPERATIONAL`, `RESTRICTED` |
| location_precision | `EXACT_RESTRICTED`, `GENERALIZED`, `JURISDICTION_ONLY`, `WITHHELD` |

Status, readiness, and eligibility are deliberately separate domains. Applications must not derive one from another without a documented, versioned rule.