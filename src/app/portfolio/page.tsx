import { protectPage } from "@/lib/auth";
import { getHoldings, getPortfolioSummary } from "@/lib/data";
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from "@/components/page-header";
import { PortfolioSummary } from "@/components/portfolio-summary";
import { HoldingsTable } from "@/components/holdings-table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default async function PortfolioPage() {
  const session = await protectPage();
  const summary = await getPortfolioSummary(session.userId);
  const holdings = await getHoldings(session.userId);

  return (
    <div className="container mx-auto py-8">
      <PageHeader>
        <PageHeaderHeading>Your Portfolio</PageHeaderHeading>
        <PageHeaderDescription>
          Overview of your assets and performance.
        </PageHeaderDescription>
      </PageHeader>
      
      <PortfolioSummary summary={summary} />

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <HoldingsTable data={holdings} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
