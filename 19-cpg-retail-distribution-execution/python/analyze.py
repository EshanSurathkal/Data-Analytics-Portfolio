from pathlib import Path
import pandas as pd
root=Path(__file__).resolve().parents[1];out=root/'outputs';out.mkdir(exist_ok=True)
df=pd.read_csv(root/'data/dataset.csv')
s=df.groupby(['territory','category'],as_index=False).agg(listed=('listed_flag','sum'),available=('available_flag','sum'),units=('units_sold','sum'),target=('target_units','sum'))
s['availability_rate']=s.available/s.listed.clip(lower=1);s['target_achievement']=s.units/s.target.clip(lower=1)
s.to_csv(out/'territory_execution.csv',index=False)
df[(df.listed_flag==1)&(df.available_flag==0)].to_csv(out/'availability_exceptions.csv',index=False)
print('Completed:',len(df),'rows')