"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function MonthlyTrendsPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [incomeVsExpenseData, setIncomeVsExpenseData] = useState<any[]>([])
  const [timeRange, setTimeRange] = useState("6m")

  useEffect(() => {
    if (transactions.length > 0) {
      processData()
    }
  }, [transactions, timeRange])

  const processData = () => {
    // Process monthly data
    const monthlyMap = new Map<string, { income: number; expense: number; net: number }>()
    const now = new Date()
    let monthsToShow = 6

    if (timeRange === "3m") monthsToShow = 3
    if (timeRange === "6m") monthsToShow = 6
    if (timeRange === "12m") monthsToShow = 12
    if (timeRange === "all") monthsToShow = 24 // Show up to 2 years

    const startDate = new Date()
    startDate.setMonth(now.getMonth() - (monthsToShow - 1))

    // Initialize with months
    for (let i = 0; i < monthsToShow; i++) {
      const date = new Date(startDate)
      date.setMonth(startDate.getMonth() + i)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      monthlyMap.set(monthKey, { income: 0, expense: 0, net: 0 })
    }

    transactions.forEach((transaction) => {
      const date = new Date(transaction.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

      if (monthlyMap.has(monthKey)) {
        const current = monthlyMap.get(monthKey)!
        if (transaction.amount > 0) {
          current.income += transaction.amount
        } else {
          current.expense += Math.abs(transaction.amount)
        }
        current.net = current.income - current.expense
        monthlyMap.set(monthKey, current)
      }
    })

    const monthlyChartData = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, data]) => {
        const [year, monthNum] = month.split("-")
        const date = new Date(Number.parseInt(year), Number.parseInt(monthNum) - 1)
        const monthName = date.toLocaleString("default", { month: "short" })
        const yearShort = date.getFullYear().toString().slice(2)

        return {
          name: `${monthName} '${yearShort}`,
          income: data.income,
          expense: data.expense,
          net: data.net,
        }
      })

    setMonthlyData(monthlyChartData)

    // Process income vs expense data
    let totalIncome = 0
    let totalExpense = 0

    transactions.forEach((transaction) => {
      if (transaction.amount > 0) {
        totalIncome += transaction.amount
      } else {
        totalExpense += Math.abs(transaction.amount)
      }
    })

    setIncomeVsExpenseData([
      { name: "Income", value: totalIncome },
      { name: "Expenses", value: totalExpense },
    ])
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Monthly Trends" text="Analyze your income and expenses over time" />

      <div className="flex justify-end mb-4">
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3m">Last 3 months</SelectItem>
            <SelectItem value="6m">Last 6 months</SelectItem>
            <SelectItem value="12m">Last 12 months</SelectItem>
            <SelectItem value="all">All time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="monthly" className="space-y-4">
        <TabsList>
          <TabsTrigger value="monthly" className="cursor-pointer">
            Monthly Trends
          </TabsTrigger>
          <TabsTrigger value="income-expense" className="cursor-pointer">
            Income vs Expenses
          </TabsTrigger>
        </TabsList>

        <TabsContent value="monthly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Financial Trends</CardTitle>
              <CardDescription>Track your income and expenses over time</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {monthlyData.length > 0 ? (
                <Chart
                  type="bar"
                  data={monthlyData}
                  index="name"
                  categories={["income", "expense", "net"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["emerald", "rose", "blue"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No monthly data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Average Monthly Income</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-500">
                  {formatCurrency(
                    monthlyData.reduce((sum, month) => sum + month.income, 0) / Math.max(monthlyData.length, 1),
                  )}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Average Monthly Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-rose-500">
                  {formatCurrency(
                    monthlyData.reduce((sum, month) => sum + month.expense, 0) / Math.max(monthlyData.length, 1),
                  )}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Average Monthly Savings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-500">
                  {formatCurrency(
                    monthlyData.reduce((sum, month) => sum + month.net, 0) / Math.max(monthlyData.length, 1),
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="income-expense" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Income vs Expenses</CardTitle>
              <CardDescription>Compare your total income and expenses</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {incomeVsExpenseData.length > 0 ? (
                <Chart
                  type="donut"
                  data={incomeVsExpenseData}
                  index="name"
                  categories={["value"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["emerald", "rose"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No income/expense data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Income</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-500">
                  {formatCurrency(incomeVsExpenseData.find((d) => d.name === "Income")?.value || 0)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-rose-500">
                  {formatCurrency(incomeVsExpenseData.find((d) => d.name === "Expenses")?.value || 0)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Net Savings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-500">
                  {formatCurrency(
                    (incomeVsExpenseData.find((d) => d.name === "Income")?.value || 0) -
                      (incomeVsExpenseData.find((d) => d.name === "Expenses")?.value || 0),
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
