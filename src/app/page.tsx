import { PageHeader, PageHeaderHeading, PageHeaderDescription } from "@/components/page-header";
import { MarketsTable } from "@/components/markets-table";
import { getMarkets } from "@/lib/data";

export default async function MarketsPage() {
  const markets = await getMarkets();

  return (
    <div className="container mx-auto py-8">
      <PageHeader>
        <PageHeaderHeading>Markets</PageHeaderHeading>
        <PageHeaderDescription>
          An overview of the cryptocurrency market. All data is refreshed periodically.
        </PageHeaderDescription>
      </PageHeader>
      <div className="mt-8">
        <MarketsTable data={markets} />
      </div>
    </div>
  );
}
