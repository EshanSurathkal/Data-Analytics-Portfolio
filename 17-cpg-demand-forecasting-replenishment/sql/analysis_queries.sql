SELECT week_start,region,sku,SUM(units_sold) units,
 AVG(on_hand_units) avg_on_hand,AVG(lead_time_days) avg_lead_time
FROM cpg_demand GROUP BY week_start,region,sku ORDER BY week_start;

WITH w AS (SELECT week_start,sku,SUM(units_sold) units FROM cpg_demand GROUP BY week_start,sku)
SELECT week_start,sku,units,AVG(units*1.0) OVER(PARTITION BY sku ORDER BY week_start ROWS BETWEEN 4 PRECEDING AND 1 PRECEDING) prior_4_week_avg FROM w;

SELECT *,on_hand_units*1.0/NULLIF(units_sold,0) cover_ratio FROM cpg_demand
WHERE on_hand_units*1.0/NULLIF(units_sold,0)<lead_time_days/7.0;