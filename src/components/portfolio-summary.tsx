"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import { Triangle } from "lucide-react";

type PortfolioSummaryProps = {
  summary: {
    totalValue: number;
    totalPnl: number;
    change24hValue: number;
    change24hPercentage: number;
  };
};

export function PortfolioSummary({ summary }: PortfolioSummaryProps) {
  const { totalValue, totalPnl, change24hValue, change24hPercentage } = summary;

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-code">{formatCurrency(totalValue)}</div>
          <p className={cn("text-xs text-muted-foreground flex items-center gap-1", change24hValue >= 0 ? "text-green-500" : "text-red-500")}>
            <Triangle className={cn("h-3 w-3", change24hValue < 0 && "rotate-180")}/>
            {formatCurrency(change24hValue)} ({change24hPercentage.toFixed(2)}%) 24h
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Unrealized P&L</CardTitle>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </CardHeader>
        <CardContent>
          <div className={cn("text-2xl font-bold font-code", totalPnl >= 0 ? "text-green-500" : "text-red-500")}>
            {formatCurrency(totalPnl)}
          </div>
          <p className="text-xs text-muted-foreground">Total profit & loss on open positions</p>
        </CardContent>
      </Card>
    </div>
  );
}
