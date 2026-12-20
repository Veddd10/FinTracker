"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import { Target, TrendingUp, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { useTransactions } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useCurrency } from "@/lib/currency-context"

export default function BudgetPerformancePage() {
  const { transactions } = useTransactions()
  const { budgets } = useBudgets()
  const { formatCurrency } = useCurrency()
  const [timeRange, setTimeRange] = useState("current")

  // Calculate date range
  const now = new Date()
  const getDateRange = () => {
    switch (timeRange) {
      case "current":
        return { start: new Date(now.getFullYear(), now.getMonth(), 1), end: now }
      case "last":
        return {
          start: new Date(now.getFullYear(), now.getMonth() - 1, 1),
          end: new Date(now.getFullYear(), now.getMonth(), 0),
        }
      case "3months":
        return { start: new Date(now.getFullYear(), now.getMonth() - 3, 1), end: now }
      case "6months":
        return { start: new Date(now.getFullYear(), now.getMonth() - 6, 1), end: now }
      default:
        return { start: new Date(now.getFullYear(), now.getMonth(), 1), end: now }
    }
  }

  const { start: startDate, end: endDate } = getDateRange()
  const filteredTransactions = transactions.filter((t) => {
    const date = new Date(t.date)
    return date >= startDate && date <= endDate && t.type === "expense"
  })

  // Calculate budget performance
  const budgetPerformance = budgets.map((budget) => {
    const spent = filteredTransactions
      .filter((t) => t.category === budget.category)
      .reduce((sum, t) => sum + t.amount, 0)

    const percentage = budget.amount > 0 ? (spent / budget.amount) * 100 : 0
    const remaining = Math.max(budget.amount - spent, 0)
    const overspent = Math.max(spent - budget.amount, 0)

    let status: "excellent" | "good" | "warning" | "over" | "critical"
    if (percentage <= 50) status = "excellent"
    else if (percentage <= 75) status = "good"
    else if (percentage <= 90) status = "warning"
    else if (percentage <= 100) status = "over"
    else status = "critical"

    return {
      ...budget,
      spent,
      percentage: Math.min(percentage, 100),
      remaining,
      overspent,
      status,
      dailyAverage: spent / Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))),
      projectedSpend: spent * (new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() / now.getDate()),
    }
  })

  // Monthly budget trends
  const monthlyBudgetData = Array.from({ length: 6 }, (_, i) => {
    const month = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0)
    const monthTransactions = transactions.filter((t) => {
      const date = new Date(t.date)
      return date >= month && date <= monthEnd && t.type === "expense"
    })

    const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0)
    const totalSpent = monthTransactions.reduce((sum, t) => sum + t.amount, 0)

    return {
      month: month.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      budget: totalBudget,
      spent: totalSpent,
      percentage: totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0,
    }
  }).reverse()

  // Category performance
  const categoryPerformance = budgetPerformance.map((budget) => ({
    category: budget.category,
    budgeted: budget.amount,
    spent: budget.spent,
    variance: budget.spent - budget.amount,
    percentage: budget.percentage,
  }))

  // Summary metrics
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0)
  const totalSpent = budgetPerformance.reduce((sum, b) => sum + b.spent, 0)
  const totalRemaining = budgetPerformance.reduce((sum, b) => sum + b.remaining, 0)
  const totalOverspent = budgetPerformance.reduce((sum, b) => sum + b.overspent, 0)
  const overallPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

  const budgetsOnTrack = budgetPerformance.filter((b) => b.status === "excellent" || b.status === "good").length
  const budgetsAtRisk = budgetPerformance.filter((b) => b.status === "warning" || b.status === "over").length
  const budgetsOverLimit = budgetPerformance.filter((b) => b.status === "critical").length

  const chartConfig = {
    budget: { label: "Budget", color: "hsl(var(--chart-1))" },
    spent: { label: "Spent", color: "hsl(var(--chart-2))" },
    percentage: { label: "Percentage", color: "hsl(var(--chart-3))" },
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Budget Performance</h1>
          <p className="text-muted-foreground">
            Track your spending against budgets and identify areas for improvement
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="current">Current Month</SelectItem>
            <SelectItem value="last">Last Month</SelectItem>
            <SelectItem value="3months">Last 3 Months</SelectItem>
            <SelectItem value="6months">Last 6 Months</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalBudget)}</div>
            <div className="text-xs text-muted-foreground">{overallPercentage.toFixed(1)}% utilized</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalSpent)}</div>
            <div className="text-xs text-muted-foreground">
              {totalRemaining > 0
                ? `${formatCurrency(totalRemaining)} remaining`
                : `${formatCurrency(totalOverspent)} over budget`}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budgets On Track</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{budgetsOnTrack}</div>
            <div className="text-xs text-muted-foreground">out of {budgets.length} budgets</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Over Budget</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{budgetsOverLimit}</div>
            <div className="text-xs text-muted-foreground">{budgetsAtRisk} at risk</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Budget vs Actual Spending</CardTitle>
                <CardDescription>Comparison of budgeted amounts vs actual spending</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="budgeted" fill="var(--color-budget)" name="Budget" />
                      <Bar dataKey="spent" fill="var(--color-spent)" name="Spent" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Budget Utilization</CardTitle>
                <CardDescription>Percentage of budget used by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {budgetPerformance.map((budget) => (
                    <div key={budget.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{budget.category}</span>
                          <Badge
                            variant={
                              budget.status === "critical"
                                ? "destructive"
                                : budget.status === "over" || budget.status === "warning"
                                  ? "secondary"
                                  : "default"
                            }
                          >
                            {budget.status === "critical"
                              ? "Critical"
                              : budget.status === "over"
                                ? "Over"
                                : budget.status === "warning"
                                  ? "Warning"
                                  : budget.status === "good"
                                    ? "Good"
                                    : "Excellent"}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            {formatCurrency(budget.spent)} / {formatCurrency(budget.amount)}
                          </div>
                          <div className="text-sm text-muted-foreground">{budget.percentage.toFixed(1)}%</div>
                        </div>
                      </div>
                      <Progress value={Math.min(budget.percentage, 100)} className="h-2" />
                      {budget.overspent > 0 && (
                        <div className="text-sm text-red-600 dark:text-red-400">
                          Over by {formatCurrency(budget.overspent)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-4">
            {budgetPerformance.map((budget) => (
              <Card key={budget.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <span>{budget.category}</span>
                      <Badge
                        variant={
                          budget.status === "critical"
                            ? "destructive"
                            : budget.status === "over" || budget.status === "warning"
                              ? "secondary"
                              : "default"
                        }
                      >
                        {budget.status === "critical"
                          ? "Critical"
                          : budget.status === "over"
                            ? "Over Budget"
                            : budget.status === "warning"
                              ? "Warning"
                              : budget.status === "good"
                                ? "Good"
                                : "Excellent"}
                      </Badge>
                    </CardTitle>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{budget.percentage.toFixed(1)}%</div>
                      <div className="text-sm text-muted-foreground">of budget used</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Progress value={Math.min(budget.percentage, 100)} className="h-3" />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Budget</div>
                        <div className="font-medium">{formatCurrency(budget.amount)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Spent</div>
                        <div className="font-medium">{formatCurrency(budget.spent)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Remaining</div>
                        <div className={`font-medium ${budget.remaining > 0 ? "text-green-600" : "text-red-600"}`}>
                          {budget.remaining > 0
                            ? formatCurrency(budget.remaining)
                            : `-${formatCurrency(budget.overspent)}`}
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Daily Avg</div>
                        <div className="font-medium">{formatCurrency(budget.dailyAverage)}</div>
                      </div>
                    </div>

                    {budget.projectedSpend > budget.amount && (
                      <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-yellow-600" />
                          <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                            Projected to exceed budget by {formatCurrency(budget.projectedSpend - budget.amount)} this
                            month
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Budget Performance Trends</CardTitle>
              <CardDescription>Monthly budget utilization over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyBudgetData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar dataKey="budget" fill="var(--color-budget)" name="Budget" />
                    <Bar dataKey="spent" fill="var(--color-spent)" name="Spent" />
                    <Line type="monotone" dataKey="percentage" stroke="var(--color-percentage)" name="Utilization %" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Budget Optimization</CardTitle>
                <CardDescription>Suggestions to improve your budget performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {budgetsOverLimit > 0 && (
                    <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg">
                      <h4 className="font-medium text-red-900 dark:text-red-100">Critical Action Required</h4>
                      <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                        You have {budgetsOverLimit} budget(s) significantly over limit. Consider reducing spending in
                        these categories immediately.
                      </p>
                    </div>
                  )}

                  {budgetsAtRisk > 0 && (
                    <div className="p-4 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <h4 className="font-medium text-yellow-900 dark:text-yellow-100">Budget Review Needed</h4>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                        {budgetsAtRisk} budget(s) are at risk of being exceeded. Monitor spending closely in these
                        categories.
                      </p>
                    </div>
                  )}

                  {overallPercentage < 70 && (
                    <div className="p-4 border border-green-200 dark:border-green-800 rounded-lg">
                      <h4 className="font-medium text-green-900 dark:text-green-100">Great Job!</h4>
                      <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                        You're doing well with budget management. Consider allocating unused budget to savings or
                        investments.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Action Items</CardTitle>
                <CardDescription>Specific steps to improve your budget performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {budgetPerformance
                    .filter((b) => b.status === "critical" || b.status === "over")
                    .map((budget) => (
                      <div key={budget.id} className="p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                        <div className="font-medium text-red-900 dark:text-red-100">
                          Reduce {budget.category} spending
                        </div>
                        <div className="text-sm text-red-700 dark:text-red-300">
                          Cut back by {formatCurrency(budget.overspent)} to get back on track
                        </div>
                      </div>
                    ))}

                  {budgetPerformance
                    .filter((b) => b.status === "warning")
                    .map((budget) => (
                      <div key={budget.id} className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                        <div className="font-medium text-yellow-900 dark:text-yellow-100">
                          Monitor {budget.category} spending
                        </div>
                        <div className="text-sm text-yellow-700 dark:text-yellow-300">
                          You have {formatCurrency(budget.remaining)} left for this month
                        </div>
                      </div>
                    ))}

                  {budgetPerformance.every((b) => b.status === "excellent" || b.status === "good") && (
                    <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                      <div className="font-medium text-green-900 dark:text-green-100">All budgets on track!</div>
                      <div className="text-sm text-green-700 dark:text-green-300">
                        Consider increasing your savings rate or investing the surplus.
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
