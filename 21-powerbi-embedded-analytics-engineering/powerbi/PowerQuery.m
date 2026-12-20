let
    Source = Csv.Document(
        File.Contents("C:\\PATH\\TO\\diligence_portfolio.csv"),
        [Delimiter=",", Columns=11, Encoding=65001, QuoteStyle=QuoteStyle.Csv]
    ),
    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    ChangedTypes = Table.TransformColumnTypes(
        PromotedHeaders,
        {
            {"ManagerId", type text},
            {"ManagerName", type text},
            {"AssetClass", type text},
            {"Region", type text},
            {"Strategy", type text},
            {"ReviewStatus", type text},
            {"RiskRating", type text},
            {"AUM_USD_M", type number},
            {"ReviewDate", type date},
            {"QuestionnaireCompletionPct", Int64.Type},
            {"OpenFindings", Int64.Type}
        }
    )
in
    ChangedTypes
