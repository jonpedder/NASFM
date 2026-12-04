# Security and governance

## Principles

Use least privilege, department-scoped stewardship, minimum-necessary collection, append-oriented history, explicit verification, and visible data freshness. A resource shown as available is **not dispatched, assigned, reserved, or guaranteed available**.

## Roles

| Role | Primary authority | Boundaries |
|---|---|---|
| Public visitor | Read approved public program content | No restricted records or operational locations |
| Department steward | Maintain own department and resource facts | Cannot edit another department or approve an assignment |
| Status reporter | Append observations for authorized resources | Cannot erase history or assert credential eligibility |
| Credential reviewer | Verify evidence and eligibility windows | Cannot dispatch or rewrite source evidence |
| Request coordinator | Triage requests and recommend matches | Cannot treat recommendation as assignment |
| Assigning authority | Approve/close assignments under policy | Must record authority, time, and decision basis |
| Program administrator | Manage configuration, domains, and access | No presumed authority over department facts |
| Auditor | Read history and evidence | Read-only; access is logged and time-bounded |

## Edit boundaries and audit

Enforce department ownership in groups, hosted layer views, form filters, and server-side editing rules where available; do not rely only on hidden UI controls. Use immutable business identifiers, creator/editor tracking, observation and effective times, source system, verification actor/time, mapping version, and reason-for-change. Corrections append or supersede records; destructive edits require documented exception handling.

Review privileged membership quarterly and after personnel changes. Export audit evidence on an approved schedule, protect it from routine editing, and test restoration. Monitor failed sign-ins, bulk exports, permission changes, unusual edit volumes, stale feeds, and automation failures.

## Verification and temporal truth

Store `observed_at`, `reported_at`, `effective_from`, `effective_to`, and `recorded_at` where relevant. Verification state is separate from operational status. Dashboards and applications must display source and freshness, distinguish unknown from unavailable, and avoid converting missing data into a favorable state.

## PII and minimization

Prefer organizational contacts and role mailboxes. Do not collect personal phone numbers, home addresses, protected personnel details, medical data, credential documents, or precise movement history unless an approved requirement, lawful basis, retention period, and access model exist. Store evidence references instead of document contents when feasible. Public views use suppression, aggregation, and location generalization.

## Identity and secrets

Use organizational identity, MFA where supported, and public-client OAuth with exact HTTPS redirects. Client secrets, tokens, OAuth response hashes, production portal IDs, and credentials never belong in this repository or static Pages. Separate development, test, and production configuration.

## Availability versus dispatch

Registry and status data inform coordination. They do not supersede local dispatch, CAD, emergency communications, mutual-aid agreements, incident command, qualification review, or the assigning authority. Every operational screen must carry this boundary and provide a path to the responsible process.

## Governance cadence

A cross-functional data-governance group owns domains, crosswalk releases, retention, public-release rules, schema changes, and exception policy. Department stewards attest records periodically. Security, privacy, accessibility, licensing, and operational owners approve production gates and material changes.