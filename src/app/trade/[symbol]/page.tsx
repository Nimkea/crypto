import { getCandlestickData, getMarketData } from "@/lib/data";
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from "@/components/page-header";
import { TradeView } from "@/components/trade/trade-view";
import { notFound } from "next/navigation";

export default async function TradePage({ params }: { params: { symbol: string } }) {
  const pair = params.symbol.toUpperCase();
  const marketData = await getMarketData(pair);
  const initialCandleData = await getCandlestickData(pair);

  if (!marketData) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <PageHeader>
        <PageHeaderHeading>Trade {pair.replace('-', '/')}</PageHeaderHeading>
        <PageHeaderDescription>
          Live chart, order book, and order placement for {pair}.
        </PageHeaderDescription>
      </PageHeader>
      <div className="mt-8">
        <TradeView market={marketData} initialData={initialCandleData} />
      </div>
    </div>
  );
}
