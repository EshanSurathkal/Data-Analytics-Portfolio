# CPG Retail Distribution & Execution

## Business scenario
Outlet listing coverage; on-shelf availability proxy; territory execution against unit targets.

**Portfolio disclosure:** Self-directed case study using synthetic data. It is not real company/client data or CPG/FMCG employment experience.

## Dataset
- `data/dataset.csv` — synthetic dataset, 2560 records.
- Grain: weekly outlet × SKU.
- Fields: week_start, territory, sales_rep, outlet_id, outlet_type, category, sku, listed_flag, available_flag, units_sold, target_units.

## Deliverables
- SQL business analysis in `sql/analysis_queries.sql`.
- Reproducible Python analysis in `python/analyze.py`.
- Power BI measures in `powerbi/measures.dax`.

## Run
`pip install -r requirements.txt` then `python python/analyze.py`.

## Power BI suggestions
Build an executive KPI page, a dimension drill-down page, and an exceptions/decision page. Add a calendar table for time intelligence.

## Caveats
All patterns are illustrative. Availability is a generated proxy, not a verified store audit.
