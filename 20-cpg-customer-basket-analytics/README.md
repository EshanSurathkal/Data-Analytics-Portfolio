# CPG Customer & Basket Analytics

## Business scenario
Customer value ranking; average basket value and size; category-level customer affinity.

**Portfolio disclosure:** Self-directed case study using synthetic data. It is not real company/client data or CPG/FMCG employment experience.

## Dataset
- `data/dataset.csv` — synthetic dataset, 1800 records.
- Grain: individual customer transaction × SKU.
- Fields: transaction_id, transaction_date, customer_id, city, channel, category, sku, quantity, selling_price_inr, discount_pct.

## Deliverables
- SQL business analysis in `sql/analysis_queries.sql`.
- Reproducible Python analysis in `python/analyze.py`.
- Power BI measures in `powerbi/measures.dax`.

## Run
`pip install -r requirements.txt` then `python python/analyze.py`.

## Power BI suggestions
Build an executive KPI page, a dimension drill-down page, and an exceptions/decision page. Add a calendar table for time intelligence.

## Caveats
All patterns are illustrative. Synthetic customer activity is not representative of actual consumers; validate segments before business use.
