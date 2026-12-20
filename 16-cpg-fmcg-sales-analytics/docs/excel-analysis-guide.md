# Excel Analysis Guide

Use the provided CSV as the source table in Excel. Convert the imported range to an Excel Table named `SalesData`.

## Recommended workbook tabs
1. **Raw_Data** — imported synthetic source data; do not manually overwrite source fields.
2. **KPI_Summary** — headline measures and month-on-month trend.
3. **Pivot_Analysis** — category, SKU, region, and channel pivots.
4. **Exceptions** — return-rate and inventory-review flags.

## Suggested calculated columns
- **Gross Sales (INR):** `=[@units_sold]*[@unit_price_inr]`
- **Discount Value (INR):** `=[@units_sold]*[@unit_price_inr]*[@discount_pct]/100`
- **Net Sales Before Returns (INR):** `=[@Gross Sales (INR)]-[@Discount Value (INR)]`
- **Return Rate:** `=IFERROR([@returns_units]/[@units_sold],0)`
- **Inventory-to-Sales Ratio:** `=IFERROR([@inventory_units]/[@units_sold],0)`
- **Review Flag:** `=IF(OR([@Return Rate]>3%,[@[Inventory-to-Sales Ratio]]<0.6),"Review","OK")`

## Pivot-table exercises
- Monthly sales and units: Rows = order_date; Values = Sum of Net Sales Before Returns, Sum of units_sold.
- Regional/channel mix: Rows = region; Columns = channel; Values = Sum of Net Sales Before Returns.
- Category/SKU ranking: Rows = category then sku; Values = Sum of sales and units; sort descending by sales.
- Promotion comparison: Rows = promotion_flag; Values = average units, average discount, average sales.
- Exception list: Filter Review Flag = Review; include region, channel, SKU, return rate, and inventory ratio.

## Advanced Excel / Power Pivot extension
Load the table to the Data Model, create a Calendar table, relate Calendar[Date] to SalesData[order_date], and create measures for Total Sales, Units Sold, Returned Units, Return Rate, and Average Selling Price. Use slicers for date, region, channel, and category.

> These are implementation instructions. Do not claim an Excel workbook or Power Pivot model is completed until you build and validate it.
