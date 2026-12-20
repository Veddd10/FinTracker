"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function IncomeByCategoryPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [categoryData, setCategoryData] = useState<any[]>([])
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

    // Process category data
    const categoryMap = new Map<string, number>()
    filteredTransactions.forEach((transaction) => {
      const category = transaction.category || "Uncategorized"
      const currentAmount = categoryMap.get(category) || 0
      categoryMap.set(category, currentAmount + transaction.amount)
    })

    const categoryChartData = Array.from(categoryMap.entries())
      .map(([category, amount]) => ({
        name: category,
        value: amount,
      }))
      .sort((a, b) => b.value - a.value)

    setCategoryData(categoryChartData)
  }

  const totalIncome = categoryData.reduce((sum, category) => sum + category.value, 0)

  return (
    <DashboardShell>
      <DashboardHeader heading="Income by Category" text="Analyze your income across different sources" />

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

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Income by Category</CardTitle>
            <CardDescription>Breakdown of your income by source</CardDescription>
          </CardHeader>
          <CardContent className="h-96">
            {categoryData.length > 0 ? (
              <Chart
                type="pie"
                data={categoryData}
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
            <CardTitle>Category Breakdown</CardTitle>
            <CardDescription>Detailed breakdown of income by source</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Percentage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categoryData.map((category, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell className="text-right">{formatCurrency(category.value)}</TableCell>
                    <TableCell className="text-right">
                      {totalIncome > 0 ? ((category.value / totalIncome) * 100).toFixed(1) : 0}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Top Income Sources</CardTitle>
          <CardDescription>Categories that contribute most to your income</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categoryData.slice(0, 5).map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{category.name}</span>
                  <span>{formatCurrency(category.value)}</span>
                </div>
                <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                  <div
                    className="h-full bg-emerald-500"
                    style={{
                      width: `${(category.value / categoryData[0].value) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
