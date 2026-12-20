"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "@/components/ui/chart"

export default function LatencyPage() {
  // Sample latency data
  const latencyData = [
    { time: "09:30", network: 0.8, processing: 1.2, exchange: 2.5, total: 4.5 },
    { time: "10:00", network: 0.9, processing: 1.1, exchange: 2.3, total: 4.3 },
    { time: "10:30", network: 1.2, processing: 1.3, exchange: 2.6, total: 5.1 },
    { time: "11:00", network: 0.7, processing: 1.0, exchange: 2.2, total: 3.9 },
    { time: "11:30", network: 0.8, processing: 1.1, exchange: 2.4, total: 4.3 },
    { time: "12:00", network: 1.0, processing: 1.2, exchange: 2.5, total: 4.7 },
    { time: "12:30", network: 1.1, processing: 1.3, exchange: 2.7, total: 5.1 },
    { time: "13:00", network: 0.9, processing: 1.2, exchange: 2.4, total: 4.5 },
    { time: "13:30", network: 0.8, processing: 1.1, exchange: 2.3, total: 4.2 },
    { time: "14:00", network: 0.7, processing: 1.0, exchange: 2.2, total: 3.9 },
    { time: "14:30", network: 0.9, processing: 1.1, exchange: 2.4, total: 4.4 },
    { time: "15:00", network: 1.0, processing: 1.2, exchange: 2.5, total: 4.7 },
    { time: "15:30", network: 1.2, processing: 1.4, exchange: 2.8, total: 5.4 },
    { time: "16:00", network: 0.9, processing: 1.2, exchange: 2.5, total: 4.6 },
  ]

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Latency Monitoring"
        text="Monitor and analyze system latency for high-frequency trading"
      />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="network">Network</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="exchange">Exchange</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Latency Breakdown</CardTitle>
              <CardDescription>Latency components throughout the trading day</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={latencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis tickFormatter={(value) => `${value} ms`} />
                  <Tooltip formatter={(value) => [`${value} ms`, ""]} />
                  <Legend />
                  <Line type="monotone" dataKey="network" stroke="#4ade80" name="Network" />
                  <Line type="monotone" dataKey="processing" stroke="#60a5fa" name="Processing" />
                  <Line type="monotone" dataKey="exchange" stroke="#f472b6" name="Exchange" />
                  <Line type="monotone" dataKey="total" stroke="#f59e0b" name="Total" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Total Latency</CardTitle>
                <CardDescription>End-to-end</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.5 ms</div>
                <p className="text-xs text-muted-foreground">Average round-trip time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Network</CardTitle>
                <CardDescription>Data transmission</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0.9 ms</div>
                <p className="text-xs text-muted-foreground">Average network latency</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Processing</CardTitle>
                <CardDescription>Algorithm execution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.2 ms</div>
                <p className="text-xs text-muted-foreground">Average processing time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Exchange</CardTitle>
                <CardDescription>Exchange processing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.4 ms</div>
                <p className="text-xs text-muted-foreground">Average exchange latency</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="network">
          <Card>
            <CardHeader>
              <CardTitle>Network Latency</CardTitle>
              <CardDescription>Detailed network performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Network latency analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="processing">
          <Card>
            <CardHeader>
              <CardTitle>Processing Latency</CardTitle>
              <CardDescription>Algorithm and system processing time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Processing latency analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exchange">
          <Card>
            <CardHeader>
              <CardTitle>Exchange Latency</CardTitle>
              <CardDescription>Exchange connectivity and processing time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Exchange latency analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
