# Power BI Embedded & Analytics Engineering Portal

**Status:** Portfolio implementation / learning project. Not professional client work.

A TypeScript + Express reference application demonstrating the architecture for a secure Power BI Embedded analytics portal, with a REST API layer, typed data contracts, and a client-side report container.

## What this project demonstrates
- TypeScript React client structure for an embedded analytics experience.
- Power BI JavaScript client integration using `powerbi-client`.
- Server-side embed configuration endpoint. Embed tokens are never generated in the browser.
- REST API endpoint for report configuration and a sample KPI endpoint.
- Environment-based configuration and input validation.
- Clear separation between frontend, API, and Power BI service credentials.

## Architecture
```text
React + TypeScript
   |  GET /api/powerbi/embed-config
   v
Express API (server-side)
   |  Microsoft Entra ID / Power BI REST API (to be configured)
   v
Power BI Service -> Workspace -> Report / Semantic model

React + TypeScript
   |  GET /api/analytics/summary
   v
Express API -> sample data (replace with governed source)
```

## Important implementation boundary
The repository includes the application scaffold and safe integration points. A real embedded report requires a Power BI workspace, report, semantic model, Microsoft Entra application/service principal, tenant settings, and an embed-token generation flow configured by the project owner. Do not place client secrets or embed tokens in source control. The sample endpoint does not claim to connect to a live tenant.

## Run locally
1. Install Node.js 20+.
2. Copy `.env.example` to `.env` and review values.
3. Install dependencies: `npm install`.
4. Start API: `npm run dev:server`.
5. In a second terminal, start client: `npm run dev:client`.

The client expects the API at `http://localhost:4000`. Configure a real Power BI report only after completing the Azure/Power BI setup described below.

## Power BI Embedded setup checklist
1. Create or identify a Power BI workspace and report.
2. Configure a Microsoft Entra application/service principal and required Power BI tenant settings.
3. Grant the service principal access to the workspace.
4. Configure server-only environment variables for tenant, client ID, client secret, workspace ID, and report ID.
5. Implement and test server-side OAuth and Power BI REST API embed-token generation for the chosen capacity/licensing model.
6. Return only the minimum embed configuration to an authenticated, authorized client.
7. Enforce row-level security and verify access boundaries before exposing client data.

## REST API
- `GET /api/health`
- `GET /api/analytics/summary` — sample KPI response.
- `GET /api/powerbi/embed-config` — returns a safe configuration response; returns HTTP 501 until server-side tenant credentials and token generation are configured.

## Next steps
- Add authentication and authorization (for example, Microsoft Entra ID).
- Implement server-side token acquisition and embed-token generation.
- Add role-based report access and RLS testing.
- Connect a governed SQL source and document refresh/data-quality checks.
- Add automated tests and deployment configuration.

## Disclaimer
This is a self-directed portfolio project using sample data and configuration placeholders. It is not a production deployment and does not represent professional Power BI Embedded implementation experience.
