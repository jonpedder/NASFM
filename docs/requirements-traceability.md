# Requirements traceability

The supplied NASFM “ROM” is treated as a **scope outline**, not a cost or schedule rough order of magnitude. No budget, duration, staffing, or procurement estimate is implied by this scaffold.

| Phase I scope item | Scaffold location | Initial gap / production evidence needed |
|---|---|---|
| Public/member program gateway | `hub/`, `index.html` | Hub information architecture, audiences, ownership, content approval |
| Resource registry | `survey123/resource-registry/`, `data-model/` | Final NASFM fields, authoritative sources, form design, migration |
| Resource status reporting | `survey123/status-update/` | Freshness policy, offline behavior, authorized reporters |
| Resource request intake | `survey123/resource-request/` | Final workflow, mutual-aid rules, notification and cancellation policy |
| Native dashboards | `dashboards/` | Audience designs, validated filters/count reconciliation, item configs |
| NERIS–FEMA crosswalk/ETL | `neris-fema-crosswalk/` | Licensed/reference releases, steward-approved mappings, ETL implementation |
| Workflow/approvals | `workflow-manager/` | Diagram specs, role assignment, service-level targets, notification channels |
| Shared services/tables | `data-model/nasfm-schema.json` | Physical ArcGIS schema, views, indexes, editor tracking, backups |
| Existing operational app reuse | `applications/resource-request-system/` | Field/service inventory, integration contract, component changes and tests |
| Security and governance | `architecture/security-and-governance.md`, `SECURITY.md` | Threat model, privacy assessment, retention schedule, incident response |
| OAuth/public deployment | `deployment/`, `.github/workflows/pages.yml` | ArcGIS app registration, environment configuration, release approval |
| Licensing/dependencies | root README and architecture docs | Entitlement/capacity confirmation and operating-cost ownership |

## Cross-cutting gaps

Before production: validate supplied requirements with NASFM stakeholders; name data owners and assigning authorities; complete accessibility, privacy, threat, continuity, and records reviews; define environment separation; identify authoritative NERIS/FEMA releases; establish service objectives and support; test signed-out exposure and department boundaries; and conduct a controlled pilot with reconciliation and rollback evidence.