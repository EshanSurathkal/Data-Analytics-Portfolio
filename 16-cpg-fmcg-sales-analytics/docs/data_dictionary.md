# Data Dictionary

| Field | Type | Description |
|---|---|---|
| order_date | Date | Monthly observation date (15th of each month) |
| region | Text | Fictional Indian sales market |
| channel | Text | General Trade, Modern Trade, or E-commerce |
| category | Text | Product category |
| sku | Text | Fictional product/SKU description |
| units_sold | Integer | Units sold in the observation period |
| unit_price_inr | Decimal | List/unit price in INR before discount |
| discount_pct | Decimal | Discount percentage applied to the observation |
| returns_units | Integer | Units returned in the observation period |
| inventory_units | Integer | Simplified inventory quantity proxy |
| promotion_flag | 0/1 | Whether the observation is marked as promoted |

## Grain and limitations
One row represents a month × region × channel × SKU combination. The dataset is synthetic, not sourced from a company. Inventory is a simplified proxy and is not a daily stock ledger. Promotion flag and discount are descriptive variables, not randomized treatment assignments.
