"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, Candlestick, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts"
import { format } from "date-fns"
import { formatCurrency } from "@/lib/utils"

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="p-2 bg-background/80 backdrop-blur-sm border rounded-lg shadow-lg">
          <p className="label">{`${format(new Date(label), "MMM d, yyyy")}`}</p>
          <p className="text-sm">Open: <span className="font-code">{formatCurrency(data.open)}</span></p>
          <p className="text-sm">High: <span className="font-code">{formatCurrency(data.high)}</span></p>
          <p className="text-sm">Low: <span className="font-code">{formatCurrency(data.low)}</span></p>
          <p className="text-sm">Close: <span className="font-code">{formatCurrency(data.close)}</span></p>
          <p className="text-sm">Volume: <span className="font-code">{data.volume.toFixed(2)}</span></p>
        </div>
      );
    }
  
    return null;
  };

export function TradeChart({ data, market }: { data: any[], market: any }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{market.pair} Chart</CardTitle>
            </CardHeader>
            <CardContent>
                 <div className="w-full h-[400px]">
                    <ResponsiveContainer width="100%" height={300}>
                        <Candlestick
                            data={data}
                            margin={{ top: 20, right: 20, left: -20, bottom: 0 }}
                            stroke="var(--color-foreground)"
                            upColor="hsl(var(--chart-2))"
                            downColor="hsl(var(--destructive))"
                        >
                            <XAxis dataKey="time" tickFormatter={(time) => format(new Date(time), "MMM d")} />
                            <YAxis domain={['dataMin', 'dataMax']} orientation="right" />
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'hsl(var(--accent))' }} />
                            <ReferenceLine y={market.price} stroke="hsl(var(--primary))" strokeDasharray="3 3" />
                        </Candlestick>
                    </ResponsiveContainer>
                    <ResponsiveContainer width="100%" height={100}>
                        <BarChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                            <XAxis dataKey="time" tickLine={false} axisLine={false} tick={false} />
                            <YAxis domain={['dataMin', 'dataMax']} orientation="right" width={80} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))', opacity: 0.2 }} />
                             <Bar dataKey="volume">
                                {data.map((entry, index) => (
                                    <Bar key={`cell-${index}`} fill={entry.open > entry.close ? 'hsl(var(--destructive))' : 'hsl(var(--chart-2))'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
