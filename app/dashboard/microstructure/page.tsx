"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MarketMicrostructure } from "@/components/market-microstructure"

export default function MicrostructurePage() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Market Microstructure" text="Analyze order book dynamics and market liquidity" />

      <Tabs defaultValue="orderbook" className="space-y-4">
        <TabsList>
          <TabsTrigger value="orderbook">Order Book</TabsTrigger>
          <TabsTrigger value="liquidity">Liquidity Analysis</TabsTrigger>
          <TabsTrigger value="timesales">Time & Sales</TabsTrigger>
        </TabsList>

        <TabsContent value="orderbook">
          <MarketMicrostructure />
        </TabsContent>

        <TabsContent value="liquidity">
          <Card>
            <CardHeader>
              <CardTitle>Liquidity Analysis</CardTitle>
              <CardDescription>Market depth and liquidity metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Liquidity analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timesales">
          <Card>
            <CardHeader>
              <CardTitle>Time & Sales</CardTitle>
              <CardDescription>Detailed transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Time & sales data will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
