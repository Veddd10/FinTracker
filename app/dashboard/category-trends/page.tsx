"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function CategoryTrendsPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [categoryTrends, setCategoryTrends] = useState<any[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [timeRange, setTimeRange] = useState("6m")

  useEffect(() => {
    if (transactions.length > 0) {
      // Extract all unique categories
      const uniqueCategories = new Set<string>()
      transactions.forEach((transaction) => {
        if (transaction.category) {
          uniqueCategories.add(transaction.category)
        }
      })
      const categoryList = Array.from(uniqueCategories)
      setCategories(categoryList)

      // Set default selected category if not already set
      if (!selectedCategory && categoryList.length > 0) {
        setSelectedCategory(categoryList[0])
      }

      processData()
    }
  }, [transactions, selectedCategory, timeRange])

  const processData = () => {
    if (!selectedCategory) return

    // Filter transactions by time range
    const now = new Date()
    let startDate = new Date()

    if (timeRange === "3m") startDate.setMonth(now.getMonth() - 3)
    else if (timeRange === "6m") startDate.setMonth(now.getMonth() - 6)
    else if (timeRange === "12m") startDate.setMonth(now.getMonth() - 12)
    else if (timeRange === "all") startDate = new Date(0) // Beginning of time

    const filteredTransactions = transactions.filter(
      (transaction) => new Date(transaction.date) >= startDate && transaction.category === selectedCategory,
    )

    // Process monthly data for the selected category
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

    const categoryTrendsData = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, amount]) => {
        const [year, monthNum] = month.split("-")
        const date = new Date(Number.parseInt(year), Number.parseInt(monthNum) - 1)
        const monthName = date.toLocaleString("default", { month: "short" })
        const yearShort = date.getFullYear().toString().slice(2)

        return {
          name: `${monthName} '${yearShort}`,
          amount: amount,
        }
      })

    setCategoryTrends(categoryTrendsData)
  }

  const totalAmount = categoryTrends.reduce((sum, item) => sum + item.amount, 0)
  const averageMonthlyAmount = categoryTrends.length > 0 ? totalAmount / categoryTrends.length : 0

  return (
    <DashboardShell>
      <DashboardHeader heading="Category Trends" text="Analyze how spending in specific categories changes over time" />

      <div className="flex flex-col sm:flex-row justify-end gap-2 mb-4">
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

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
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{selectedCategory} Trends</CardTitle>
          <CardDescription>How your spending in {selectedCategory} has changed over time</CardDescription>
        </CardHeader>
        <CardContent className="h-96">
          {categoryTrends.length > 0 ? (
            <Chart
              type="line"
              data={categoryTrends}
              index="name"
              categories={["amount"]}
              valueFormatter={(value) => formatCurrency(value)}
              colors={["violet"]}
              className="h-80"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-muted-foreground">No data available for the selected category</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3 mt-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalAmount)}</div>
            <p className="text-xs text-muted-foreground">In {selectedCategory} for the selected period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Monthly Average</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(averageMonthlyAmount)}</div>
            <p className="text-xs text-muted-foreground">Per month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Highest Month</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryTrends.length > 0 ? (
              <>
                <div className="text-2xl font-bold">
                  {formatCurrency(Math.max(...categoryTrends.map((item) => item.amount)))}
                </div>
                <p className="text-xs text-muted-foreground">
                  {
                    categoryTrends.reduce((max, month) => (month.amount > max.amount ? month : max), categoryTrends[0])
                      .name
                  }
                </p>
              </>
            ) : (
              <div className="text-2xl font-bold">N/A</div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
