import "dotenv/config";
import express from "express";
import cors from "cors";
import { createReportEmbedConfig } from "./powerbi";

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
      { id: "aum", label: "Total AUM", value: 27.12, unit: "USD bn" },
      { id: "managers", label: "Managers", value: 12, unit: "managers" },
      { id: "completion", label: "Average completion", value: 77, unit: "%" },
      { id: "findings", label: "Open findings", value: 42, unit: "findings" }
    ],
    note: "Synthetic demonstration values; not investment or client data."
  });
});

app.get("/api/powerbi/embed-config", async (_req, res) => {
  // IMPORTANT: Protect this route with application authentication and authorization before deployment.
  // The service principal secret remains server-side; only the short-lived embed token is returned.
  try {
    const config = await createReportEmbedConfig();
    res.setHeader("Cache-Control", "no-store");
    return res.json(config);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Power BI integration error";
    console.error("Power BI embed configuration failed:", message);
    return res.status(503).json({
      error: "Power BI Embedded is not ready. Check server configuration, tenant permissions, workspace access, capacity and report identifiers.",
      detail: process.env.NODE_ENV === "development" ? message : undefined
    });
  }
});

app.listen(port, () => {
  console.log(`Analytics API listening on http://localhost:${port}`);
});
