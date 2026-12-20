-- Synthetic portfolio diligence dataset schema.
-- Use a development database only; do not load confidential investor or manager data.

CREATE TABLE dbo.DimManager (
    ManagerId                   varchar(10)    NOT NULL PRIMARY KEY,
    ManagerName                 nvarchar(150)  NOT NULL,
    AssetClass                  nvarchar(80)   NOT NULL,
    Region                      nvarchar(80)   NOT NULL,
    Strategy                    nvarchar(100)  NOT NULL,
    ReviewStatus                nvarchar(30)   NOT NULL,
    RiskRating                  nvarchar(20)   NOT NULL,
    AUM_USD_M                   decimal(18,2)  NOT NULL,
    ReviewDate                  date           NOT NULL,
    QuestionnaireCompletionPct  tinyint        NOT NULL,
    OpenFindings                int            NOT NULL,
    CONSTRAINT CK_DimManager_Status CHECK (ReviewStatus IN ('Completed','In Progress','Pending')),
    CONSTRAINT CK_DimManager_Risk CHECK (RiskRating IN ('Low','Medium','High')),
    CONSTRAINT CK_DimManager_Completion CHECK (QuestionnaireCompletionPct BETWEEN 0 AND 100),
    CONSTRAINT CK_DimManager_Findings CHECK (OpenFindings >= 0)
);
GO

CREATE OR ALTER VIEW dbo.vw_DiligenceExecutiveSummary AS
SELECT
    Region,
    AssetClass,
    ReviewStatus,
    RiskRating,
    COUNT_BIG(*) AS ManagerCount,
    SUM(AUM_USD_M) AS AUM_USD_M,
    AVG(CAST(QuestionnaireCompletionPct AS decimal(9,2))) AS AvgCompletionPct,
    SUM(OpenFindings) AS OpenFindings
FROM dbo.DimManager
GROUP BY Region, AssetClass, ReviewStatus, RiskRating;
GO

CREATE OR ALTER VIEW dbo.vw_HighRiskManagers AS
SELECT
    ManagerId,
    ManagerName,
    AssetClass,
    Region,
    Strategy,
    ReviewStatus,
    AUM_USD_M,
    ReviewDate,
    QuestionnaireCompletionPct,
    OpenFindings
FROM dbo.DimManager
WHERE RiskRating = 'High';
GO

-- CSV import can be completed with the SQL Server Import Flat File wizard,
-- BULK INSERT (where server file access is configured), or an approved ETL pipeline.
