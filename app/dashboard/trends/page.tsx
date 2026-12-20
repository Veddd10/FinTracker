"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { TrendingUp, TrendingDown, DollarSign, Calendar, Target, AlertTriangle } from "lucide-react"
import { useTransactions } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useCurrency } from "@/lib/currency-context"

export default function TrendsPage() {
  const { transactions } = useTransactions()
  const { budgets } = useBudgets()
  const { formatCurrency } = useCurrency()
  const [timeRange, setTimeRange] = useState("6months")

  // Calculate date range
  const now = new Date()
  const getDateRange = () => {
    switch (timeRange) {
      case "1month":
        return new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
      case "3months":
        return new Date(now.getFullYear(), now.getMonth() - 3, now.getDate())
      case "6months":
        return new Date(now.getFullYear(), now.getMonth() - 6, now.getDate())
      case "1year":
        return new Date(now.getFullYear() - 1, now.getMonth(), now.getDate())
      default:
        return new Date(now.getFullYear(), now.getMonth() - 6, now.getDate())
    }
  }

  const startDate = getDateRange()
  const filteredTransactions = transactions.filter((t) => new Date(t.date) >= startDate)

  // Monthly trends data
  const monthlyData = filteredTransactions.reduce(
    (acc, transaction) => {
      const month = new Date(transaction.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })
      if (!acc[month]) {
        acc[month] = { month, income: 0, expenses: 0, net: 0 }
      }
      if (transaction.type === "income") {
        acc[month].income += transaction.amount
      } else {
        acc[month].expenses += transaction.amount
      }
      acc[month].net = acc[month].income - acc[month].expenses
      return acc
    },
    {} as Record<string, any>,
  )

  const monthlyTrends = Object.values(monthlyData).sort(
    (a: any, b: any) => new Date(a.month).getTime() - new Date(b.month).getTime(),
  )

  // Category spending trends
  const categoryData = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce(
      (acc, transaction) => {
        if (!acc[transaction.category]) {
          acc[transaction.category] = 0
        }
        acc[transaction.category] += transaction.amount
        return acc
      },
      {} as Record<string, number>,
    )

  const categoryTrends = Object.entries(categoryData)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: (amount / Object.values(categoryData).reduce((a, b) => a + b, 0)) * 100,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 8)

  // Budget performance
  const budgetPerformance = budgets.map((budget) => {
    const spent = filteredTransactions
      .filter((t) => t.type === "expense" && t.category === budget.category)
      .reduce((sum, t) => sum + t.amount, 0)

    const percentage = (spent / budget.amount) * 100
    const status = percentage > 100 ? "over" : percentage > 80 ? "warning" : "good"

    return {
      ...budget,
      spent,
      percentage: Math.min(percentage, 100),
      status,
      remaining: Math.max(budget.amount - spent, 0),
    }
  })

  // Calculate summary metrics
  const totalIncome = filteredTransactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
  const totalExpenses = filteredTransactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)
  const netSavings = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0

  // Previous period comparison
  const prevStartDate = new Date(startDate)
  prevStartDate.setMonth(
    prevStartDate.getMonth() -
      (timeRange === "1month" ? 1 : timeRange === "3months" ? 3 : timeRange === "6months" ? 6 : 12),
  )
  const prevTransactions = transactions.filter((t) => new Date(t.date) >= prevStartDate && new Date(t.date) < startDate)
  const prevIncome = prevTransactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
  const prevExpenses = prevTransactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)

  const incomeChange = prevIncome > 0 ? ((totalIncome - prevIncome) / prevIncome) * 100 : 0
  const expenseChange = prevExpenses > 0 ? ((totalExpenses - prevExpenses) / prevExpenses) * 100 : 0

  const chartConfig = {
    income: { label: "Income", color: "hsl(var(--chart-1))" },
    expenses: { label: "Expenses", color: "hsl(var(--chart-2))" },
    net: { label: "Net", color: "hsl(var(--chart-3))" },
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Trends Analysis</h1>
          <p className="text-muted-foreground">Analyze your financial patterns and trends over time</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1month">Last Month</SelectItem>
            <SelectItem value="3months">Last 3 Months</SelectItem>
            <SelectItem value="6months">Last 6 Months</SelectItem>
            <SelectItem value="1year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalIncome)}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {incomeChange >= 0 ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              {Math.abs(incomeChange).toFixed(1)}% from previous period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {expenseChange <= 0 ? (
                <TrendingDown className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingUp className="mr-1 h-3 w-3 text-red-500" />
              )}
              {Math.abs(expenseChange).toFixed(1)}% from previous period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Savings</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(netSavings)}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Calendar className="mr-1 h-3 w-3" />
              {savingsRate.toFixed(1)}% savings rate
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Status</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{budgetPerformance.filter((b) => b.status === "over").length}</div>
            <div className="text-xs text-muted-foreground">budgets over limit</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="budgets">Budgets</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Income vs Expenses Trend</CardTitle>
                <CardDescription>Monthly comparison of income and expenses</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line type="monotone" dataKey="income" stroke="var(--color-income)" strokeWidth={2} />
                      <Line type="monotone" dataKey="expenses" stroke="var(--color-expenses)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Net Savings Trend</CardTitle>
                <CardDescription>Monthly net savings (income - expenses)</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="net"
                        stroke="var(--color-net)"
                        fill="var(--color-net)"
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
                <CardDescription>Top spending categories in the selected period</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryTrends}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="amount"
                        label={({ category, percentage }) => `${category} (${percentage.toFixed(1)}%)`}
                      >
                        {categoryTrends.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={`hsl(${index * 45}, 70%, 50%)`} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Breakdown</CardTitle>
                <CardDescription>Detailed spending by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryTrends.map((category, index) => (
                    <div key={category.category} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: `hsl(${index * 45}, 70%, 50%)` }}
                        />
                        <span className="font-medium">{category.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(category.amount)}</div>
                        <div className="text-sm text-muted-foreground">{category.percentage.toFixed(1)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="budgets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Budget Performance</CardTitle>
              <CardDescription>How you're tracking against your budgets</CardDescription>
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
                            budget.status === "over"
                              ? "destructive"
                              : budget.status === "warning"
                                ? "secondary"
                                : "default"
                          }
                        >
                          {budget.status === "over"
                            ? "Over Budget"
                            : budget.status === "warning"
                              ? "Warning"
                              : "On Track"}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">
                          {formatCurrency(budget.spent)} / {formatCurrency(budget.amount)}
                        </div>
                        <div className="text-sm text-muted-foreground">{budget.percentage.toFixed(1)}% used</div>
                      </div>
                    </div>
                    <Progress value={budget.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Financial Insights</CardTitle>
                <CardDescription>AI-powered analysis of your spending patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-100">Spending Pattern</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                      Your highest spending category is {categoryTrends[0]?.category || "N/A"}, accounting for{" "}
                      {categoryTrends[0]?.percentage.toFixed(1) || 0}% of total expenses.
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-100">Savings Rate</h4>
                    <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                      Your current savings rate is {savingsRate.toFixed(1)}%.
                      {savingsRate >= 20
                        ? " Excellent job!"
                        : savingsRate >= 10
                          ? " Good progress!"
                          : " Consider increasing your savings."}
                    </p>
                  </div>

                  <div className="p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
                    <h4 className="font-medium text-orange-900 dark:text-orange-100">Budget Alert</h4>
                    <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                      {budgetPerformance.filter((b) => b.status === "over").length > 0
                        ? `You have ${budgetPerformance.filter((b) => b.status === "over").length} budget(s) over limit.`
                        : "All budgets are within limits. Great job!"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>Personalized suggestions to improve your finances</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {savingsRate < 10 && (
                    <div className="p-4 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <h4 className="font-medium">Increase Savings</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Try to save at least 10-20% of your income. Consider reducing expenses in your top spending
                        categories.
                      </p>
                    </div>
                  )}

                  {budgetPerformance.filter((b) => b.status === "over").length > 0 && (
                    <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg">
                      <h4 className="font-medium">Budget Review</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Review and adjust budgets for categories where you're overspending. Consider setting more
                        realistic limits.
                      </p>
                    </div>
                  )}

                  {categoryTrends[0] && categoryTrends[0].percentage > 40 && (
                    <div className="p-4 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <h4 className="font-medium">Diversify Spending</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {categoryTrends[0].percentage.toFixed(1)}% of your spending is in {categoryTrends[0].category}.
                        Consider if this allocation aligns with your priorities.
                      </p>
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
