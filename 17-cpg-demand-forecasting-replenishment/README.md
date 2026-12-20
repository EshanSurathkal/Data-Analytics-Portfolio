# CPG Demand Forecasting & Replenishment

## Business scenario
Weekly demand trends; a four-week moving-average baseline; inventory cover and lead-time replenishment flags.

**Portfolio disclosure:** Self-directed case study using synthetic data. It is not real company/client data or CPG/FMCG employment experience.

## Dataset
- `data/dataset.csv` — synthetic dataset, 2496 records.
- Grain: weekly store × SKU.
- Fields: week_start, store, region, category, sku, units_sold, on_hand_units, lead_time_days, unit_price_inr, promotion_flag.

## Deliverables
- SQL business analysis in `sql/analysis_queries.sql`.
- Reproducible Python analysis in `python/analyze.py`.
- Power BI measures in `powerbi/measures.dax`.

## Run
`pip install -r requirements.txt` then `python python/analyze.py`.

## Power BI suggestions
Build an executive KPI page, a dimension drill-down page, and an exceptions/decision page. Add a calendar table for time intelligence.

## Caveats
All patterns are illustrative. The moving average is a simple baseline, not a production forecast; validate using a chronological holdout.
