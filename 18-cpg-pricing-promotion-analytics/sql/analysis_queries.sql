SELECT promotion_type,discount_pct,SUM(units_sold) units,
 SUM(base_price_inr*units_sold*(1-discount_pct/100.0)) net_sales,
 SUM((base_price_inr*(1-discount_pct/100.0)-unit_cost_inr)*units_sold) margin_proxy
FROM cpg_pricing GROUP BY promotion_type,discount_pct ORDER BY net_sales DESC;

SELECT region,channel,category,AVG(discount_pct) avg_discount,SUM(units_sold) units
FROM cpg_pricing GROUP BY region,channel,category;