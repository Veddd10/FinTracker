"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer } from "@/components/ui/chart"
import { formatIndianCurrency } from "@/lib/gst-utils"
import {
  calculateGSTSummary,
  calculateCategoryBreakdown,
  calculateHSNBreakdown,
  calculateMonthlyTrends,
  generateOptimizationSuggestions,
  formatPercentage,
  generateMockGSTData,
  type OptimizationSuggestion,
} from "@/lib/gst-analytics-utils"
import {
  BarChart,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Line,
  ResponsiveContainer,
} from "recharts"
import { ArrowUpRight, Download, TrendingDown, TrendingUp } from "lucide-react"

// Generate mock data for demonstration
const mockTransactions = generateMockGSTData(12)

export function GSTAnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState<string>("6m")
  const [activeTab, setActiveTab] = useState<string>("overview")

  // Filter transactions based on selected time range
  const filteredTransactions = useMemo(() => {
    const today = new Date()
    let startDate: Date

    switch (timeRange) {
      case "3m":
        startDate = new Date(today)
        startDate.setMonth(today.getMonth() - 3)
        break
      case "6m":
        startDate = new Date(today)
        startDate.setMonth(today.getMonth() - 6)
        break
      case "1y":
        startDate = new Date(today)
        startDate.setFullYear(today.getFullYear() - 1)
        break
      case "all":
        return mockTransactions
      default:
        startDate = new Date(today)
        startDate.setMonth(today.getMonth() - 6)
    }

    return mockTransactions.filter((t) => new Date(t.date) >= startDate)
  }, [timeRange])

  // Calculate summary data
  const summary = useMemo(() => calculateGSTSummary(filteredTransactions), [filteredTransactions])

  // Calculate category breakdown
  const categoryBreakdown = useMemo(() => calculateCategoryBreakdown(filteredTransactions), [filteredTransactions])

  // Calculate HSN breakdown
  const hsnBreakdown = useMemo(() => calculateHSNBreakdown(filteredTransactions), [filteredTransactions])

  // Calculate monthly trends
  const monthlyTrends = useMemo(() => calculateMonthlyTrends(filteredTransactions), [filteredTransactions])

  // Generate optimization suggestions
  const optimizationSuggestions = useMemo(
    () => generateOptimizationSuggestions(filteredTransactions, summary),
    [filteredTransactions, summary],
  )

  // Prepare data for category chart
  const categoryChartData = useMemo(() => {
    return categoryBreakdown.map((cat) => ({
      name: cat.category,
      sales: cat.salesAmount,
      purchases: cat.purchaseAmount,
      salesGST: cat.salesGST,
      purchaseGST: cat.purchaseGST,
    }))
  }, [categoryBreakdown])

  // Prepare data for HSN chart
  const hsnChartData = useMemo(() => {
    return hsnBreakdown
      .sort((a, b) => b.salesGST - a.salesGST)
      .slice(0, 5)
      .map((hsn) => ({
        name: `${hsn.hsnCode} (${hsn.description.substring(0, 10)}${hsn.description.length > 10 ? "..." : ""})`,
        salesGST: hsn.salesGST,
        purchaseGST: hsn.purchaseGST,
      }))
  }, [hsnBreakdown])

  // Colors for charts
  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe"]

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">GST Analytics</h2>
          <p className="text-muted-foreground">Track GST trends and optimize tax payments</p>
        </div>

        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3m">Last 3 months</SelectItem>
              <SelectItem value="6m">Last 6 months</SelectItem>
              <SelectItem value="1y">Last 1 year</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends & Patterns</TabsTrigger>
          <TabsTrigger value="breakdown">GST Breakdown</TabsTrigger>
          <TabsTrigger value="optimization">Tax Optimization</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Net GST Payable</CardTitle>
                <CardDescription>After input tax credit</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatIndianCurrency(summary.netGSTPayable)}</div>
                <div className="flex items-center mt-2 text-sm">
                  <Badge variant={summary.netGSTPayable < 50000 ? "outline" : "default"} className="mr-2">
                    {summary.netGSTPayable < 50000 ? "Low" : "High"}
                  </Badge>
                  <span className="text-muted-foreground">
                    {formatPercentage((summary.netGSTPayable / summary.totalOutputGST) * 100)} of output GST
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">ITC Utilization</CardTitle>
                <CardDescription>Input tax credit usage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatPercentage(summary.itcUtilizationRate)}</div>
                <Progress value={summary.itcUtilizationRate} className="mt-2" />
                <div className="flex items-center mt-2 text-sm">
                  <Badge variant={summary.itcUtilizationRate > 80 ? "outline" : "default"} className="mr-2">
                    {summary.itcUtilizationRate > 80 ? "Optimal" : "Suboptimal"}
                  </Badge>
                  <span className="text-muted-foreground">
                    {formatIndianCurrency(summary.totalInputGST)} of {formatIndianCurrency(summary.totalOutputGST)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">GST Efficiency</CardTitle>
                <CardDescription>Net GST as % of revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatPercentage((summary.netGSTPayable / summary.totalSales) * 100)}
                </div>
                <div className="flex items-center mt-2 text-sm">
                  {summary.netGSTPayable / summary.totalSales < 0.05 ? (
                    <div className="flex items-center text-green-600">
                      <TrendingDown className="h-4 w-4 mr-1" />
                      <span>Lower than average</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-amber-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span>Higher than average</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Monthly GST Trends</CardTitle>
              <CardDescription>Output vs Input GST over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ChartContainer
                  config={{
                    outputGST: {
                      label: "Output GST",
                      color: "hsl(var(--chart-1))",
                    },
                    inputGST: {
                      label: "Input GST",
                      color: "hsl(var(--chart-2))",
                    },
                    netGST: {
                      label: "Net GST",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                  className="h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyTrends} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" angle={-45} textAnchor="end" height={60} />
                      <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                      <Tooltip formatter={(value) => formatIndianCurrency(value as number)} />
                      <Legend />
                      <Line type="monotone" dataKey="outputGST" stroke="var(--color-outputGST)" name="Output GST" />
                      <Line type="monotone" dataKey="inputGST" stroke="var(--color-inputGST)" name="Input GST" />
                      <Line
                        type="monotone"
                        dataKey="netGST"
                        stroke="var(--color-netGST)"
                        name="Net GST"
                        strokeDasharray="5 5"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Top Categories by GST</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={categoryChartData.slice(0, 5)}
                      layout="vertical"
                      margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                      <YAxis type="category" dataKey="name" width={80} />
                      <Tooltip formatter={(value) => formatIndianCurrency(value as number)} />
                      <Legend />
                      <Bar dataKey="salesGST" name="Output GST" fill="#8884d8" />
                      <Bar dataKey="purchaseGST" name="Input GST" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top HSN Codes by GST</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hsnChartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                      <Tooltip formatter={(value) => formatIndianCurrency(value as number)} />
                      <Legend />
                      <Bar dataKey="salesGST" name="Output GST" fill="#8884d8" />
                      <Bar dataKey="purchaseGST" name="Input GST" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly GST Trends</CardTitle>
              <CardDescription>Detailed view of GST patterns over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ChartContainer
                  config={{
                    outputGST: {
                      label: "Output GST",
                      color: "hsl(var(--chart-1))",
                    },
                    inputGST: {
                      label: "Input GST",
                      color: "hsl(var(--chart-2))",
                    },
                    netGST: {
                      label: "Net GST",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                  className="h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyTrends} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" angle={-45} textAnchor="end" height={60} />
                      <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                      <Tooltip formatter={(value) => formatIndianCurrency(value as number)} />
                      <Legend />
                      <Line type="monotone" dataKey="outputGST" stroke="var(--color-outputGST)" name="Output GST" />
                      <Line type="monotone" dataKey="inputGST" stroke="var(--color-inputGST)" name="Input GST" />
                      <Line
                        type="monotone"
                        dataKey="netGST"
                        stroke="var(--color-netGST)"
                        name="Net GST"
                        strokeDasharray="5 5"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Seasonal Patterns</CardTitle>
                <CardDescription>Identify seasonal GST patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyTrends} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" angle={-45} textAnchor="end" height={60} />
                      <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                      <Tooltip formatter={(value) => formatIndianCurrency(value as number)} />
                      <Legend />
                      <Bar dataKey="outputGST" name="Output GST" fill="#8884d8" />
                      <Bar dataKey="inputGST" name="Input GST" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>GST Efficiency Trend</CardTitle>
                <CardDescription>Net GST as % of revenue over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={monthlyTrends.map((m) => ({
                        ...m,
                        efficiency: (m.netGST / (m.outputGST + m.inputGST)) * 100,
                      }))}
                      margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" angle={-45} textAnchor="end" height={60} />
                      <YAxis tickFormatter={(value) => `${value.toFixed(1)}%`} />
                      <Tooltip formatter={(value) => `${(value as number).toFixed(2)}%`} />
                      <Legend />
                      <Line type="monotone" dataKey="efficiency" stroke="#ff7300" name="GST Efficiency %" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="breakdown" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Category Breakdown</CardTitle>
                <CardDescription>GST by business category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryChartData} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} />
                      <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                      <Tooltip formatter={(value) => formatIndianCurrency(value as number)} />
                      <Legend />
                      <Bar dataKey="salesGST" name="Output GST" fill="#8884d8" />
                      <Bar dataKey="purchaseGST" name="Input GST" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>HSN Code Analysis</CardTitle>
                <CardDescription>GST by HSN/SAC codes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hsnChartData} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} />
                      <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                      <Tooltip formatter={(value) => formatIndianCurrency(value as number)} />
                      <Legend />
                      <Bar dataKey="salesGST" name="Output GST" fill="#8884d8" />
                      <Bar dataKey="purchaseGST" name="Input GST" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Detailed GST Breakdown</CardTitle>
              <CardDescription>Complete breakdown by category and HSN code</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="category">
                <TabsList className="mb-4">
                  <TabsTrigger value="category">By Category</TabsTrigger>
                  <TabsTrigger value="hsn">By HSN Code</TabsTrigger>
                </TabsList>

                <TabsContent value="category">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Category</TableHead>
                        <TableHead>Sales Amount</TableHead>
                        <TableHead>Output GST</TableHead>
                        <TableHead>Purchase Amount</TableHead>
                        <TableHead>Input GST</TableHead>
                        <TableHead>Net GST</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categoryBreakdown.map((cat, index) => (
                        <TableRow key={index}>
                          <TableCell>{cat.category}</TableCell>
                          <TableCell>{formatIndianCurrency(cat.salesAmount)}</TableCell>
                          <TableCell>{formatIndianCurrency(cat.salesGST)}</TableCell>
                          <TableCell>{formatIndianCurrency(cat.purchaseAmount)}</TableCell>
                          <TableCell>{formatIndianCurrency(cat.purchaseGST)}</TableCell>
                          <TableCell>{formatIndianCurrency(cat.salesGST - cat.purchaseGST)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>

                <TabsContent value="hsn">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>HSN Code</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Sales Amount</TableHead>
                        <TableHead>Output GST</TableHead>
                        <TableHead>Purchase Amount</TableHead>
                        <TableHead>Input GST</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {hsnBreakdown.map((hsn, index) => (
                        <TableRow key={index}>
                          <TableCell>{hsn.hsnCode}</TableCell>
                          <TableCell>{hsn.description}</TableCell>
                          <TableCell>{formatIndianCurrency(hsn.salesAmount)}</TableCell>
                          <TableCell>{formatIndianCurrency(hsn.salesGST)}</TableCell>
                          <TableCell>{formatIndianCurrency(hsn.purchaseAmount)}</TableCell>
                          <TableCell>{formatIndianCurrency(hsn.purchaseGST)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Tax Optimization Opportunities</CardTitle>
              <CardDescription>Potential ways to optimize your GST payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {optimizationSuggestions.length > 0 ? (
                  optimizationSuggestions.map((suggestion: OptimizationSuggestion) => (
                    <div key={suggestion.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-lg flex items-center">
                            {suggestion.title}
                            <Badge variant={suggestion.priority === "high" ? "default" : "outline"} className="ml-2">
                              {suggestion.priority} priority
                            </Badge>
                          </h3>
                          <p className="text-muted-foreground mt-1">{suggestion.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">Potential saving</div>
                          <div className="font-bold text-lg">{formatIndianCurrency(suggestion.potentialSaving)}</div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-sm font-medium mb-2">Implementation Steps:</h4>
                        <ul className="list-disc pl-5 space-y-1">
                          {suggestion.implementationSteps.map((step, index) => (
                            <li key={index} className="text-sm">
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">
                      No optimization suggestions available for the selected period.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>ITC Utilization Analysis</CardTitle>
              <CardDescription>Optimize your input tax credit usage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-2">ITC Utilization Rate</h3>
                  <div className="flex items-end gap-2">
                    <div className="text-3xl font-bold">{formatPercentage(summary.itcUtilizationRate)}</div>
                    <div className="text-sm text-muted-foreground mb-1">of available ITC</div>
                  </div>
                  <Progress value={summary.itcUtilizationRate} className="mt-2" />

                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Total Output GST:</span>
                      <span className="font-medium">{formatIndianCurrency(summary.totalOutputGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Input GST:</span>
                      <span className="font-medium">{formatIndianCurrency(summary.totalInputGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Net GST Payable:</span>
                      <span className="font-medium">{formatIndianCurrency(summary.netGSTPayable)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">ITC Optimization Tips</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <ArrowUpRight className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span>Ensure all eligible purchases have proper GST invoices</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowUpRight className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span>Verify vendor GSTIN numbers in the GST portal</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowUpRight className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span>Reconcile purchase data with GSTR-2A/2B regularly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowUpRight className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span>Follow proper ITC utilization order: IGST → CGST → SGST</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
