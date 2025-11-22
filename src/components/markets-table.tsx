"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";
import type { MarketData } from "@/lib/definitions";
import { cn, formatCurrency } from "@/lib/utils";
import { CryptoIcon } from "./icons";
import { Button } from "./ui/button";
import Link from "next/link";
import { Triangle } from "lucide-react";

export function MarketsTable({ data }: { data: MarketData[] }) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Asset</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-right">24h Change</TableHead>
            <TableHead className="text-right w-[150px]">24h Volume</TableHead>
            <TableHead className="w-[150px]">24h Chart</TableHead>
            <TableHead className="w-[120px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((market) => (
            <TableRow key={market.pair}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <CryptoIcon symbol={market.pair.split('-')[0]} className="h-8 w-8" />
                  <div className="font-medium">{market.pair.replace('-', '/')}</div>
                </div>
              </TableCell>
              <TableCell className="text-right font-code">{formatCurrency(market.price)}</TableCell>
              <TableCell
                className={cn(
                  "text-right font-medium",
                  market.change24h >= 0 ? "text-green-500" : "text-red-500"
                )}
              >
                <div className="flex items-center justify-end gap-1">
                    <Triangle className={cn("h-3 w-3", market.change24h < 0 && "rotate-180")}/>
                    {market.change24h.toFixed(2)}%
                </div>
              </TableCell>
              <TableCell className="text-right font-code">{formatCurrency(market.volume24h, { minimumFractionDigits: 0, maximumFractionDigits: 0})}</TableCell>
              <TableCell>
                <div className="h-10 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={market.sparkline}>
                      <defs>
                        <linearGradient id={`color-${market.pair}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={market.change24h >= 0 ? "#10B981" : "#EF4444"} stopOpacity={0.4}/>
                          <stop offset="95%" stopColor={market.change24h >= 0 ? "#10B981" : "#EF4444"} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="value" stroke={market.change24h >= 0 ? "#10B981" : "#EF4444"} strokeWidth={2} fillOpacity={1} fill={`url(#color-${market.pair})`} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/trade/${market.pair}`}>Trade</Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
