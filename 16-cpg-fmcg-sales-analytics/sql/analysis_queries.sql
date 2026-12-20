-- FMCG Sales & Distribution Analytics | SQL case study
-- Assumed table: fmcg_sales

-- 1) Monthly commercial KPIs
SELECT order_date,
       SUM(units_sold) AS units_sold,
       SUM(units_sold * unit_price_inr * (1 - discount_pct / 100.0)) AS gross_sales_inr,
       SUM(returns_units) AS returns_units,
       1.0 * SUM(returns_units) / NULLIF(SUM(units_sold), 0) AS unit_return_rate
FROM fmcg_sales
GROUP BY order_date
ORDER BY order_date;

-- 2) Region and channel contribution
SELECT region, channel,
       SUM(units_sold * unit_price_inr * (1 - discount_pct / 100.0)) AS sales_inr,
       SUM(units_sold) AS units_sold
FROM fmcg_sales
GROUP BY region, channel
ORDER BY sales_inr DESC;

-- 3) Category and SKU ranking
SELECT category, sku,
       SUM(units_sold) AS units_sold,
       SUM(units_sold * unit_price_inr * (1 - discount_pct / 100.0)) AS sales_inr,
       RANK() OVER (PARTITION BY category ORDER BY SUM(units_sold * unit_price_inr * (1 - discount_pct / 100.0)) DESC) AS category_sales_rank
FROM fmcg_sales
GROUP BY category, sku;

-- 4) Descriptive promotion comparison (not causal)
SELECT promotion_flag,
       COUNT(*) AS observations,
       AVG(units_sold) AS avg_units_per_observation,
       AVG(discount_pct) AS avg_discount_pct,
       AVG(units_sold * unit_price_inr * (1 - discount_pct / 100.0)) AS avg_sales_inr
FROM fmcg_sales
GROUP BY promotion_flag;

-- 5) Return-rate exceptions: flag observations above 3%
SELECT order_date, region, channel, category, sku, units_sold, returns_units,
       1.0 * returns_units / NULLIF(units_sold, 0) AS return_rate
FROM fmcg_sales
WHERE 1.0 * returns_units / NULLIF(units_sold, 0) > 0.03
ORDER BY return_rate DESC;

-- 6) Inventory coverage proxy and low-cover flags
SELECT order_date, region, channel, sku, units_sold, inventory_units,
       1.0 * inventory_units / NULLIF(units_sold, 0) AS inventory_to_sales_ratio,
       CASE WHEN inventory_units < units_sold * 0.60 THEN 'Review inventory' ELSE 'No immediate flag' END AS inventory_flag
FROM fmcg_sales
ORDER BY inventory_to_sales_ratio;

-- 7) Data-quality checks
SELECT COUNT(*) AS row_count,
       SUM(CASE WHEN units_sold < 0 OR unit_price_inr <= 0 OR discount_pct < 0 OR discount_pct > 100 THEN 1 ELSE 0 END) AS invalid_measure_rows,
       SUM(CASE WHEN returns_units > units_sold THEN 1 ELSE 0 END) AS returns_exceed_sales_rows,
       SUM(CASE WHEN inventory_units < 0 THEN 1 ELSE 0 END) AS negative_inventory_rows
FROM fmcg_sales;
