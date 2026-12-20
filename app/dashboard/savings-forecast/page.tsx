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

export default function SavingsForecastPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [historicalData, setHistoricalData] = useState<any[]>([])
  const [forecastData, setForecastData] = useState<any[]>([])
  const [timeRange, setTimeRange] = useState("6m")
  const [forecastMonths, setForecastMonths] = useState(12)
  const [savingsRate, setSavingsRate] = useState(20) // 20% default savings rate
  const [incomeGrowthRate, setIncomeGrowthRate] = useState(3) // 3% default income growth rate
  const [expenseGrowthRate, setExpenseGrowthRate] = useState(2) // 2% default expense growth rate

  useEffect(() => {
    if (transactions.length > 0) {
      processData()
    }
  }, [transactions, timeRange, forecastMonths, savingsRate, incomeGrowthRate, expenseGrowthRate])

  const processData = () => {
    // Filter transactions by time range
    const now = new Date()
    let startDate = new Date()

    if (timeRange === "3m") startDate.setMonth(now.getMonth() - 3)
    else if (timeRange === "6m") startDate.setMonth(now.getMonth() - 6)
    else if (timeRange === "12m") startDate.setMonth(now.getMonth() - 12)
    else if (timeRange === "all") startDate = new Date(0) // Beginning of time

    const filteredTransactions = transactions.filter((transaction) => new Date(transaction.date) >= startDate)

    // Process monthly data
    const monthlyMap = new Map<string, { income: number; expense: number; savings: number }>()

    // Initialize with months
    const currentDate = new Date(startDate)
    while (currentDate <= now) {
      const monthKey = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`
      monthlyMap.set(monthKey, { income: 0, expense: 0, savings: 0 })
      currentDate.setMonth(currentDate.getMonth() + 1)
    }

    filteredTransactions.forEach((transaction) => {
      const date = new Date(transaction.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

      if (monthlyMap.has(monthKey)) {
        const current = monthlyMap.get(monthKey)!
        if (transaction.amount > 0) {
          current.income += transaction.amount
        } else {
          current.expense += Math.abs(transaction.amount)
        }
        current.savings = current.income - current.expense
        monthlyMap.set(monthKey, current)
      }
    })

    const historicalChartData = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, data]) => {
        const [year, monthNum] = month.split("-")
        const date = new Date(Number.parseInt(year), Number.parseInt(monthNum) - 1)
        const monthName = date.toLocaleString("default", { month: "short" })
        const yearShort = date.getFullYear().toString().slice(2)

        return {
          name: `${monthName} '${yearShort}`,
          savings: data.savings,
          type: "Historical",
        }
      })

    setHistoricalData(historicalChartData)

    // Generate forecast data
    const forecastChartData = []

    // Get the last month's data as the starting point
    let lastMonthIncome = 0
    let lastMonthExpense = 0

    if (historicalChartData.length > 0) {
      // Get average income and expense from last 3 months or all available data
      const lastMonths = historicalChartData.slice(-Math.min(3, historicalChartData.length))
      const avgIncome =
        lastMonths.reduce((sum, month) => {
          const monthData = monthlyMap.get(month.name.slice(-4) + "-" + month.name.slice(0, 3))
          return sum + (monthData?.income || 0)
        }, 0) / lastMonths.length

      const avgExpense =
        lastMonths.reduce((sum, month) => {
          const monthData = monthlyMap.get(month.name.slice(-4) + "-" + month.name.slice(0, 3))
          return sum + (monthData?.expense || 0)
        }, 0) / lastMonths.length

      lastMonthIncome = avgIncome
      lastMonthExpense = avgExpense
    } else {
      // If no historical data, use default values
      lastMonthIncome = 5000
      lastMonthExpense = 4000
    }

    // Calculate monthly growth factors
    const monthlyIncomeGrowthFactor = 1 + incomeGrowthRate / 100
    const monthlyExpenseGrowthFactor = 1 + expenseGrowthRate / 100

    // Generate forecast for the specified number of months
    const forecastDate = new Date(now)
    forecastDate.setMonth(forecastDate.getMonth() + 1) // Start from next month

    let cumulativeSavings = 0

    for (let i = 0; i < forecastMonths; i++) {
      const forecastIncome = lastMonthIncome * Math.pow(monthlyIncomeGrowthFactor, i + 1)
      const forecastExpense = lastMonthExpense * Math.pow(monthlyExpenseGrowthFactor, i + 1)
      const forecastSavings = forecastIncome * (savingsRate / 100)

      cumulativeSavings += forecastSavings

      const monthName = forecastDate.toLocaleString("default", { month: "short" })
      const yearShort = forecastDate.getFullYear().toString().slice(2)

      forecastChartData.push({
        name: `${monthName} '${yearShort}`,
        savings: forecastSavings,
        cumulative: cumulativeSavings,
        type: "Forecast",
      })

      forecastDate.setMonth(forecastDate.getMonth() + 1)
    }

    setForecastData(forecastChartData)
  }

  const combinedData = [...historicalData, ...forecastData]

  const totalForecastSavings = forecastData.reduce((sum, item) => sum + item.savings, 0)
  const averageMonthlySavings = forecastData.length > 0 ? totalForecastSavings / forecastData.length : 0
  const finalCumulativeSavings = forecastData.length > 0 ? forecastData[forecastData.length - 1].cumulative : 0

  return (
    <DashboardShell>
      <DashboardHeader heading="Savings Forecast" text="Project your future savings based on historical trends" />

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
                  max={36}
                  step={1}
                  value={[forecastMonths]}
                  onValueChange={(value) => setForecastMonths(value[0])}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="savings-rate">Savings Rate: {savingsRate}%</Label>
                </div>
                <Slider
                  id="savings-rate"
                  min={5}
                  max={50}
                  step={1}
                  value={[savingsRate]}
                  onValueChange={(value) => setSavingsRate(value[0])}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="income-growth">Income Growth: {incomeGrowthRate}%</Label>
                </div>
                <Slider
                  id="income-growth"
                  min={-5}
                  max={15}
                  step={0.5}
                  value={[incomeGrowthRate]}
                  onValueChange={(value) => setIncomeGrowthRate(value[0])}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="expense-growth">Expense Growth: {expenseGrowthRate}%</Label>
                </div>
                <Slider
                  id="expense-growth"
                  min={-5}
                  max={15}
                  step={0.5}
                  value={[expenseGrowthRate]}
                  onValueChange={(value) => setExpenseGrowthRate(value[0])}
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
                  <p className="text-sm text-muted-foreground">Total Forecast Savings</p>
                  <p className="text-2xl font-bold text-blue-500">{formatCurrency(totalForecastSavings)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Average Monthly</p>
                  <p className="text-2xl font-bold text-blue-500">{formatCurrency(averageMonthlySavings)}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Cumulative Savings ({forecastMonths} months)</p>
                <p className="text-2xl font-bold text-emerald-500">{formatCurrency(finalCumulativeSavings)}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Savings Rate</p>
                <p className="text-2xl font-bold">{savingsRate}% of income</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Savings Forecast</CardTitle>
          <CardDescription>Historical data and future savings projections</CardDescription>
        </CardHeader>
        <CardContent className="h-96">
          {combinedData.length > 0 ? (
            <Chart
              type="line"
              data={combinedData}
              index="name"
              categories={["savings", "cumulative"]}
              valueFormatter={(value) => formatCurrency(value)}
              colors={["blue", "emerald"]}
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
