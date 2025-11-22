"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Holding } from "@/lib/definitions";
import { formatCurrency } from "@/lib/utils";
import { CryptoIcon } from "./icons";

// This would be fetched or streamed in a real app
const livePrices: Record<string, number> = {
  'BTC': 67500.50,
  'ETH': 3500.75,
};

export function HoldingsTable({ data }: { data: Holding[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Asset</TableHead>
          <TableHead className="text-right">Quantity</TableHead>
          <TableHead className="text-right">Avg. Purchase Price</TableHead>
          <TableHead className="text-right">Current Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((holding) => {
          const currentValue = (livePrices[holding.symbol] || holding.avgPurchasePrice) * holding.quantity;
          return (
            <TableRow key={holding.symbol}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <CryptoIcon symbol={holding.symbol} className="h-8 w-8" />
                  <div>
                    <div className="font-medium">{holding.name}</div>
                    <div className="text-sm text-muted-foreground">{holding.symbol}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right font-code">{holding.quantity.toFixed(6)}</TableCell>
              <TableCell className="text-right font-code">{formatCurrency(holding.avgPurchasePrice)}</TableCell>
              <TableCell className="text-right font-code">{formatCurrency(currentValue)}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
