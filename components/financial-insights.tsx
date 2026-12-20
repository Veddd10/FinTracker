"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { Loader2 } from "lucide-react"

export function FinancialInsights() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [isLoading, setIsLoading] = useState(true)
  const [categoryData, setCategoryData] = useState<any[]>([])
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [incomeVsExpenseData, setIncomeVsExpenseData] = useState<any[]>([])

  useEffect(() => {
    if (transactions.length > 0) {
      // Process data for charts
      processChartData()
    } else {
      setIsLoading(false)
    }
  }, [transactions])

  const processChartData = () => {
    setIsLoading(true)

    // Process category data
    const categoryMap = new Map<string, number>()
    transactions.forEach((transaction) => {
      if (transaction.amount < 0) {
        // Only consider expenses for category breakdown
        const category = transaction.category || "Uncategorized"
        const currentAmount = categoryMap.get(category) || 0
        categoryMap.set(category, currentAmount + Math.abs(transaction.amount))
      }
    })

    const categoryChartData = Array.from(categoryMap.entries()).map(([category, amount]) => ({
      name: category,
      value: amount,
    }))

    setCategoryData(categoryChartData)

    // Process monthly data
    const monthlyMap = new Map<string, { income: number; expense: number }>()
    const now = new Date()
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(now.getMonth() - 5)

    // Initialize with last 6 months
    for (let i = 0; i < 6; i++) {
      const date = new Date(sixMonthsAgo)
      date.setMonth(sixMonthsAgo.getMonth() + i)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      monthlyMap.set(monthKey, { income: 0, expense: 0 })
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
        monthlyMap.set(monthKey, current)
      }
    })

    const monthlyChartData = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, data]) => {
        const [year, monthNum] = month.split("-")
        const date = new Date(Number.parseInt(year), Number.parseInt(monthNum) - 1)
        const monthName = date.toLocaleString("default", { month: "short" })

        return {
          name: monthName,
          income: data.income,
          expense: data.expense,
          net: data.income - data.expense,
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

    setIsLoading(false)
  }

  if (isLoading && transactions.length > 0) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Processing financial data...</span>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Insights</CardTitle>
        <CardDescription>Visualize your financial data to gain insights</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="categories">
          <TabsList className="mb-4">
            <TabsTrigger value="categories">Spending by Category</TabsTrigger>
            <TabsTrigger value="monthly">Monthly Trends</TabsTrigger>
            <TabsTrigger value="income-expense">Income vs Expenses</TabsTrigger>
          </TabsList>
          <TabsContent value="categories" className="h-80">
            {categoryData.length > 0 ? (
              <Chart
                type="pie"
                data={categoryData}
                index="name"
                categories={["value"]}
                valueFormatter={(value) => formatCurrency(value)}
                colors={["blue", "cyan", "amber", "emerald", "violet", "rose", "indigo", "pink"]}
                className="h-80"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <p className="text-muted-foreground">No expense data available to display</p>
              </div>
            )}
          </TabsContent>
          <TabsContent value="monthly" className="h-80">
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
          </TabsContent>
          <TabsContent value="income-expense" className="h-80">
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
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
