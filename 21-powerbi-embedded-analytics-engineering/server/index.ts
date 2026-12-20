import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "analytics-portal-api" });
});

app.get("/api/analytics/summary", (_req, res) => {
  // Illustrative sample metrics only; replace with an authenticated, governed data source.
  res.json({
    currency: "USD",
    asOf: "sample-data",
    metrics: [
      { id: "aum", label: "Assets under review", value: 128.4, unit: "USD bn", changePct: 4.2 },
      { id: "reviews", label: "Due diligence reviews", value: 86, unit: "reviews", changePct: 8.1 },
      { id: "completion", label: "Questionnaire completion", value: 92, unit: "%", changePct: 2.6 }
    ],
    note: "Synthetic demonstration values; not investment or client data."
  });
});

app.get("/api/powerbi/embed-config", (_req, res) => {
  const required = [
    "POWERBI_TENANT_ID",
    "POWERBI_CLIENT_ID",
    "POWERBI_CLIENT_SECRET",
    "POWERBI_WORKSPACE_ID",
    "POWERBI_REPORT_ID"
  ];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    return res.status(501).json({
      error: "Power BI tenant integration is not configured.",
      missingConfiguration: missing,
      guidance: "Configure server-side credentials and implement OAuth plus embed-token generation before enabling embedding."
    });
  }

  // Deliberately do not return secrets or fabricate an embed token.
  return res.status(501).json({
    error: "Embed-token generation is not implemented yet.",
    guidance: "Implement server-side Microsoft Entra authentication and Power BI REST API GenerateToken flow."
  });
});

app.listen(port, () => {
  console.log(`Analytics API listening on http://localhost:${port}`);
});
