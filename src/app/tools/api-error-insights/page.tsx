import { PageHeader, PageHeaderHeading, PageHeaderDescription } from "@/components/page-header";
import { ApiErrorInsightsClient } from "@/components/api-error-insights-client";

export default function ApiErrorInsightsPage() {
  return (
    <div className="container mx-auto py-8">
      <PageHeader>
        <PageHeaderHeading>Binance API Error Insights</PageHeaderHeading>
        <PageHeaderDescription>
          Paste a Binance API error message to get AI-powered diagnostics and suggestions.
        </PageHeaderDescription>
      </PageHeader>
      
      <div className="mt-8">
        <ApiErrorInsightsClient />
      </div>
    </div>
  );
}
