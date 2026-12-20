"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SeasonalAnalysisPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [weekdayData, setWeekdayData] = useState<any[]>([])
  const [yearlyData, setYearlyData] = useState<any[]>([])
  const [selectedYear, setSelectedYear] = useState<string>("all")
  const [availableYears, setAvailableYears] = useState<string[]>([])

  useEffect(() => {
    if (transactions.length > 0) {
      // Extract available years from transactions
      const years = new Set<string>()
      transactions.forEach((transaction) => {
        const year = new Date(transaction.date).getFullYear().toString()
        years.add(year)
      })
      setAvailableYears(Array.from(years).sort())

      // Set default selected year to the most recent year
      if (availableYears.length > 0 && selectedYear === "all") {
        setSelectedYear(availableYears[availableYears.length - 1])
      }

      processData()
    }
  }, [transactions, selectedYear])

  const processData = () => {
    // Initialize monthly data
    const monthlyMap = new Map<number, { income: number; expense: number; net: number }>()
    for (let i = 0; i < 12; i++) {
      monthlyMap.set(i, { income: 0, expense: 0, net: 0 })
    }

    // Initialize weekday data
    const weekdayMap = new Map<number, { income: number; expense: number; net: number }>()
    for (let i = 0; i < 7; i++) {
      weekdayMap.set(i, { income: 0, expense: 0, net: 0 })
    }

    // Initialize yearly data
    const yearlyMap = new Map<string, { income: number; expense: number; net: number }>()
    availableYears.forEach((year) => {
      yearlyMap.set(year, { income: 0, expense: 0, net: 0 })
    })

    // Process transactions
    transactions.forEach((transaction) => {
      const date = new Date(transaction.date)
      const month = date.getMonth()
      const weekday = date.getDay()
      const year = date.getFullYear().toString()

      // Filter by selected year if not "all"
      if (selectedYear !== "all" && year !== selectedYear) {
        return
      }

      // Update monthly data
      const monthData = monthlyMap.get(month)!
      if (transaction.amount > 0) {
        monthData.income += transaction.amount
      } else {
        monthData.expense += Math.abs(transaction.amount)
      }
      monthData.net = monthData.income - monthData.expense
      monthlyMap.set(month, monthData)

      // Update weekday data
      const weekdayData = weekdayMap.get(weekday)!
      if (transaction.amount > 0) {
        weekdayData.income += transaction.amount
      } else {
        weekdayData.expense += Math.abs(transaction.amount)
      }
      weekdayData.net = weekdayData.income - weekdayData.expense
      weekdayMap.set(weekday, weekdayData)

      // Update yearly data
      const yearData = yearlyMap.get(year)!
      if (transaction.amount > 0) {
        yearData.income += transaction.amount
      } else {
        yearData.expense += Math.abs(transaction.amount)
      }
      yearData.net = yearData.income - yearData.expense
      yearlyMap.set(year, yearData)
    })

    // Convert to chart data
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ]

    const monthlyChartData = Array.from(monthlyMap.entries()).map(([month, data]) => ({
      name: monthNames[month],
      income: data.income,
      expense: data.expense,
      net: data.net,
    }))

    const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    const weekdayChartData = Array.from(weekdayMap.entries()).map(([day, data]) => ({
      name: weekdayNames[day],
      income: data.income,
      expense: data.expense,
      net: data.net,
    }))

    const yearlyChartData = Array.from(yearlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([year, data]) => ({
        name: year,
        income: data.income,
        expense: data.expense,
        net: data.net,
      }))

    setMonthlyData(monthlyChartData)
    setWeekdayData(weekdayChartData)
    setYearlyData(yearlyChartData)
  }

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Seasonal Analysis"
        text="Analyze your financial patterns across different time periods"
      />

      <div className="flex justify-end mb-4">
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {availableYears.map((year) => (
              <SelectItem key={year} value={year}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="monthly" className="space-y-4">
        <TabsList>
          <TabsTrigger value="monthly" className="cursor-pointer">
            Monthly Patterns
          </TabsTrigger>
          <TabsTrigger value="weekday" className="cursor-pointer">
            Day of Week
          </TabsTrigger>
          <TabsTrigger value="yearly" className="cursor-pointer">
            Yearly Comparison
          </TabsTrigger>
        </TabsList>

        <TabsContent value="monthly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Financial Patterns</CardTitle>
              <CardDescription>How your finances vary throughout the year</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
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
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Highest Income Month</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <div className="text-2xl font-bold text-emerald-500">
                    {monthlyData.reduce((max, month) => (month.income > max.income ? month : max), monthlyData[0]).name}
                  </div>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Highest Expense Month</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <div className="text-2xl font-bold text-rose-500">
                    {
                      monthlyData.reduce((max, month) => (month.expense > max.expense ? month : max), monthlyData[0])
                        .name
                    }
                  </div>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Best Savings Month</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyData.length > 0 ? (
                  <div className="text-2xl font-bold text-blue-500">
                    {monthlyData.reduce((max, month) => (month.net > max.net ? month : max), monthlyData[0]).name}
                  </div>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="weekday" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Day of Week Patterns</CardTitle>
              <CardDescription>How your finances vary by day of the week</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {weekdayData.length > 0 ? (
                <Chart
                  type="bar"
                  data={weekdayData}
                  index="name"
                  categories={["income", "expense", "net"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["emerald", "rose", "blue"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No weekday data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Spending Patterns</CardTitle>
                <CardDescription>Days with highest and lowest spending</CardDescription>
              </CardHeader>
              <CardContent>
                {weekdayData.length > 0 ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Highest Spending Day</p>
                      <p className="text-xl font-bold text-rose-500">
                        {weekdayData.reduce((max, day) => (day.expense > max.expense ? day : max), weekdayData[0]).name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(
                          weekdayData.reduce((max, day) => (day.expense > max.expense ? day : max), weekdayData[0])
                            .expense,
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Lowest Spending Day</p>
                      <p className="text-xl font-bold text-emerald-500">
                        {weekdayData.reduce((min, day) => (day.expense < min.expense ? day : min), weekdayData[0]).name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(
                          weekdayData.reduce((min, day) => (day.expense < min.expense ? day : min), weekdayData[0])
                            .expense,
                        )}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-muted-foreground">No data available</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Income Patterns</CardTitle>
                <CardDescription>Days with highest and lowest income</CardDescription>
              </CardHeader>
              <CardContent>
                {weekdayData.length > 0 ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Highest Income Day</p>
                      <p className="text-xl font-bold text-emerald-500">
                        {weekdayData.reduce((max, day) => (day.income > max.income ? day : max), weekdayData[0]).name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(
                          weekdayData.reduce((max, day) => (day.income > max.income ? day : max), weekdayData[0])
                            .income,
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Lowest Income Day</p>
                      <p className="text-xl font-bold text-rose-500">
                        {weekdayData.reduce((min, day) => (day.income < min.income ? day : min), weekdayData[0]).name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(
                          weekdayData.reduce((min, day) => (day.income < min.income ? day : min), weekdayData[0])
                            .income,
                        )}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-muted-foreground">No data available</div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="yearly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Yearly Comparison</CardTitle>
              <CardDescription>How your finances have changed year over year</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {yearlyData.length > 0 ? (
                <Chart
                  type="bar"
                  data={yearlyData}
                  index="name"
                  categories={["income", "expense", "net"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["emerald", "rose", "blue"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No yearly data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Income Growth</CardTitle>
              </CardHeader>
              <CardContent>
                {yearlyData.length > 1 ? (
                  <div>
                    <div className="text-2xl font-bold">
                      {(
                        ((yearlyData[yearlyData.length - 1].income - yearlyData[yearlyData.length - 2].income) /
                          yearlyData[yearlyData.length - 2].income) *
                        100
                      ).toFixed(1)}
                      %
                    </div>
                    <p className="text-sm text-muted-foreground">Year over year</p>
                  </div>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Expense Growth</CardTitle>
              </CardHeader>
              <CardContent>
                {yearlyData.length > 1 ? (
                  <div>
                    <div className="text-2xl font-bold">
                      {(
                        ((yearlyData[yearlyData.length - 1].expense - yearlyData[yearlyData.length - 2].expense) /
                          yearlyData[yearlyData.length - 2].expense) *
                        100
                      ).toFixed(1)}
                      %
                    </div>
                    <p className="text-sm text-muted-foreground">Year over year</p>
                  </div>
                ) : (
                  <div className="text-2xl font-bold">N/A</div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Savings Growth</CardTitle>
              </CardHeader>
              <CardContent>
                {yearlyData.length > 1 ? (
                  <div>
                    <div className="text-2xl font-bold">
                      {(
                        ((yearlyData[yearlyData.length - 1].net - yearlyData[yearlyData.length - 2].net) /
                          Math.abs(yearlyData[yearlyData.length - 2].net)) *
                        100
                      ).toFixed(1)}
                      %
                    </div>
                    <p className="text-sm text-muted-foreground">Year over year</p>
                  </div>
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
