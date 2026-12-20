# FMCG Sales & Distribution Analytics (Synthetic Case Study)

## Business scenario
A fictional Indian consumer-goods company sells eight packaged products across six markets and three sales channels. This project demonstrates how a Data Analyst can turn transactional sales and inventory data into business insights for category, sales, and supply-chain stakeholders.

> **Data integrity note:** All records are synthetic and generated for portfolio practice. They do not represent a real company, client, brand, or employment engagement. This is a self-directed case study—not professional CPG/FMCG work experience.

## Business questions
1. How are revenue, units, average selling price, and returns trending by month?
2. Which regions, channels, and product categories contribute most to revenue?
3. How do promotions and discount depth relate to sales volume and revenue?
4. Where are return rates unusually high?
5. Which SKU-market-channel combinations may need inventory attention?
6. What actions should commercial and operations teams consider?

## Dataset
- File: `data/fmcg_sales.csv`
- Grain: one monthly observation per region × channel × SKU
- Period: April 2024–September 2025
- Dimensions: date, region, channel, category, SKU
- Measures: units sold, unit price, discount %, returned units, inventory units, promotion flag
- Currency: INR

## Tools and deliverables
- **SQL:** KPI aggregation, ranking, period comparisons, promotion analysis, return-rate checks, inventory-risk flags.
- **Python:** reproducible data-quality checks, KPI summaries, anomaly screening, and CSV outputs.
- **Power BI:** star-schema guidance and DAX measures for an interactive commercial dashboard.
- **Business communication:** executive questions, interpretation framework, and recommendations template.

## Repository structure
```
16-cpg-fmcg-sales-analytics/
├── data/fmcg_sales.csv
├── sql/analysis_queries.sql
├── python/analyze_sales.py
├── powerbi/measures.dax
└── docs/data_dictionary.md
```

## How to run
1. Install Python 3.10+.
2. Install dependencies: `pip install -r requirements.txt`.
3. Run from this folder: `python python/analyze_sales.py`.
4. Review generated outputs in `outputs/`.
5. Import `data/fmcg_sales.csv` into Power BI and add the measures from `powerbi/measures.dax`.
6. Run the SQL statements in a SQL environment after importing the CSV as `fmcg_sales`.

## Suggested Power BI pages
- **Executive overview:** revenue, units, returns, average selling price, monthly trend.
- **Category & SKU:** category contribution, SKU ranking, price and volume mix.
- **Regional & channel:** market and channel performance, matrix with conditional formatting.
- **Promotion effectiveness:** promoted vs non-promoted units and revenue; interpret as association, not causal lift.
- **Inventory & quality:** inventory cover proxy, return rate, exceptions.

## Analytical cautions
- The dataset is synthetic and intentionally simplified.
- Inventory units are a snapshot-like proxy, not a full inventory ledger; do not treat them as verified stock-on-hand history.
- Promotion comparisons are descriptive. They are not causal because assignment is not randomized and other factors are not controlled.
- Revenue is calculated as units × unit price × (1 − discount). Returned units are tracked separately; net revenue after returns is an analytical estimate.
- Anomaly flags are screening signals for investigation, not proof of business issues.

## Portfolio use
This project is suitable for demonstrating transferable analytics skills relevant to FMCG/CPG: SQL, Excel-style KPI analysis, Power BI modelling, data-quality checks, anomaly investigation, and stakeholder-oriented recommendations. Describe it as a **self-directed synthetic FMCG case study** on your resume—not as employment or client experience.
