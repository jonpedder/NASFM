# NERIS–FEMA typing crosswalk

**Status:** Planned

## Purpose

Maintain a governed translation aid between versioned NERIS concepts and versioned FEMA resource-typing concepts. The crosswalk supports search, reporting, migration, and reviewer decisions; it is not an authority to change a source classification.

## Mapping rules

- Treat the relationship as **versioned and many-to-many**.
- Never assume one NERIS code directly equals one FEMA type.
- Preserve source and target system versions, original codes, provenance, effective dates, review state, and mapping version.
- Represent broader, narrower, partial, context-dependent, and no-match outcomes explicitly.
- Release approved mappings immutably; corrections create a new mapping version or effective-dated row.
- Route ambiguous mappings to a named steward rather than selecting the closest label automatically.

## Inputs and outputs

Inputs are approved NERIS and FEMA reference releases plus steward interpretations. Output is a reviewed CSV/table matching `crosswalk-template.csv`, accompanied by release notes and validation results.

## Dependencies

NASFM/FEMA/NERIS subject-matter stewards, source licensing/usage terms, the shared schema, ETL quality controls, and a release owner.

## Acceptance criteria

- Every row identifies both source and target versions.
- Duplicate and conflicting active mappings are flagged.
- Many-to-many examples pass validation.
- No direct-equivalence claim is inferred from matching labels.
- Approved release has provenance, reviewer, review date, and effective date.
- ETL preserves unmapped source values and reports exceptions.