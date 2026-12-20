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
  ReferenceLine,
} from "@/components/ui/chart"

export default function ForecastingPage() {
  // Sample forecast data
  const forecastData = [
    // Historical data
    { month: "Jan 2023", actual: 3200, forecast: null },
    { month: "Feb 2023", actual: 3100, forecast: null },
    { month: "Mar 2023", actual: 3400, forecast: null },
    { month: "Apr 2023", actual: 3300, forecast: null },
    { month: "May 2023", actual: 3600, forecast: null },
    { month: "Jun 2023", actual: 3800, forecast: null },
    { month: "Jul 2023", actual: 3700, forecast: null },
    { month: "Aug 2023", actual: 3900, forecast: null },
    { month: "Sep 2023", actual: 4000, forecast: null },
    { month: "Oct 2023", actual: 4100, forecast: null },
    { month: "Nov 2023", actual: 4200, forecast: null },
    { month: "Dec 2023", actual: 4500, forecast: null },
    // Forecast data
    { month: "Jan 2024", actual: 4300, forecast: 4300 },
    { month: "Feb 2024", actual: 4400, forecast: 4400 },
    { month: "Mar 2024", actual: 4600, forecast: 4600 },
    { month: "Apr 2024", actual: null, forecast: 4700 },
    { month: "May 2024", actual: null, forecast: 4800 },
    { month: "Jun 2024", actual: null, forecast: 4900 },
    { month: "Jul 2024", actual: null, forecast: 5000 },
    { month: "Aug 2024", actual: null, forecast: 5100 },
    { month: "Sep 2024", actual: null, forecast: 5200 },
    { month: "Oct 2024", actual: null, forecast: 5300 },
    { month: "Nov 2024", actual: null, forecast: 5400 },
    { month: "Dec 2024", actual: null, forecast: 5600 },
  ]

  const savingsForecast = [
    // Historical data
    { month: "Jan 2023", actual: 1300, forecast: null, target: 1200 },
    { month: "Feb 2023", actual: 1100, forecast: null, target: 1200 },
    { month: "Mar 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Apr 2023", actual: 1300, forecast: null, target: 1200 },
    { month: "May 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Jun 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Jul 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Aug 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Sep 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Oct 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Nov 2023", actual: 1400, forecast: null, target: 1200 },
    { month: "Dec 2023", actual: 1500, forecast: null, target: 1200 },
    // Forecast data
    { month: "Jan 2024", actual: 1500, forecast: 1500, target: 1500 },
    { month: "Feb 2024", actual: 1500, forecast: 1500, target: 1500 },
    { month: "Mar 2024", actual: 1500, forecast: 1500, target: 1500 },
    { month: "Apr 2024", actual: null, forecast: 1600, target: 1500 },
    { month: "May 2024", actual: null, forecast: 1600, target: 1500 },
    { month: "Jun 2024", actual: null, forecast: 1700, target: 1500 },
    { month: "Jul 2024", actual: null, forecast: 1700, target: 1500 },
    { month: "Aug 2024", actual: null, forecast: 1800, target: 1500 },
    { month: "Sep 2024", actual: null, forecast: 1800, target: 1500 },
    { month: "Oct 2024", actual: null, forecast: 1900, target: 1500 },
    { month: "Nov 2024", actual: null, forecast: 1900, target: 1500 },
    { month: "Dec 2024", actual: null, forecast: 2000, target: 1500 },
  ]

  return (
    <DashboardShell>
      <DashboardHeader heading="Financial Forecasting" text="Predict future financial trends and outcomes" />

      <Tabs defaultValue="expenses" className="space-y-4">
        <TabsList>
          <TabsTrigger value="expenses">Expense Forecast</TabsTrigger>
          <TabsTrigger value="income">Income Forecast</TabsTrigger>
          <TabsTrigger value="savings">Savings Forecast</TabsTrigger>
          <TabsTrigger value="scenarios">Scenario Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Expense Forecast</CardTitle>
              <CardDescription>Projected expenses for the next 12 months</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => (value ? [`₹${value}`, ""] : ["N/A", ""])} />
                  <Legend />
                  <ReferenceLine x="Mar 2024" stroke="#94a3b8" label="Current" />
                  <Line type="monotone" dataKey="actual" stroke="#f87171" name="Actual Expenses" strokeWidth={2} />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="#94a3b8"
                    strokeDasharray="5 5"
                    name="Forecasted Expenses"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Projected Annual Expenses</CardTitle>
                <CardDescription>Next 12 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹60,600</div>
                <p className="text-xs text-muted-foreground">+12% from previous year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Monthly Average</CardTitle>
                <CardDescription>Projected</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹5,050</div>
                <p className="text-xs text-muted-foreground">+12% from current average</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Forecast Confidence</CardTitle>
                <CardDescription>Statistical accuracy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85%</div>
                <p className="text-xs text-muted-foreground">Based on historical patterns</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="income">
          <Card>
            <CardHeader>
              <CardTitle>Income Forecast</CardTitle>
              <CardDescription>Projected income for the next 12 months</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">Income forecast will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="savings">
          <Card>
            <CardHeader>
              <CardTitle>Savings Forecast</CardTitle>
              <CardDescription>Projected savings and targets</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={savingsForecast}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => (value ? [`₹${value}`, ""] : ["N/A", ""])} />
                  <Legend />
                  <ReferenceLine x="Mar 2024" stroke="#94a3b8" label="Current" />
                  <Line type="monotone" dataKey="actual" stroke="#4ade80" name="Actual Savings" strokeWidth={2} />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="#94a3b8"
                    strokeDasharray="5 5"
                    name="Forecasted Savings"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#f59e0b"
                    strokeDasharray="3 3"
                    name="Savings Target"
                    strokeWidth={1}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios">
          <Card>
            <CardHeader>
              <CardTitle>Scenario Analysis</CardTitle>
              <CardDescription>Compare different financial scenarios</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">Scenario analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
