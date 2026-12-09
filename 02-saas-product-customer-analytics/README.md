# SaaS Product & Customer Analytics

## Business problem

Analyse a subscription product's customer lifecycle, engagement, retention, churn, and recurring revenue. Explain where retention changes across cohorts and customer segments.

## Tools

SQL, Python, pandas, Power BI

## Dataset

Public subscription/customer churn data or a synthetic event-level dataset with explicit synthetic labelling.

Before implementation, document the exact dataset URL, publisher, licence or terms, download date, schema, and transformations. Never commit private or confidential data.

## Implementation plan

1. Define user/account, subscription, and event grains.
2. Build activation and engagement measures.
3. Create signup cohorts.
4. Calculate retention and churn.
5. Segment by plan and acquisition channel.
6. Summarise actionable product questions.

## Expected deliverables

- Cohort SQL
- Python analysis notebook
- metric definitions
- retention tables
- dashboard
- recommendations

## Validation and responsible use

Avoid survivorship bias; define active customer and churn consistently; test cohort denominators and observation windows.

## Status

**Starter brief — implementation pending.** This document defines the project scope. Add actual code, outputs, measured results, and conclusions only after they have been produced and checked.

## Reproducibility checklist

- [ ] Record dataset source and licence
- [ ] Document environment and dependencies
- [ ] Add data dictionary and metric definitions
- [ ] Implement validation checks
- [ ] Run the workflow from a clean environment
- [ ] Include output examples and limitations
- [ ] Update this README with actual findings
