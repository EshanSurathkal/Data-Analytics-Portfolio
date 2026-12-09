# Sales Pipeline & Revenue Forecasting

## Business problem

Analyse opportunity funnel conversion, sales cycle, pipeline coverage, win rates, and revenue outlook across segments and time.

## Tools

SQL, Python, Power BI

## Dataset

Public CRM/opportunity dataset or synthetic opportunity records with stage history and close dates.

Before implementation, document the exact dataset URL, publisher, licence or terms, download date, schema, and transformations. Never commit private or confidential data.

## Implementation plan

1. Define opportunity grain and stage logic.
2. Calculate stage conversion and ageing.
3. Analyse win rates and sales cycle.
4. Build weighted pipeline scenarios.
5. Evaluate a simple time-series or driver-based forecast.
6. Present risks and assumptions.

## Expected deliverables

- SQL data model
- forecast notebook
- pipeline dashboard
- KPI glossary
- forecast error analysis

## Validation and responsible use

Avoid double-counting opportunity stage history; separate bookings from recognised revenue; back-test forecasts where possible.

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
