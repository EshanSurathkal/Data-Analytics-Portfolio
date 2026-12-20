SELECT territory,category,COUNT(DISTINCT outlet_id) outlets,SUM(listed_flag) listed,
 SUM(available_flag) available,1.0*SUM(available_flag)/NULLIF(SUM(listed_flag),0) availability_rate
FROM cpg_retail GROUP BY territory,category;

SELECT sales_rep,territory,SUM(units_sold) units,SUM(target_units) target,
 1.0*SUM(units_sold)/NULLIF(SUM(target_units),0) target_achievement
FROM cpg_retail GROUP BY sales_rep,territory;

SELECT * FROM cpg_retail WHERE listed_flag=1 AND available_flag=0;