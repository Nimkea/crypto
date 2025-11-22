"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { formatCurrency } from "@/lib/utils"

export function OrderForm() {
    const { toast } = useToast()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        toast({
            title: "Order Submitted",
            description: "Your market order has been placed successfully.",
        })
    }
  return (
    <Tabs defaultValue="market" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="market">Market</TabsTrigger>
        <TabsTrigger value="limit">Limit</TabsTrigger>
      </TabsList>
      <TabsContent value="market">
        <Card>
          <CardHeader>
            <CardTitle>Market Order</CardTitle>
            <CardDescription>
              Buy or sell at the best available market price.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="market-amount">Amount</Label>
              <Input id="market-amount" type="number" placeholder="0.00" />
            </div>
             <div className="text-sm text-muted-foreground">
                Available Balance: {formatCurrency(10000)}
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Buy</Button>
            <Button variant="destructive" className="w-full">Sell</Button>
          </CardFooter>
          </form>
        </Card>
      </TabsContent>
      <TabsContent value="limit">
        <Card>
          <CardHeader>
            <CardTitle>Limit Order</CardTitle>
            <CardDescription>
              Set a specific price to buy or sell.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="limit-price">Price</Label>
              <Input id="limit-price" type="number" placeholder="67500.00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="limit-amount">Amount</Label>
              <Input id="limit-amount" type="number" placeholder="0.00" />
            </div>
            <div className="text-sm text-muted-foreground">
                Available Balance: {formatCurrency(10000)}
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Buy</Button>
            <Button variant="destructive" className="w-full">Sell</Button>
          </CardFooter>
          </form>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
