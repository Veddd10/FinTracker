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

export default function StrategiesPage() {
  // Sample strategy performance data
  const strategyData = [
    { month: "Jan", momentum: 3.4, meanReversion: 2.1, machineLearn: 4.2 },
    { month: "Feb", momentum: 2.8, meanReversion: 3.2, machineLearn: 3.8 },
    { month: "Mar", momentum: 4.1, meanReversion: 2.9, machineLearn: 4.5 },
    { month: "Apr", momentum: 3.7, meanReversion: 3.4, machineLearn: 4.1 },
    { month: "May", momentum: 2.9, meanReversion: 3.8, machineLearn: 3.9 },
    { month: "Jun", momentum: 3.3, meanReversion: 3.5, machineLearn: 4.3 },
  ]

  return (
    <DashboardShell>
      <DashboardHeader heading="Algorithmic Strategies" text="Manage and monitor your trading strategies" />

      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="backtest">Backtest</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Strategy Performance</CardTitle>
              <CardDescription>Monthly returns by strategy type</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={strategyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `${value}%`} />
                  <Tooltip formatter={(value) => [`${value}%`, ""]} />
                  <Legend />
                  <Line type="monotone" dataKey="momentum" stroke="#4ade80" name="Momentum" />
                  <Line type="monotone" dataKey="meanReversion" stroke="#60a5fa" name="Mean Reversion" />
                  <Line type="monotone" dataKey="machineLearn" stroke="#f472b6" name="Machine Learning" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Momentum Strategy</CardTitle>
                <CardDescription>Trend-following algorithm</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+3.7%</div>
                <p className="text-xs text-muted-foreground">Monthly average return</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <div className="font-medium">Sharpe Ratio</div>
                    <div>1.82</div>
                  </div>
                  <div>
                    <div className="font-medium">Max Drawdown</div>
                    <div>-8.3%</div>
                  </div>
                  <div>
                    <div className="font-medium">Win Rate</div>
                    <div>68%</div>
                  </div>
                  <div>
                    <div className="font-medium">Avg. Holding</div>
                    <div>4.2 days</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Mean Reversion</CardTitle>
                <CardDescription>Statistical arbitrage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+3.2%</div>
                <p className="text-xs text-muted-foreground">Monthly average return</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <div className="font-medium">Sharpe Ratio</div>
                    <div>1.65</div>
                  </div>
                  <div>
                    <div className="font-medium">Max Drawdown</div>
                    <div>-6.1%</div>
                  </div>
                  <div>
                    <div className="font-medium">Win Rate</div>
                    <div>72%</div>
                  </div>
                  <div>
                    <div className="font-medium">Avg. Holding</div>
                    <div>2.1 days</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Machine Learning</CardTitle>
                <CardDescription>Neural network prediction</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+4.1%</div>
                <p className="text-xs text-muted-foreground">Monthly average return</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <div className="font-medium">Sharpe Ratio</div>
                    <div>2.04</div>
                  </div>
                  <div>
                    <div className="font-medium">Max Drawdown</div>
                    <div>-9.7%</div>
                  </div>
                  <div>
                    <div className="font-medium">Win Rate</div>
                    <div>65%</div>
                  </div>
                  <div>
                    <div className="font-medium">Avg. Holding</div>
                    <div>3.8 days</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="backtest">
          <Card>
            <CardHeader>
              <CardTitle>Strategy Backtesting</CardTitle>
              <CardDescription>Test your strategies against historical data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Backtesting module will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Strategy Settings</CardTitle>
              <CardDescription>Configure your algorithmic trading strategies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Strategy configuration will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
