"use client"

import { TradeChart } from "./trade-chart"
import { OrderBook } from "./order-book"
import { OrderForm } from "./order-form"
import { RecentTrades } from "./recent-trades"

export function TradeView({ market, initialData }: { market: any, initialData: any[] }) {

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-3 lg:order-2">
        <OrderForm />
      </div>
      <div className="lg:col-span-6 lg:order-1">
        <TradeChart data={initialData} market={market} />
      </div>
      <div className="lg:col-span-3 lg:order-3">
        <div className="space-y-4">
          <OrderBook price={market.price} />
          <RecentTrades price={market.price} />
        </div>
      </div>
    </div>
  )
}
