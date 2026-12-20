# Power BI Embedded & Analytics Engineering Portal

**Status:** Self-directed portfolio project. Synthetic data. Tenant connection and live report publication remain environment-dependent.

A React + TypeScript portal, Express REST API, Power BI JavaScript client integration, and server-side Microsoft Entra service-principal token flow for Power BI Embedded.

## Implemented in this repository
- React + TypeScript client with report container and Power BI client embedding call.
- Express REST endpoints for health, sample diligence KPIs and embed configuration.
- Server-side MSAL client-credential authentication with Microsoft Entra ID.
- Power BI REST API report lookup and multi-resource embed-token request.
- Synthetic investment-manager diligence dataset, Power Query M starter, DAX measures and report-page specification.
- Environment variable template and setup documentation.

## Not yet completed
- No live Power BI workspace/report has been connected or tested.
- No tenant credentials are stored here.
- No Power BI Desktop file (.pbix) is included. The report must be authored in Power BI Service if supported for the chosen report setup, or using Power BI Desktop on a Windows machine.
- Application-user authentication/authorization must be added before public deployment. Do not expose the embed-config route publicly in its current demo form.

## Architecture
```text
React + TypeScript + powerbi-client
          |
          | GET /api/powerbi/embed-config
          v
Express API + MSAL (server-side)
          |
          | Microsoft Entra service principal
          v
Power BI REST API -> report metadata + short-lived embed token
          |
          v
Power BI report rendered in browser
```

## Run locally
Requires Node.js 20+.

1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Start API: `npm run dev:server`.
4. Start frontend in another terminal: `npm run dev:client`.
5. Open the Vite URL (normally `http://localhost:5173`).

The sample KPI endpoint works without a Power BI tenant connection. The embedded report requires the configuration below.

## Build the report
See [Power BI report build guide](./powerbi/README.md), [DAX measures](./powerbi/DiligenceMeasures.dax), [Power Query template](./powerbi/PowerQuery.m), and [synthetic dataset](./data/diligence_portfolio.csv).

## Configure live Power BI Embedded
The live service-principal flow requires:
- Microsoft Entra tenant ID, app registration client ID and client secret.
- Power BI service-principal tenant settings enabled by an administrator.
- Workspace access granted to the service principal.
- Report published in that workspace.
- A supported capacity/licensing configuration for the intended embed audience.

Set these server environment variables in a secure secret store (not GitHub):
`POWERBI_TENANT_ID`, `POWERBI_CLIENT_ID`, `POWERBI_CLIENT_SECRET`, `POWERBI_WORKSPACE_ID`, `POWERBI_REPORT_ID`.

Then test `GET /api/powerbi/embed-config`. The server obtains an Entra access token, fetches report metadata, requests an embed token and returns the report ID, embed URL and short-lived token to the client.

**Security:** Add authenticated user sessions and per-report authorization before deployment. Use least privilege, short-lived tokens, HTTPS, secret storage and row-level security where required. Never commit secrets or embed tokens.

## Portfolio honesty
This is a self-directed learning project using synthetic data. The code and report assets are implemented as a reference solution, but live tenant configuration and successful end-to-end embedding have not yet been verified. Do not represent this as production client work.
