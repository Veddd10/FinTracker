"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export default function ExpensesAnalysisPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()

  const [categoryData, setCategoryData] = useState<any[]>([])
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [timeRange, setTimeRange] = useState("6m")

  useEffect(() => {
    processData()
  }, [transactions, timeRange])

  const processData = () => {
    const now = new Date()
    let startDate = new Date()

    if (timeRange === "3m") startDate.setMonth(now.getMonth() - 3)
    else if (timeRange === "6m") startDate.setMonth(now.getMonth() - 6)
    else if (timeRange === "12m") startDate.setMonth(now.getMonth() - 12)
    else if (timeRange === "all") startDate = new Date(0)

    const filteredTransactions = transactions.filter((transaction) => {
      const safeDate = transaction.date
        ? new Date(transaction.date)
        : transaction.createdAt
        ? new Date(transaction.createdAt)
        : null

      if (!safeDate || isNaN(safeDate.getTime())) return false

      return safeDate >= startDate && transaction.amount < 0
    })

    const categoryMap = new Map<string, number>()

    filteredTransactions.forEach((transaction) => {
      const category = transaction.category || "Uncategorized"
      const currentAmount = categoryMap.get(category) || 0
      categoryMap.set(
        category,
        currentAmount + Math.abs(Number(transaction.amount))
      )
    })

    const categoryChartData = Array.from(categoryMap.entries())
      .map(([category, amount]) => ({
        name: category,
        value: amount,
      }))
      .sort((a, b) => b.value - a.value)

    setCategoryData(categoryChartData)

    const monthlyMap = new Map<string, number>()
    const currentDate = new Date(startDate)

    while (currentDate <= now) {
      const monthKey = `${currentDate.getFullYear()}-${String(
        currentDate.getMonth() + 1
      ).padStart(2, "0")}`

      monthlyMap.set(monthKey, 0)
      currentDate.setMonth(currentDate.getMonth() + 1)
    }

    filteredTransactions.forEach((transaction) => {
      const safeDate = transaction.date
        ? new Date(transaction.date)
        : transaction.createdAt
        ? new Date(transaction.createdAt)
        : null

      if (!safeDate || isNaN(safeDate.getTime())) return

      const monthKey = `${safeDate.getFullYear()}-${String(
        safeDate.getMonth() + 1
      ).padStart(2, "0")}`

      if (monthlyMap.has(monthKey)) {
        const currentAmount = monthlyMap.get(monthKey) || 0
        monthlyMap.set(
          monthKey,
          currentAmount + Math.abs(Number(transaction.amount))
        )
      }
    })

    const monthlyChartData = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, amount]) => {
        const [year, monthNum] = month.split("-")
        const date = new Date(
          Number.parseInt(year),
          Number.parseInt(monthNum) - 1
        )

        const monthName = date.toLocaleString("default", {
          month: "short",
        })

        const yearShort = date.getFullYear().toString().slice(2)

        return {
          name: `${monthName} '${yearShort}`,
          value: amount,
        }
      })

    setMonthlyData(monthlyChartData)
  }

  const totalExpenses = categoryData.reduce(
    (sum, category) => sum + category.value,
    0
  )

  const averageMonthlyExpense =
    monthlyData.length > 0
      ? monthlyData.reduce((sum, month) => sum + month.value, 0) /
        monthlyData.length
      : 0

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Expenses Analysis"
        text="Analyze your spending patterns in detail"
      />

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

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Total Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-rose-500">
                  {formatCurrency(totalExpenses)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Average Monthly</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-rose-500">
                  {formatCurrency(averageMonthlyExpense)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {categoryData[0]?.name || "N/A"}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <CardTitle>Expenses by Category</CardTitle>
            </CardHeader>
            <CardContent className="h-96">
              <Chart
                type="pie"
                data={categoryData}
                index="name"
                categories={["value"]}
                className="h-80"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Trends</CardTitle>
            </CardHeader>
            <CardContent className="h-96">
              <Chart
                type="bar"
                data={monthlyData}
                index="name"
                categories={["value"]}
                className="h-80"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}