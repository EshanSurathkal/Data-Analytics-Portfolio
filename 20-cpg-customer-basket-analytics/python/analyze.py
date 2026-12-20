from pathlib import Path
import pandas as pd
r=Path(__file__).resolve().parents[1];o=r/'outputs';o.mkdir(exist_ok=True)
d=pd.read_csv(r/'data/dataset.csv',parse_dates=['transaction_date']);d['sales_inr']=d.quantity*d.selling_price_inr*(1-d.discount_pct/100)
d.groupby('customer_id',as_index=False).agg(transactions=('transaction_id','nunique'),units=('quantity','sum'),sales_inr=('sales_inr','sum')).to_csv(o/'customer_value.csv',index=False)
d.groupby('transaction_id',as_index=False).agg(distinct_skus=('sku','nunique'),units=('quantity','sum'),sales_inr=('sales_inr','sum')).to_csv(o/'basket_summary.csv',index=False)
print('Completed:',len(d),'transactions')