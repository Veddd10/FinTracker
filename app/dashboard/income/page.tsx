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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function IncomePage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [incomeData, setIncomeData] = useState<any[]>([])
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [recentIncome, setRecentIncome] = useState<any[]>([])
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

    const filteredTransactions = transactions.filter(
      (transaction) => new Date(transaction.date) >= startDate && transaction.amount > 0,
    )

    // Process income by source
    const sourceMap = new Map<string, number>()
    filteredTransactions.forEach((transaction) => {
      const source = transaction.category || "Uncategorized"
      const currentAmount = sourceMap.get(source) || 0
      sourceMap.set(source, currentAmount + transaction.amount)
    })

    const incomeChartData = Array.from(sourceMap.entries())
      .map(([source, amount]) => ({
        name: source,
        value: amount,
      }))
      .sort((a, b) => b.value - a.value)

    setIncomeData(incomeChartData)

    // Process monthly data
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
        monthlyMap.set(monthKey, currentAmount + transaction.amount)
      }
    })

    const monthlyChartData = Array.from(monthlyMap.entries())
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

    setMonthlyData(monthlyChartData)

    // Get recent income transactions
    const recentIncomeData = filteredTransactions
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10)

    setRecentIncome(recentIncomeData)
  }

  const totalIncome = incomeData.reduce((sum, source) => sum + source.value, 0)
  const averageMonthlyIncome = monthlyData.length > 0 ? totalIncome / monthlyData.length : 0

  return (
    <DashboardShell>
      <DashboardHeader heading="Income" text="Analyze your income sources and trends" />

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

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">{formatCurrency(totalIncome)}</div>
            <p className="text-xs text-muted-foreground">For the selected period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Monthly</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">{formatCurrency(averageMonthlyIncome)}</div>
            <p className="text-xs text-muted-foreground">Per month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Top Source</CardTitle>
          </CardHeader>
          <CardContent>
            {incomeData.length > 0 ? (
              <>
                <div className="text-2xl font-bold">{incomeData[0].name}</div>
                <p className="text-xs text-muted-foreground">
                  {formatCurrency(incomeData[0].value)} (
                  {totalIncome > 0 ? ((incomeData[0].value / totalIncome) * 100).toFixed(1) : 0}%)
                </p>
              </>
            ) : (
              <div className="text-2xl font-bold">N/A</div>
            )}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sources">Income Sources</TabsTrigger>
          <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
          <TabsTrigger value="transactions">Recent Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Income by Source</CardTitle>
                <CardDescription>Breakdown of your income by source</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                {incomeData.length > 0 ? (
                  <Chart
                    type="pie"
                    data={incomeData}
                    index="name"
                    categories={["value"]}
                    valueFormatter={(value) => formatCurrency(value)}
                    colors={["emerald", "cyan", "amber", "blue", "violet", "indigo", "pink", "green"]}
                    className="h-full"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-muted-foreground">No income data available to display</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Income</CardTitle>
                <CardDescription>How your income has changed over time</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                {monthlyData.length > 0 ? (
                  <Chart
                    type="bar"
                    data={monthlyData}
                    index="name"
                    categories={["value"]}
                    valueFormatter={(value) => formatCurrency(value)}
                    colors={["emerald"]}
                    className="h-full"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-muted-foreground">No monthly data available to display</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sources" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Income Sources</CardTitle>
              <CardDescription>Detailed breakdown of your income by source</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {incomeData.length > 0 ? (
                <Chart
                  type="pie"
                  data={incomeData}
                  index="name"
                  categories={["value"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["emerald", "cyan", "amber", "blue", "violet", "indigo", "pink", "green"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No income data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Income Source Breakdown</CardTitle>
              <CardDescription>Detailed view of your income by source</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {incomeData.map((source, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{source.name}</span>
                      <div className="text-right">
                        <div>{formatCurrency(source.value)}</div>
                        <div className="text-xs text-muted-foreground">
                          {totalIncome > 0 ? ((source.value / totalIncome) * 100).toFixed(1) : 0}% of total
                        </div>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                      <div
                        className="h-full bg-emerald-500"
                        style={{
                          width: `${(source.value / incomeData[0].value) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Income Trends</CardTitle>
              <CardDescription>How your income has changed over time</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {monthlyData.length > 0 ? (
                <Chart
                  type="bar"
                  data={monthlyData}
                  index="name"
                  categories={["value"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["emerald"]}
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
                <CardTitle className="text-sm font-medium">Average Monthly</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-500">{formatCurrency(averageMonthlyIncome)}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Highest Month</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <>
                    <div className="text-2xl font-bold text-emerald-500">
                      {formatCurrency(Math.max(...monthlyData.map((item) => item.value)))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {monthlyData.reduce((max, month) => (month.value > max.value ? month : max), monthlyData[0]).name}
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
                    <div className="text-2xl font-bold text-emerald-500">
                      {formatCurrency(Math.min(...monthlyData.map((item) => item.value)))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {monthlyData.reduce((min, month) => (month.value < min.value ? month : min), monthlyData[0]).name}
                    </p>
                  </>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Income Transactions</CardTitle>
              <CardDescription>Your most recent income transactions</CardDescription>
            </CardHeader>
            <CardContent>
              {recentIncome.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentIncome.map((transaction, index) => (
                      <TableRow key={index}>
                        <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                        <TableCell>{transaction.description}</TableCell>
                        <TableCell>{transaction.category || "Uncategorized"}</TableCell>
                        <TableCell className="text-right text-emerald-500">
                          {formatCurrency(transaction.amount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted-foreground">No income transactions available to display</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
