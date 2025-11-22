"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatCurrency } from "@/lib/utils"

// Mock data generation
const generateOrderBookData = (price: number) => {
  const asks = []
  const bids = []
  for (let i = 1; i <= 10; i++) {
    const askPrice = price * (1 + i * 0.0005);
    const bidPrice = price * (1 - i * 0.0005);
    asks.push({ price: askPrice, amount: Math.random() * 2, total: askPrice * Math.random() * 2 })
    bids.push({ price: bidPrice, amount: Math.random() * 2, total: bidPrice * Math.random() * 2 })
  }
  return { asks, bids }
}


export function OrderBook({ price }: { price: number }) {
  const { asks, bids } = generateOrderBookData(price)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Book</CardTitle>
      </CardHeader>
      <CardContent className="pr-0">
        <div className="grid grid-cols-1 divide-y divide-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-red-500">Price (USDT)</TableHead>
                <TableHead className="text-right">Amount (BTC)</TableHead>
                <TableHead className="text-right pr-6">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {asks.reverse().map((ask, i) => (
                 <TableRow key={i} className="relative hover:bg-red-500/10">
                    <div className="absolute right-0 top-0 h-full bg-red-500/10" style={{width: `${Math.random() * 60 + 10}%`, zIndex: -1}}/>
                    <TableCell className="text-red-500 font-code p-2">{ask.price.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-code p-2">{ask.amount.toFixed(4)}</TableCell>
                    <TableCell className="text-right font-code p-2 pr-6">{formatCurrency(ask.total)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="py-2 text-lg font-bold text-center text-green-400 font-code">{formatCurrency(price)}</div>
          <Table>
            <TableBody>
               {bids.map((bid, i) => (
                 <TableRow key={i} className="relative hover:bg-green-500/10">
                    <div className="absolute right-0 top-0 h-full bg-green-500/10" style={{width: `${Math.random() * 60 + 10}%`, zIndex: -1}}/>
                    <TableCell className="text-green-500 font-code p-2">{bid.price.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-code p-2">{bid.amount.toFixed(4)}</TableCell>
                    <TableCell className="text-right font-code p-2 pr-6">{formatCurrency(bid.total)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
