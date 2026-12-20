from pathlib import Path
import pandas as pd
root=Path(__file__).resolve().parents[1];out=root/'outputs';out.mkdir(exist_ok=True)
df=pd.read_csv(root/'data/dataset.csv')
df['net_sales_inr']=df.base_price_inr*df.units_sold*(1-df.discount_pct/100)
df['margin_proxy_inr']=(df.base_price_inr*(1-df.discount_pct/100)-df.unit_cost_inr)*df.units_sold
df.groupby(['promotion_type','discount_pct'],as_index=False).agg(units=('units_sold','sum'),sales=('net_sales_inr','sum'),margin_proxy=('margin_proxy_inr','sum')).to_csv(out/'promotion_summary.csv',index=False)
print('Completed:',len(df),'rows; comparisons are descriptive, not causal.')