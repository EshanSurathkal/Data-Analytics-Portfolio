import "dotenv/config";
import { ConfidentialClientApplication } from "@azure/msal-node";

const required = [
  "POWERBI_TENANT_ID",
  "POWERBI_CLIENT_ID",
  "POWERBI_CLIENT_SECRET",
  "POWERBI_WORKSPACE_ID",
  "POWERBI_REPORT_ID"
] as const;

function getConfig() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) {
    throw new Error(`Missing Power BI configuration: ${missing.join(", ")}`);
  }
  return {
    tenantId: process.env.POWERBI_TENANT_ID!,
    clientId: process.env.POWERBI_CLIENT_ID!,
    clientSecret: process.env.POWERBI_CLIENT_SECRET!,
    workspaceId: process.env.POWERBI_WORKSPACE_ID!,
    reportId: process.env.POWERBI_REPORT_ID!
  };
}

export async function createReportEmbedConfig() {
  const config = getConfig();
  const msal = new ConfidentialClientApplication({
    auth: {
      clientId: config.clientId,
      authority: `https://login.microsoftonline.com/${config.tenantId}`,
      clientSecret: config.clientSecret
    }
  });

  const auth = await msal.acquireTokenByClientCredential({
    scopes: ["https://analysis.windows.net/powerbi/api/.default"]
  });
  if (!auth?.accessToken) throw new Error("Microsoft Entra ID did not return an access token.");

  const reportResponse = await fetch(
    `https://api.powerbi.com/v1.0/myorg/groups/${config.workspaceId}/reports/${config.reportId}`,
    { headers: { Authorization: `Bearer ${auth.accessToken}` } }
  );
  if (!reportResponse.ok) {
    throw new Error(`Power BI report lookup failed (${reportResponse.status}): ${await reportResponse.text()}`);
  }
  const report = await reportResponse.json() as { id: string; embedUrl: string; datasetId: string };

  const tokenResponse = await fetch(
    `https://api.powerbi.com/v1.0/myorg/GenerateToken`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${auth.accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        reports: [{ id: report.id }],
        datasets: [{ id: report.datasetId }],
        targetWorkspaces: [{ id: config.workspaceId }]
      })
    }
  );
  if (!tokenResponse.ok) {
    throw new Error(`Power BI embed-token generation failed (${tokenResponse.status}): ${await tokenResponse.text()}`);
  }

  const token = await tokenResponse.json() as { token: string; expiration: string };
  return {
    id: report.id,
    embedUrl: report.embedUrl,
    accessToken: token.token,
    expiration: token.expiration
  };
}
