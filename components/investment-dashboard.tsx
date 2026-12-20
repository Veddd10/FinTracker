"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"
import { TrendingUp, TrendingDown, DollarSign, Briefcase, Target, ExternalLink } from "lucide-react"
import { useAuth } from "@/lib/auth"
import { useCurrency } from "@/lib/currency-context"

interface Investment {
  id: string
  symbol: string
  name: string
  type: "stock" | "mutual_fund" | "bond" | "etf"
  quantity: number
  purchasePrice: number
  currentPrice: number
  purchaseDate: string
  userId: string
}

interface PortfolioSummary {
  totalValue: number
  totalInvested: number
  totalGainLoss: number
  totalGainLossPercentage: number
  dayChange: number
  dayChangePercentage: number
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

export function InvestmentDashboard() {
  const [investments, setInvestments] = useState<Investment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()
  const { formatCurrency } = useCurrency()

  // Load investments from localStorage
  useEffect(() => {
    if (user) {
      const storageKey = `fintrack_investments_${user.id}`
      const storedInvestments = localStorage.getItem(storageKey)
      if (storedInvestments) {
        try {
          setInvestments(JSON.parse(storedInvestments))
        } catch (error) {
          console.error("Failed to parse stored investments:", error)
        }
      }
    }
    setIsLoading(false)
  }, [user])

  // Calculate portfolio summary
  const portfolioSummary: PortfolioSummary = {
    totalValue: investments.reduce((sum, inv) => sum + inv.quantity * inv.currentPrice, 0),
    totalInvested: investments.reduce((sum, inv) => sum + inv.quantity * inv.purchasePrice, 0),
    totalGainLoss: 0,
    totalGainLossPercentage: 0,
    dayChange: investments.reduce((sum, inv) => sum + inv.quantity * (inv.currentPrice * 0.02), 0), // Mock 2% daily change
    dayChangePercentage: 2.1,
  }

  portfolioSummary.totalGainLoss = portfolioSummary.totalValue - portfolioSummary.totalInvested
  portfolioSummary.totalGainLossPercentage =
    portfolioSummary.totalInvested > 0 ? (portfolioSummary.totalGainLoss / portfolioSummary.totalInvested) * 100 : 0

  // Prepare chart data
  const assetAllocation = investments.reduce(
    (acc, inv) => {
      const value = inv.quantity * inv.currentPrice
      acc[inv.type] = (acc[inv.type] || 0) + value
      return acc
    },
    {} as Record<string, number>,
  )

  const pieChartData = Object.entries(assetAllocation).map(([type, value]) => ({
    name: type.replace("_", " ").toUpperCase(),
    value,
    percentage: portfolioSummary.totalValue > 0 ? ((value / portfolioSummary.totalValue) * 100).toFixed(1) : "0",
  }))

  // Mock performance data
  const performanceData = [
    { month: "Jan", value: 45000 },
    { month: "Feb", value: 47000 },
    { month: "Mar", value: 44000 },
    { month: "Apr", value: 48000 },
    { month: "May", value: 52000 },
    { month: "Jun", value: portfolioSummary.totalValue },
  ]

  // Top performers
  const topPerformers = investments
    .map((inv) => ({
      ...inv,
      gainLoss: (inv.currentPrice - inv.purchasePrice) * inv.quantity,
      gainLossPercentage: ((inv.currentPrice - inv.purchasePrice) / inv.purchasePrice) * 100,
    }))
    .sort((a, b) => b.gainLossPercentage - a.gainLossPercentage)
    .slice(0, 5)

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
            <Briefcase className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(portfolioSummary.totalValue)}</div>
            <p className={`text-xs ${portfolioSummary.dayChange >= 0 ? "text-green-500" : "text-red-500"}`}>
              {portfolioSummary.dayChange >= 0 ? "+" : ""}
              {formatCurrency(portfolioSummary.dayChange)}({portfolioSummary.dayChangePercentage >= 0 ? "+" : ""}
              {portfolioSummary.dayChangePercentage.toFixed(2)}%) today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(portfolioSummary.totalInvested)}</div>
            <p className="text-xs text-muted-foreground">Principal amount</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gain/Loss</CardTitle>
            {portfolioSummary.totalGainLoss >= 0 ? (
              <TrendingUp className="h-4 w-4 text-green-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500" />
            )}
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${portfolioSummary.totalGainLoss >= 0 ? "text-green-500" : "text-red-500"}`}
            >
              {portfolioSummary.totalGainLoss >= 0 ? "+" : ""}
              {formatCurrency(portfolioSummary.totalGainLoss)}
            </div>
            <p className={`text-xs ${portfolioSummary.totalGainLoss >= 0 ? "text-green-500" : "text-red-500"}`}>
              {portfolioSummary.totalGainLossPercentage >= 0 ? "+" : ""}
              {portfolioSummary.totalGainLossPercentage.toFixed(2)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Holdings</CardTitle>
            <Target className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{investments.length}</div>
            <p className="text-sm text-muted-foreground">Active investments</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/dashboard/investments/holdings">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">Holdings</h3>
                  <p className="text-sm text-muted-foreground">Manage portfolio</p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground ml-auto" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/investments/performance">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium">Performance</h3>
                  <p className="text-sm text-muted-foreground">Track returns</p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground ml-auto" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/investments/analysis">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium">Analysis</h3>
                  <p className="text-sm text-muted-foreground">Deep insights</p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground ml-auto" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/investments/dividends">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-medium">Dividends</h3>
                  <p className="text-sm text-muted-foreground">Track income</p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground ml-auto" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link href="/dashboard/investments/stocks">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Stocks
                  </CardTitle>
                  <CardDescription>Individual stock investments</CardDescription>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{investments.filter((inv) => inv.type === "stock").length}</div>
              <p className="text-sm text-muted-foreground">Stock positions</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/investments/mutual-funds">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Mutual Funds
                  </CardTitle>
                  <CardDescription>Diversified fund investments</CardDescription>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{investments.filter((inv) => inv.type === "mutual_fund").length}</div>
              <p className="text-sm text-muted-foreground">Fund positions</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Portfolio Overview Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Asset Allocation</CardTitle>
            <CardDescription>Distribution of your investments by type</CardDescription>
          </CardHeader>
          <CardContent>
            {pieChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-muted-foreground">No investments yet</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performers</CardTitle>
            <CardDescription>Your best performing investments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPerformers.length > 0 ? (
                topPerformers.map((investment, index) => (
                  <div key={investment.id} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{investment.symbol}</div>
                      <div className="text-sm text-muted-foreground">{investment.name}</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${investment.gainLoss >= 0 ? "text-green-500" : "text-red-500"}`}>
                        {investment.gainLoss >= 0 ? "+" : ""}
                        {formatCurrency(investment.gainLoss)}
                      </div>
                      <div className={`text-sm ${investment.gainLoss >= 0 ? "text-green-500" : "text-red-500"}`}>
                        {investment.gainLossPercentage >= 0 ? "+" : ""}
                        {investment.gainLossPercentage.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted-foreground">No investments to display</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Portfolio Performance Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Performance</CardTitle>
          <CardDescription>Track your portfolio value over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
