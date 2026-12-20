import { useEffect, useState } from "react";
import { models, service, factories } from "powerbi-client";

type Metric = { id: string; label: string; value: number; unit: string; changePct: number };
type Summary = { currency: string; asOf: string; metrics: Metric[]; note: string };
type EmbedConfig = { id: string; embedUrl: string; accessToken: string; expiration?: string };

const powerbi = new service.Service(
  factories.hpmFactory,
  factories.wpmpFactory,
  factories.routerFactory
);

export default function App() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [status, setStatus] = useState("Loading analytics summary…");
  const [embedMessage, setEmbedMessage] = useState("Power BI Embedded is not configured.");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/analytics/summary")
      .then(async (response) => {
        if (!response.ok) throw new Error("Summary API request failed");
        return response.json() as Promise<Summary>;
      })
      .then((data) => { setSummary(data); setStatus("Sample API data loaded"); })
      .catch(() => setStatus("Unable to load summary. Check that the API server is running."));
  }, []);

  async function loadEmbeddedReport() {
    setLoading(true);
    setEmbedMessage("Requesting server-side embed configuration…");
    try {
      const response = await fetch("/api/powerbi/embed-config");
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error ?? "Embed configuration unavailable");
      }
      const config = body as EmbedConfig;
      const element = document.getElementById("report-container");
      if (!element) throw new Error("Report container not found");

      powerbi.reset(element);
      powerbi.embed(element, {
        type: "report",
        id: config.id,
        embedUrl: config.embedUrl,
        accessToken: config.accessToken,
        tokenType: models.TokenType.Embed,
        permissions: models.Permissions.Read,
        settings: { panes: { filters: { visible: false }, pageNavigation: { visible: true } } }
      });
      setEmbedMessage("Report embedded.");
    } catch (error) {
      setEmbedMessage(error instanceof Error ? error.message : "Unable to embed report.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <header>
        <p className="eyebrow">INVESTMENT DILIGENCE · ANALYTICS PORTAL</p>
        <h1>Portfolio oversight</h1>
        <p className="muted">A demonstration of API-driven metrics and an embedded BI workspace.</p>
      </header>

      <section className="status" aria-live="polite">{status}</section>
      <section className="metrics" aria-label="Summary metrics">
        {summary?.metrics.map((metric) => (
          <article className="metric" key={metric.id}>
            <span className="muted">{metric.label}</span>
            <strong>{metric.value.toLocaleString()} <small>{metric.unit}</small></strong>
            <span className="positive">{metric.changePct > 0 ? "+" : ""}{metric.changePct}% vs. prior period</span>
          </article>
        ))}
      </section>
      {summary && <p className="footnote">{summary.note}</p>}

      <section className="report-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">POWER BI EMBEDDED</p>
            <h2>Due diligence report</h2>
          </div>
          <button onClick={loadEmbeddedReport} disabled={loading}>
            {loading ? "Loading…" : "Load report"}
          </button>
        </div>
        <p className="muted" aria-live="polite">{embedMessage}</p>
        <div id="report-container" className="report-container">
          <span>Report preview area — configure a Power BI workspace and server-side embed token to display a live report.</span>
        </div>
      </section>
    </main>
  );
}
