# Power BI report build guide

This repository provides synthetic data, a star-schema proposal, DAX measures and a report page specification. The report itself must be authored/published in a Power BI workspace before the live embedding endpoint can return a token. Power BI Desktop is not installed on the user's computer, so this folder is designed to support either Power BI Desktop on another machine or authoring in the Power BI Service where available.

## Dataset
Import `../data/diligence_portfolio.csv` into Power BI as `DimManager` for this first single-table prototype. The values are synthetic.

## Report pages

### 1. Executive overview
- KPI cards: Total AUM (USD M), Managers Under Review, Completion %, Open Findings.
- Donut: Review Status by manager count.
- Bar: AUM by Asset Class.
- Column: Managers by Risk Rating.
- Slicers: Region, Asset Class, Review Status, Strategy.

### 2. Manager diligence
- Matrix: Manager, Asset Class, Region, Status, Risk Rating, Completion %, Open Findings, AUM.
- Conditional formatting: risk rating and completion.
- Drill-through target: ManagerName.

### 3. Risk & findings
- Bar: Open Findings by Risk Rating.
- Table: High-risk managers and review status.
- Cards: High-Risk Managers, High-Risk AUM, Average Completion.

## DAX measures
See `DiligenceMeasures.dax`.

## Power Query
See `PowerQuery.m` for a type-safe starter query. Update the file path to the local CSV location or replace it with a governed source.

## Publish and connect
1. Create a workspace in Power BI Service.
2. Import the CSV and build the report using the pages above and the supplied DAX.
3. Publish/save the report and copy the workspace ID and report ID from its URL/details.
4. Configure Microsoft Entra app registration/service principal and Power BI tenant settings with your administrator.
5. Grant the service principal access to the workspace and configure supported capacity/licensing for the embed scenario.
6. Add the server-only environment variables from `.env.example` to a secure secret store.
7. Start the API and test `GET /api/powerbi/embed-config`.
8. Protect the API with application authentication and authorization before making it internet-accessible.

## Licensing note
A normal Power BI Pro/PPU sharing scenario is not the same as Power BI Embedded "app owns data". The production licensing/capacity model depends on the audience and tenant. Confirm the current requirements with your Power BI administrator before deployment.
