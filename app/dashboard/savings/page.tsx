"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SavingsPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [cumulativeData, setCumulativeData] = useState<any[]>([])
  const [savingsRate, setSavingsRate] = useState<any[]>([])
  const [timeRange, setTimeRange] = useState("6m")

  useEffect(() => {
    if (transactions.length > 0) {
      processData()
    }
  }, [transactions, timeRange])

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
    const monthlyMap = new Map<string, { income: number; expense: number; savings: number; rate: number }>()

    // Initialize with months
    const currentDate = new Date(startDate)
    while (currentDate <= now) {
      const monthKey = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`
      monthlyMap.set(monthKey, { income: 0, expense: 0, savings: 0, rate: 0 })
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
        current.rate = current.income > 0 ? (current.savings / current.income) * 100 : 0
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
          savings: data.savings,
        }
      })

    setMonthlyData(monthlyChartData)

    // Calculate cumulative savings
    let cumulativeSavings = 0
    const cumulativeChartData = monthlyChartData.map((month) => {
      cumulativeSavings += month.savings
      return {
        name: month.name,
        value: cumulativeSavings,
      }
    })

    setCumulativeData(cumulativeChartData)

    // Calculate savings rate
    const savingsRateData = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, data]) => {
        const [year, monthNum] = month.split("-")
        const date = new Date(Number.parseInt(year), Number.parseInt(monthNum) - 1)
        const monthName = date.toLocaleString("default", { month: "short" })
        const yearShort = date.getFullYear().toString().slice(2)

        return {
          name: `${monthName} '${yearShort}`,
          rate: data.rate,
        }
      })

    setSavingsRate(savingsRateData)
  }

  const totalSavings = monthlyData.reduce((sum, month) => sum + month.savings, 0)
  const averageMonthlySavings = monthlyData.length > 0 ? totalSavings / monthlyData.length : 0
  const averageSavingsRate =
    savingsRate.length > 0 ? savingsRate.reduce((sum, month) => sum + month.rate, 0) / savingsRate.length : 0
  const cumulativeTotalSavings = cumulativeData.length > 0 ? cumulativeData[cumulativeData.length - 1].value : 0

  return (
    <DashboardShell>
      <DashboardHeader heading="Savings" text="Track and analyze your savings over time" />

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

      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">{formatCurrency(totalSavings)}</div>
            <p className="text-xs text-muted-foreground">For the selected period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Cumulative Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">{formatCurrency(cumulativeTotalSavings)}</div>
            <p className="text-xs text-muted-foreground">Total accumulated</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Monthly</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">{formatCurrency(averageMonthlySavings)}</div>
            <p className="text-xs text-muted-foreground">Per month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Savings Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">{averageSavingsRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Of total income</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="monthly" className="space-y-4">
        <TabsList>
          <TabsTrigger value="monthly">Monthly Savings</TabsTrigger>
          <TabsTrigger value="cumulative">Cumulative Savings</TabsTrigger>
          <TabsTrigger value="rate">Savings Rate</TabsTrigger>
        </TabsList>

        <TabsContent value="monthly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Savings</CardTitle>
              <CardDescription>Your savings each month</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {monthlyData.length > 0 ? (
                <Chart
                  type="bar"
                  data={monthlyData}
                  index="name"
                  categories={["savings"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["blue"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No savings data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Highest Month</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <>
                    <div className="text-2xl font-bold text-emerald-500">
                      {formatCurrency(Math.max(...monthlyData.map((item) => item.savings)))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {
                        monthlyData.reduce((max, month) => (month.savings > max.savings ? month : max), monthlyData[0])
                          .name
                      }
                    </p>
                  </>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Lowest Month</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <>
                    <div className="text-2xl font-bold text-rose-500">
                      {formatCurrency(Math.min(...monthlyData.map((item) => item.savings)))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {
                        monthlyData.reduce((min, month) => (month.savings < min.savings ? month : min), monthlyData[0])
                          .name
                      }
                    </p>
                  </>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Positive Months</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <div className="text-2xl font-bold">
                    {monthlyData.filter((month) => month.savings > 0).length} of {monthlyData.length}
                  </div>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cumulative" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cumulative Savings</CardTitle>
              <CardDescription>Your total accumulated savings over time</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {cumulativeData.length > 0 ? (
                <Chart
                  type="line"
                  data={cumulativeData}
                  index="name"
                  categories={["value"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["emerald"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No cumulative savings data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Savings Growth</CardTitle>
                <CardDescription>How your savings have grown over time</CardDescription>
              </CardHeader>
              <CardContent>
                {cumulativeData.length > 1 ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Starting Balance</p>
                      <p className="text-xl font-bold">{formatCurrency(cumulativeData[0].value)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current Balance</p>
                      <p className="text-xl font-bold text-emerald-500">
                        {formatCurrency(cumulativeData[cumulativeData.length - 1].value)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Growth</p>
                      <p className="text-xl font-bold text-emerald-500">
                        {formatCurrency(cumulativeData[cumulativeData.length - 1].value - cumulativeData[0].value)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-muted-foreground">Insufficient data to calculate growth</p>
                  </div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Projected Savings</CardTitle>
                <CardDescription>Estimated future savings based on current rate</CardDescription>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">In 6 Months</p>
                      <p className="text-xl font-bold">
                        {formatCurrency(cumulativeTotalSavings + averageMonthlySavings * 6)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">In 1 Year</p>
                      <p className="text-xl font-bold">
                        {formatCurrency(cumulativeTotalSavings + averageMonthlySavings * 12)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">In 5 Years</p>
                      <p className="text-xl font-bold text-emerald-500">
                        {formatCurrency(cumulativeTotalSavings + averageMonthlySavings * 60)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-muted-foreground">Insufficient data to make projections</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="rate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Savings Rate</CardTitle>
              <CardDescription>Your savings as a percentage of income</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {savingsRate.length > 0 ? (
                <Chart
                  type="line"
                  data={savingsRate}
                  index="name"
                  categories={["rate"]}
                  valueFormatter={(value) => `${value.toFixed(1)}%`}
                  colors={["violet"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No savings rate data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Average Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{averageSavingsRate.toFixed(1)}%</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Highest Rate</CardTitle>
              </CardHeader>
              <CardContent>
                {savingsRate.length > 0 ? (
                  <>
                    <div className="text-2xl font-bold text-emerald-500">
                      {Math.max(...savingsRate.map((item) => item.rate)).toFixed(1)}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {savingsRate.reduce((max, month) => (month.rate > max.rate ? month : max), savingsRate[0]).name}
                    </p>
                  </>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Lowest Rate</CardTitle>
              </CardHeader>
              <CardContent>
                {savingsRate.length > 0 ? (
                  <>
                    <div className="text-2xl font-bold text-rose-500">
                      {Math.min(...savingsRate.map((item) => item.rate)).toFixed(1)}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {savingsRate.reduce((min, month) => (min.rate > month.rate ? month : min), savingsRate[0]).name}
                    </p>
                  </>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
