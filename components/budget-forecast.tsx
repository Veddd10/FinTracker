"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useRecurringTransactions } from "@/lib/recurring"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, TrendingDown, AlertTriangle, Calendar } from "lucide-react"

export function BudgetForecast() {
  const { transactions } = useTransactions()
  const { budgets } = useBudgets()
  const { recurringTransactions } = useRecurringTransactions()
  const { formatCurrency } = useCurrency()
  const [isLoading, setIsLoading] = useState(true)
  const [forecastData, setForecastData] = useState<any[]>([])
  const [savingsForecast, setSavingsForecast] = useState<any[]>([])
  const [budgetProjections, setBudgetProjections] = useState<any[]>([])
  const [forecastPeriod, setForecastPeriod] = useState<"3months" | "6months" | "12months">("3months")

  useEffect(() => {
    if (transactions.length > 0 || recurringTransactions.length > 0) {
      generateForecast(forecastPeriod)
    } else {
      setIsLoading(false)
    }
  }, [transactions, recurringTransactions, budgets, forecastPeriod])

  const generateForecast = (period: "3months" | "6months" | "12months") => {
    setIsLoading(true)

    // Determine number of months to forecast
    const monthsToForecast = period === "3months" ? 3 : period === "6months" ? 6 : 12

    // Get current date and set to first day of month
    const today = new Date()
    const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1)

    // Calculate average monthly income and expenses from past transactions
    const monthlyData = new Map<string, { income: number; expense: number }>()

    transactions.forEach((transaction) => {
      const date = new Date(transaction.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

      if (!monthlyData.has(monthKey)) {
        monthlyData.set(monthKey, { income: 0, expense: 0 })
      }

      const monthData = monthlyData.get(monthKey)!
      if (transaction.amount > 0) {
        monthData.income += transaction.amount
      } else {
        monthData.expense += Math.abs(transaction.amount)
      }

      monthlyData.set(monthKey, monthData)
    })

    // Calculate averages
    const totalMonths = monthlyData.size || 1 // Avoid division by zero
    let totalIncome = 0
    let totalExpense = 0

    monthlyData.forEach(({ income, expense }) => {
      totalIncome += income
      totalExpense += expense
    })

    const avgMonthlyIncome = totalIncome / totalMonths
    const avgMonthlyExpense = totalExpense / totalMonths

    // Process recurring transactions
    const recurringIncomes = recurringTransactions.filter((r) => r.amount > 0 && r.active)
    const recurringExpenses = recurringTransactions.filter((r) => r.amount < 0 && r.active)

    // Generate forecast data
    const forecast = []
    const savings = []
    let cumulativeSavings = 0

    // Get the last 3 months of actual data for comparison
    const actualMonths = Array.from(monthlyData.entries())
      .sort((a, b) => b[0].localeCompare(a[0])) // Sort in descending order
      .slice(0, 3)
      .reverse() // Put back in ascending order

    // Add actual data first (if available)
    actualMonths.forEach(([monthKey, data]) => {
      const [year, month] = monthKey.split("-")
      const date = new Date(Number.parseInt(year), Number.parseInt(month) - 1)
      const monthName = date.toLocaleString("default", { month: "short", year: "2-digit" })

      forecast.push({
        month: monthName,
        income: data.income,
        expense: data.expense,
        net: data.income - data.expense,
        type: "actual",
      })

      cumulativeSavings += data.income - data.expense
      savings.push({
        month: monthName,
        savings: cumulativeSavings,
        type: "actual",
      })
    })

    // Generate forecast months
    for (let i = 0; i < monthsToForecast; i++) {
      const forecastDate = new Date(currentMonth)
      forecastDate.setMonth(currentMonth.getMonth() + i)
      const monthName = forecastDate.toLocaleString("default", { month: "short", year: "2-digit" })

      // Start with average values
      let forecastedIncome = avgMonthlyIncome
      let forecastedExpense = avgMonthlyExpense

      // Add recurring transactions based on their frequency
      recurringIncomes.forEach((recurring) => {
        const shouldInclude = shouldIncludeRecurringInMonth(recurring, forecastDate)
        if (shouldInclude) {
          forecastedIncome += recurring.amount
        }
      })

      recurringExpenses.forEach((recurring) => {
        const shouldInclude = shouldIncludeRecurringInMonth(recurring, forecastDate)
        if (shouldInclude) {
          forecastedExpense += Math.abs(recurring.amount)
        }
      })

      // Apply a small random variation to make the forecast more realistic
      const variationFactor = 0.05 // 5% variation
      forecastedIncome *= 1 + (Math.random() * variationFactor * 2 - variationFactor)
      forecastedExpense *= 1 + (Math.random() * variationFactor * 2 - variationFactor)

      const netAmount = forecastedIncome - forecastedExpense

      forecast.push({
        month: monthName,
        income: forecastedIncome,
        expense: forecastedExpense,
        net: netAmount,
        type: "forecast",
      })

      cumulativeSavings += netAmount
      savings.push({
        month: monthName,
        savings: cumulativeSavings,
        type: "forecast",
      })
    }

    // Generate budget projections
    const projections = []

    if (budgets.length > 0) {
      budgets.forEach((budget) => {
        // Calculate average daily spend rate
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
        const dayOfMonth = today.getDate()
        const remainingDays = daysInMonth - dayOfMonth + 1

        const currentSpendRate = budget.spent / dayOfMonth
        const projectedTotal = budget.spent + currentSpendRate * remainingDays
        const percentOfBudget = (projectedTotal / budget.amount) * 100

        projections.push({
          name: budget.name,
          current: budget.spent,
          projected: projectedTotal,
          limit: budget.amount,
          percentOfBudget: Math.round(percentOfBudget),
        })
      })
    }

    setForecastData(forecast)
    setSavingsForecast(savings)
    setBudgetProjections(projections)
    setIsLoading(false)
  }

  const shouldIncludeRecurringInMonth = (recurring: any, targetMonth: Date) => {
    const startDate = new Date(recurring.startDate)

    // If recurring hasn't started yet or is already ended
    if (targetMonth < startDate) return false
    if (recurring.endDate && targetMonth > new Date(recurring.endDate)) return false

    switch (recurring.frequency) {
      case "monthly":
        return true
      case "quarterly":
        const monthDiff =
          (targetMonth.getFullYear() - startDate.getFullYear()) * 12 + targetMonth.getMonth() - startDate.getMonth()
        return monthDiff % 3 === 0
      case "yearly":
        return targetMonth.getMonth() === startDate.getMonth()
      case "biweekly":
        // Approximation: include in every month
        return true
      case "weekly":
        // Approximation: include in every month
        return true
      case "daily":
        return true
      default:
        return false
    }
  }

  if (isLoading && (transactions.length > 0 || recurringTransactions.length > 0)) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Generating forecast...</span>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Forecast</CardTitle>
        <CardDescription>Projected income, expenses, and savings based on your financial data</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-end">
          <Tabs value={forecastPeriod} onValueChange={(value: any) => setForecastPeriod(value)}>
            <TabsList>
              <TabsTrigger value="3months">3 Months</TabsTrigger>
              <TabsTrigger value="6months">6 Months</TabsTrigger>
              <TabsTrigger value="12months">12 Months</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Tabs defaultValue="income-expense">
          <TabsList className="mb-4">
            <TabsTrigger value="income-expense">Income & Expenses</TabsTrigger>
            <TabsTrigger value="savings">Savings Projection</TabsTrigger>
            <TabsTrigger value="budgets">Budget Projections</TabsTrigger>
          </TabsList>
          <TabsContent value="income-expense" className="h-80">
            {forecastData.length > 0 ? (
              <Chart
                type="bar"
                data={forecastData}
                index="month"
                categories={["income", "expense", "net"]}
                valueFormatter={(value) => formatCurrency(value)}
                colors={["emerald", "rose", "blue"]}
                className="h-80"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <p className="text-muted-foreground">No data available to generate forecast</p>
              </div>
            )}
          </TabsContent>
          <TabsContent value="savings" className="h-80">
            {savingsForecast.length > 0 ? (
              <Chart
                type="line"
                data={savingsForecast}
                index="month"
                categories={["savings"]}
                valueFormatter={(value) => formatCurrency(value)}
                colors={["blue"]}
                className="h-80"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <p className="text-muted-foreground">No data available to generate savings forecast</p>
              </div>
            )}
          </TabsContent>
          <TabsContent value="budgets" className="h-80">
            {budgetProjections.length > 0 ? (
              <div className="space-y-4">
                {budgetProjections.map((budget, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{budget.name}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">
                          {formatCurrency(budget.current)} → {formatCurrency(budget.projected)}
                        </span>
                        {budget.percentOfBudget > 100 ? (
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                        ) : budget.percentOfBudget > 90 ? (
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                    </div>
                    <div className="h-2 w-full bg-secondary overflow-hidden rounded-full">
                      <div
                        className={`h-full ${
                          budget.percentOfBudget > 100
                            ? "bg-red-500"
                            : budget.percentOfBudget > 90
                              ? "bg-yellow-500"
                              : "bg-green-500"
                        }`}
                        style={{ width: `${Math.min(budget.percentOfBudget, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Current: {formatCurrency(budget.current)}</span>
                      <span>Projected: {formatCurrency(budget.projected)}</span>
                      <span>Limit: {formatCurrency(budget.limit)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-full items-center justify-center">
                <p className="text-muted-foreground">No budget data available for projections</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        <div className="flex items-center">
          <Calendar className="mr-2 h-4 w-4" />
          <p>Forecast based on your transaction history and recurring transactions</p>
        </div>
      </CardFooter>
    </Card>
  )
}
