"""Reproducible analysis for the synthetic FMCG sales case study."""
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "fmcg_sales.csv"
OUT = ROOT / "outputs"
OUT.mkdir(exist_ok=True)


def main():
    df = pd.read_csv(DATA, parse_dates=["order_date"])
    required = {"order_date", "region", "channel", "category", "sku", "units_sold", "unit_price_inr", "discount_pct", "returns_units", "inventory_units", "promotion_flag"}
    missing = required - set(df.columns)
    if missing:
        raise ValueError(f"Missing required columns: {sorted(missing)}")

    # Data-quality checks
    checks = {
        "row_count": len(df),
        "duplicate_rows": int(df.duplicated().sum()),
        "missing_cells": int(df.isna().sum().sum()),
        "negative_units": int((df.units_sold < 0).sum()),
        "invalid_discount": int((~df.discount_pct.between(0, 100)).sum()),
        "returns_exceed_units": int((df.returns_units > df.units_sold).sum()),
        "nonpositive_price": int((df.unit_price_inr <= 0).sum()),
    }
    pd.DataFrame([checks]).to_csv(OUT / "data_quality_summary.csv", index=False)

    df["sales_inr"] = df.units_sold * df.unit_price_inr * (1 - df.discount_pct / 100)
    df["net_sales_estimate_inr"] = df.sales_inr * (1 - df.returns_units / df.units_sold.clip(lower=1))
    df["return_rate"] = df.returns_units / df.units_sold.clip(lower=1)
    df["inventory_to_sales_ratio"] = df.inventory_units / df.units_sold.clip(lower=1)

    monthly = (df.groupby("order_date", as_index=False)
                 .agg(units_sold=("units_sold", "sum"), sales_inr=("sales_inr", "sum"),
                      returns_units=("returns_units", "sum")))
    monthly["return_rate"] = monthly.returns_units / monthly.units_sold.clip(lower=1)
    monthly.to_csv(OUT / "monthly_kpis.csv", index=False)

    dimensions = {}
    for col in ["region", "channel", "category", "sku"]:
        dimensions[col] = (df.groupby(col, as_index=False)
                             .agg(units_sold=("units_sold", "sum"), sales_inr=("sales_inr", "sum"),
                                  returns_units=("returns_units", "sum")))
        dimensions[col]["return_rate"] = dimensions[col].returns_units / dimensions[col].units_sold.clip(lower=1)
        dimensions[col].sort_values("sales_inr", ascending=False).to_csv(OUT / f"performance_by_{col}.csv", index=False)

    # Screening flags: investigate rather than assume a root cause.
    df["return_rate_flag"] = df.return_rate > 0.03
    df["inventory_review_flag"] = df.inventory_to_sales_ratio < 0.60
    df.loc[df.return_rate_flag | df.inventory_review_flag,
           ["order_date", "region", "channel", "category", "sku", "units_sold", "returns_units", "return_rate", "inventory_units", "inventory_to_sales_ratio", "return_rate_flag", "inventory_review_flag"]].to_csv(OUT / "exception_screening.csv", index=False)

    promo = (df.groupby("promotion_flag", as_index=False)
               .agg(observations=("sku", "size"), avg_units=("units_sold", "mean"),
                    avg_discount_pct=("discount_pct", "mean"), avg_sales_inr=("sales_inr", "mean")))
    promo.to_csv(OUT / "promotion_descriptive_comparison.csv", index=False)

    print("Analysis complete. Outputs written to:", OUT)
    print("Rows:", len(df), "| Date range:", df.order_date.min().date(), "to", df.order_date.max().date())
    print("Data quality:", checks)


if __name__ == "__main__":
    main()
