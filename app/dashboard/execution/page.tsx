"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "@/components/ui/chart"

export default function ExecutionPage() {
  // Sample execution data
  const executionData = [
    { venue: "NYSE", slippage: 1.2, speed: 85, cost: 2.1 },
    { venue: "NASDAQ", slippage: 1.5, speed: 92, cost: 1.8 },
    { venue: "BATS", slippage: 0.9, speed: 78, cost: 1.5 },
    { venue: "IEX", slippage: 0.7, speed: 65, cost: 1.2 },
    { venue: "ARCA", slippage: 1.3, speed: 88, cost: 1.9 },
  ]

  return (
    <DashboardShell>
      <DashboardHeader heading="Execution Analysis" text="Analyze trade execution performance and venue statistics" />

      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="venues">Venues</TabsTrigger>
          <TabsTrigger value="algorithms">Algorithms</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Execution Performance</CardTitle>
              <CardDescription>Slippage and execution speed by venue</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={executionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="venue" />
                  <YAxis yAxisId="left" orientation="left" stroke="#4ade80" />
                  <YAxis yAxisId="right" orientation="right" stroke="#60a5fa" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="slippage" name="Slippage (bps)" fill="#4ade80" />
                  <Bar yAxisId="right" dataKey="speed" name="Speed (ms)" fill="#60a5fa" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Average Slippage</CardTitle>
                <CardDescription>Market impact measurement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.12 bps</div>
                <p className="text-xs text-muted-foreground">Across all venues</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Execution Speed</CardTitle>
                <CardDescription>Average latency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">81.6 ms</div>
                <p className="text-xs text-muted-foreground">Round-trip time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Transaction Cost</CardTitle>
                <CardDescription>Total execution cost</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.7 bps</div>
                <p className="text-xs text-muted-foreground">Including fees and slippage</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="venues">
          <Card>
            <CardHeader>
              <CardTitle>Venue Analysis</CardTitle>
              <CardDescription>Detailed statistics by trading venue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Venue analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="algorithms">
          <Card>
            <CardHeader>
              <CardTitle>Execution Algorithms</CardTitle>
              <CardDescription>Performance of different execution algorithms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Algorithm analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
