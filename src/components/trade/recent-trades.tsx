"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn, formatCurrency } from "@/lib/utils"
import { format } from "date-fns"

// Mock data generation
const generateRecentTrades = (price: number) => {
  const trades = []
  const now = new Date()
  for (let i = 0; i < 20; i++) {
    const tradePrice = price * (1 + (Math.random() - 0.5) * 0.001);
    const type = Math.random() > 0.5 ? 'buy' : 'sell';
    const time = new Date(now.getTime() - i * 1000 * (Math.random() * 5 + 1));
    trades.push({ price: tradePrice, amount: Math.random() * 0.1, time, type })
  }
  return trades;
}


export function RecentTrades({ price }: { price: number }) {
  const trades = generateRecentTrades(price);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Trades</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Price (USDT)</TableHead>
              <TableHead className="text-right">Amount (BTC)</TableHead>
              <TableHead className="text-right">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trades.map((trade, i) => (
              <TableRow key={i}>
                <TableCell className={cn("font-code", trade.type === 'buy' ? 'text-green-500' : 'text-red-500')}>{trade.price.toFixed(2)}</TableCell>
                <TableCell className="text-right font-code">{trade.amount.toFixed(6)}</TableCell>
                <TableCell className="text-right text-muted-foreground">{format(trade.time, "HH:mm:ss")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
