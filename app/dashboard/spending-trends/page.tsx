"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SpendingTrendsPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [spendingTrends, setSpendingTrends] = useState<any[]>([])
  const [timeRange, setTimeRange] = useState("6m")
  const [interval, setInterval] = useState("monthly")

  useEffect(() => {
    if (transactions.length > 0) {
      processData()
    }
  }, [transactions, timeRange, interval])

  const processData = () => {
    // Filter transactions by time range
    const now = new Date()
    let startDate = new Date()

    if (timeRange === "3m") startDate.setMonth(now.getMonth() - 3)
    else if (timeRange === "6m") startDate.setMonth(now.getMonth() - 6)
    else if (timeRange === "12m") startDate.setMonth(now.getMonth() - 12)
    else if (timeRange === "all") startDate = new Date(0) // Beginning of time

    const filteredTransactions = transactions.filter(
      (transaction) => new Date(transaction.date) >= startDate && transaction.amount < 0,
    )

    // Process spending trends based on interval
    if (interval === "monthly") {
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
          monthlyMap.set(monthKey, currentAmount + Math.abs(transaction.amount))
        }
      })

      const spendingTrendsData = Array.from(monthlyMap.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([month, amount]) => {
          const [year, monthNum] = month.split("-")
          const date = new Date(Number.parseInt(year), Number.parseInt(monthNum) - 1)
          const monthName = date.toLocaleString("default", { month: "short" })
          const yearShort = date.getFullYear().toString().slice(2)

          return {
            name: `${monthName} '${yearShort}`,
            value: amount,
          }
        })

      setSpendingTrends(spendingTrendsData)
    } else if (interval === "weekly") {
      // Weekly interval logic
      const weeklyMap = new Map<string, number>()

      // Get the week number for a date
      const getWeekNumber = (d: Date) => {
        const date = new Date(d.getTime())
        date.setHours(0, 0, 0, 0)
        date.setDate(date.getDate() + 3 - ((date.getDay() + 6) % 7))
        const week1 = new Date(date.getFullYear(), 0, 4)
        return 1 + Math.round(((date.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7)
      }

      // Initialize with weeks
      const currentDate = new Date(startDate)
      while (currentDate <= now) {
        const weekKey = `${currentDate.getFullYear()}-W${getWeekNumber(currentDate)}`
        weeklyMap.set(weekKey, 0)
        currentDate.setDate(currentDate.getDate() + 7)
      }

      filteredTransactions.forEach((transaction) => {
        const date = new Date(transaction.date)
        const weekKey = `${date.getFullYear()}-W${getWeekNumber(date)}`

        if (weeklyMap.has(weekKey)) {
          const currentAmount = weeklyMap.get(weekKey) || 0
          weeklyMap.set(weekKey, currentAmount + Math.abs(transaction.amount))
        }
      })

      const spendingTrendsData = Array.from(weeklyMap.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([week, amount]) => {
          return {
            name: week,
            value: amount,
          }
        })

      setSpendingTrends(spendingTrendsData)
    } else if (interval === "daily") {
      // Daily interval logic
      const dailyMap = new Map<string, number>()

      // Initialize with days (limit to last 30 days for daily view)
      let dailyStartDate = new Date(now)
      if (timeRange === "all" || timeRange === "12m" || timeRange === "6m") {
        dailyStartDate.setDate(now.getDate() - 30)
      } else {
        dailyStartDate = new Date(startDate)
      }

      const currentDate = new Date(dailyStartDate)
      while (currentDate <= now) {
        const dayKey = currentDate.toISOString().split("T")[0]
        dailyMap.set(dayKey, 0)
        currentDate.setDate(currentDate.getDate() + 1)
      }

      filteredTransactions.forEach((transaction) => {
        const date = new Date(transaction.date)
        const dayKey = date.toISOString().split("T")[0]

        if (dailyMap.has(dayKey)) {
          const currentAmount = dailyMap.get(dayKey) || 0
          dailyMap.set(dayKey, currentAmount + Math.abs(transaction.amount))
        }
      })

      const spendingTrendsData = Array.from(dailyMap.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([day, amount]) => {
          const date = new Date(day)
          return {
            name: date.toLocaleDateString("default", { month: "short", day: "numeric" }),
            value: amount,
          }
        })

      setSpendingTrends(spendingTrendsData)
    }
  }

  const averageSpending =
    spendingTrends.length > 0 ? spendingTrends.reduce((sum, item) => sum + item.value, 0) / spendingTrends.length : 0

  const highestSpending = spendingTrends.length > 0 ? Math.max(...spendingTrends.map((item) => item.value)) : 0

  const lowestSpending = spendingTrends.length > 0 ? Math.min(...spendingTrends.map((item) => item.value)) : 0

  const highestPeriod = spendingTrends.find((item) => item.value === highestSpending)?.name || "N/A"
  const lowestPeriod = spendingTrends.find((item) => item.value === lowestSpending)?.name || "N/A"

  return (
    <DashboardShell>
      <DashboardHeader heading="Spending Trends" text="Analyze how your spending changes over time" />

      <div className="flex flex-col sm:flex-row justify-end gap-2 mb-4">
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3m">Last 3 months</SelectItem>
            <SelectItem value="6m">Last 6 months</SelectItem>
            <SelectItem value="12m">Last 12 months</SelectItem>
            <SelectItem value="all">All time</SelectItem>
          </SelectContent>
        </Select>

        <Select value={interval} onValueChange={setInterval}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Select interval" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Spending Trends</CardTitle>
          <CardDescription>How your spending has changed over time</CardDescription>
        </CardHeader>
        <CardContent className="h-96">
          {spendingTrends.length > 0 ? (
            <Chart
              type="bar"
              data={spendingTrends}
              index="name"
              categories={["value"]}
              valueFormatter={(value) => formatCurrency(value)}
              colors={["rose"]}
              className="h-80"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-muted-foreground">No spending trend data available to display</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3 mt-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-500">{formatCurrency(averageSpending)}</div>
            <p className="text-xs text-muted-foreground">
              Per {interval === "daily" ? "day" : interval === "weekly" ? "week" : "month"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Highest Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-500">{formatCurrency(highestSpending)}</div>
            <p className="text-xs text-muted-foreground">{highestPeriod}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Lowest Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">{formatCurrency(lowestSpending)}</div>
            <p className="text-xs text-muted-foreground">{lowestPeriod}</p>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
