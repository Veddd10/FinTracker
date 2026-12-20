"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

export default function IncomeForecastPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [historicalData, setHistoricalData] = useState<any[]>([])
  const [forecastData, setForecastData] = useState<any[]>([])
  const [timeRange, setTimeRange] = useState("6m")
  const [forecastMonths, setForecastMonths] = useState(6)
  const [growthRate, setGrowthRate] = useState(3) // 3% default growth rate

  useEffect(() => {
    if (transactions.length > 0) {
      processData()
    }
  }, [transactions, timeRange, forecastMonths, growthRate])

  const processData = () => {
    // Filter transactions by time range
    const now = new Date()
    let startDate = new Date()

    if (timeRange === "3m") startDate.setMonth(now.getMonth() - 3)
    else if (timeRange === "6m") startDate.setMonth(now.getMonth() - 6)
    else if (timeRange === "12m") startDate.setMonth(now.getMonth() - 12)
    else if (timeRange === "all") startDate = new Date(0) // Beginning of time

    const filteredTransactions = transactions.filter(
      (transaction) => new Date(transaction.date) >= startDate && transaction.amount > 0,
    )

    // Process monthly data
    const monthlyMap = new Map<string, number>()

    // Initialize with months
    const currentDate = new Date(startDate)
    while (currentDate <= now) {
      const monthKey = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`
      monthlyMap.set(monthKey, 0)
      currentDate.setMonth(currentDate.getMonth() + 1)
    }

    filteredTransactions.forEach((transaction) => {
      const date = new Date(transaction.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

      if (monthlyMap.has(monthKey)) {
        const currentAmount = monthlyMap.get(monthKey) || 0
        monthlyMap.set(monthKey, currentAmount + transaction.amount)
      }
    })

    const historicalChartData = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, amount]) => {
        const [year, monthNum] = month.split("-")
        const date = new Date(Number.parseInt(year), Number.parseInt(monthNum) - 1)
        const monthName = date.toLocaleString("default", { month: "short" })
        const yearShort = date.getFullYear().toString().slice(2)

        return {
          name: `${monthName} '${yearShort}`,
          income: amount,
          type: "Historical",
        }
      })

    setHistoricalData(historicalChartData)

    // Generate forecast data
    const forecastChartData = []

    // Get the last month's income as the starting point
    let lastMonthIncome = 0
    if (historicalChartData.length > 0) {
      lastMonthIncome = historicalChartData[historicalChartData.length - 1].income
    } else {
      // If no historical data, use a default value
      lastMonthIncome = 5000
    }

    // Calculate monthly growth factor
    const monthlyGrowthFactor = 1 + growthRate / 100

    // Generate forecast for the specified number of months
    const forecastDate = new Date(now)
    forecastDate.setMonth(forecastDate.getMonth() + 1) // Start from next month

    for (let i = 0; i < forecastMonths; i++) {
      const forecastIncome = lastMonthIncome * Math.pow(monthlyGrowthFactor, i + 1)
      const monthKey = `${forecastDate.getFullYear()}-${String(forecastDate.getMonth() + 1).padStart(2, "0")}`
      const monthName = forecastDate.toLocaleString("default", { month: "short" })
      const yearShort = forecastDate.getFullYear().toString().slice(2)

      forecastChartData.push({
        name: `${monthName} '${yearShort}`,
        income: forecastIncome,
        type: "Forecast",
      })

      forecastDate.setMonth(forecastDate.getMonth() + 1)
    }

    setForecastData(forecastChartData)
  }

  const combinedData = [...historicalData, ...forecastData]

  const averageHistoricalIncome =
    historicalData.length > 0 ? historicalData.reduce((sum, item) => sum + item.income, 0) / historicalData.length : 0

  const averageForecastIncome =
    forecastData.length > 0 ? forecastData.reduce((sum, item) => sum + item.income, 0) / forecastData.length : 0

  const totalForecastIncome = forecastData.reduce((sum, item) => sum + item.income, 0)

  return (
    <DashboardShell>
      <DashboardHeader heading="Income Forecast" text="Predict your future income based on historical trends" />

      <div className="grid gap-4 md:grid-cols-2 mb-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Forecast Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="historical-range">Historical Data Range</Label>
                <Select id="historical-range" value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3m">Last 3 months</SelectItem>
                    <SelectItem value="6m">Last 6 months</SelectItem>
                    <SelectItem value="12m">Last 12 months</SelectItem>
                    <SelectItem value="all">All available data</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="forecast-months">Forecast Period: {forecastMonths} months</Label>
                </div>
                <Slider
                  id="forecast-months"
                  min={1}
                  max={24}
                  step={1}
                  value={[forecastMonths]}
                  onValueChange={(value) => setForecastMonths(value[0])}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="growth-rate">Growth Rate: {growthRate}%</Label>
                </div>
                <Slider
                  id="growth-rate"
                  min={-10}
                  max={20}
                  step={0.5}
                  value={[growthRate]}
                  onValueChange={(value) => setGrowthRate(value[0])}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Forecast Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Average Historical Income</p>
                  <p className="text-2xl font-bold text-blue-500">{formatCurrency(averageHistoricalIncome)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Average Forecast Income</p>
                  <p className="text-2xl font-bold text-emerald-500">{formatCurrency(averageForecastIncome)}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Total Forecast Income ({forecastMonths} months)</p>
                <p className="text-2xl font-bold text-emerald-500">{formatCurrency(totalForecastIncome)}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Growth Projection</p>
                <p className="text-2xl font-bold">
                  {growthRate > 0 ? "+" : ""}
                  {growthRate}% monthly
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Income Forecast</CardTitle>
          <CardDescription>Historical data and future income projections</CardDescription>
        </CardHeader>
        <CardContent className="h-96">
          {combinedData.length > 0 ? (
            <Chart
              type="line"
              data={combinedData}
              index="name"
              categories={["income"]}
              valueFormatter={(value) => formatCurrency(value)}
              colors={["blue"]}
              className="h-80"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-muted-foreground">No data available to display</p>
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
