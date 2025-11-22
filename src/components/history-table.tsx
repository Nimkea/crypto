"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Transaction } from "@/lib/definitions";
import { format } from "date-fns";
import { formatCurrency } from "@/lib/utils";
import { CryptoIcon } from "./icons";
import { Badge } from "./ui/badge";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export function HistoryTable({ data }: { data: Transaction[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Asset</TableHead>
          <TableHead>Type</TableHead>
          <TableHead className="text-right">Quantity</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Total</TableHead>
          <TableHead className="text-right">Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((tx) => (
          <TableRow key={tx.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <CryptoIcon symbol={tx.symbol} className="h-8 w-8" />
                <div className="font-medium">{tx.symbol}/USDT</div>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={tx.type === 'BUY' ? "default" : "destructive"} className={tx.type === 'BUY' ? 'bg-green-600/20 text-green-400 border-green-600/30 hover:bg-green-600/30' : 'bg-red-600/20 text-red-400 border-red-600/30 hover:bg-red-600/30'}>
                {tx.type === 'BUY' ? <ArrowDownLeft className="mr-1 h-3 w-3" /> : <ArrowUpRight className="mr-1 h-3 w-3" />}
                {tx.type}
              </Badge>
            </TableCell>
            <TableCell className="text-right font-code">{tx.quantity.toFixed(6)}</TableCell>
            <TableCell className="text-right font-code">{formatCurrency(tx.price)}</TableCell>
            <TableCell className="text-right font-code">{formatCurrency(tx.total)}</TableCell>
            <TableCell className="text-right text-muted-foreground">{format(tx.timestamp, "MMM d, yyyy 'at' h:mm a")}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
