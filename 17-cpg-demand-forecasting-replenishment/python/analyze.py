from pathlib import Path
import pandas as pd
root=Path(__file__).resolve().parents[1]; out=root/'outputs'; out.mkdir(exist_ok=True)
df=pd.read_csv(root/'data/dataset.csv',parse_dates=['week_start'])
assert not df.empty and df['units_sold'].ge(0).all()
w=df.groupby('week_start',as_index=False).agg(units=('units_sold','sum'))
w['moving_avg_4w']=w['units'].rolling(4,min_periods=1).mean().shift(1)
w['abs_error']=abs(w['units']-w['moving_avg_4w']); w.to_csv(out/'weekly_baseline.csv',index=False)
df['inventory_cover_ratio']=df.on_hand_units/df.units_sold.clip(lower=1)
df[df.inventory_cover_ratio<df.lead_time_days/7].to_csv(out/'replenishment_flags.csv',index=False)
print('Completed:',len(df),'rows')