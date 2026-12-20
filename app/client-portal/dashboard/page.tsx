"use client"

import { ClientAuthGuard } from "@/components/client-portal/client-auth-guard"
import { ClientPortalShell } from "@/components/client-portal/client-portal-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Percent,
  Calendar,
  AlertTriangle,
  FileText,
  Target,
  RefreshCw,
} from "lucide-react"
import { useClientAuth } from "@/lib/client-auth"
import { useRouter } from "next/navigation"

export default function ClientPortalDashboardPage() {
  return (
    <ClientAuthGuard>
      <ClientPortalShell>
        <ClientDashboard />
      </ClientPortalShell>
    </ClientAuthGuard>
  )
}

function ClientDashboard() {
  const { user } = useClientAuth()
  const router = useRouter()

  // Mock data
  const portfolioValue = 1287650.42
  const portfolioChange = 12450.78
  const portfolioChangePercent = 0.98
  const isPositiveChange = portfolioChange > 0

  const performanceData = [
    { month: "Jan", value: 1000000 },
    { month: "Feb", value: 1020000 },
    { month: "Mar", value: 1015000 },
    { month: "Apr", value: 1040000 },
    { month: "May", value: 1065000 },
    { month: "Jun", value: 1080000 },
    { month: "Jul", value: 1095000 },
    { month: "Aug", value: 1110000 },
    { month: "Sep", value: 1150000 },
    { month: "Oct", value: 1200000 },
    { month: "Nov", value: 1250000 },
    { month: "Dec", value: 1287650 },
  ]

  const assetAllocation = [
    { name: "US Stocks", value: 45, color: "#0088FE" },
    { name: "International Stocks", value: 25, color: "#00C49F" },
    { name: "Bonds", value: 20, color: "#FFBB28" },
    { name: "Real Estate", value: 5, color: "#FF8042" },
    { name: "Alternatives", value: 3, color: "#8884D8" },
    { name: "Cash", value: 2, color: "#82CA9D" },
  ]

  const recentTransactions = [
    {
      id: "tx1",
      date: "2023-12-15",
      type: "Deposit",
      description: "Quarterly contribution",
      amount: 25000,
    },
    {
      id: "tx2",
      date: "2023-11-01",
      type: "Dividend",
      description: "ETF dividend payment",
      amount: 3750,
    },
    {
      id: "tx3",
      date: "2023-10-15",
      type: "Rebalance",
      description: "Portfolio rebalancing",
      amount: 0,
    },
  ]

  const upcomingEvents = [
    {
      id: "event1",
      date: "2023-12-31",
      title: "Tax-loss harvesting deadline",
      type: "tax",
    },
    {
      id: "event2",
      date: "2024-01-15",
      title: "Quarterly portfolio review",
      type: "review",
    },
    {
      id: "event3",
      date: "2024-01-31",
      title: "Tax documents available",
      type: "document",
    },
  ]

  const alerts = [
    {
      id: "alert1",
      title: "Portfolio Rebalance Recommended",
      description: "Your portfolio has drifted from its target allocation",
      type: "rebalance",
      date: "2023-12-15",
    },
    {
      id: "alert2",
      title: "Retirement Goal Off Track",
      description: "Current savings rate may not meet your retirement goal",
      type: "goal",
      date: "2023-12-10",
    },
  ]

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "rebalance":
        return <RefreshCw className="h-5 w-5 text-amber-500" />
      case "goal":
        return <Target className="h-5 w-5 text-red-500" />
      case "document":
        return <FileText className="h-5 w-5 text-blue-500" />
      default:
        return <AlertTriangle className="h-5 w-5 text-amber-500" />
    }
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "tax":
        return <DollarSign className="h-5 w-5 text-green-500" />
      case "review":
        return <FileText className="h-5 w-5 text-blue-500" />
      case "document":
        return <FileText className="h-5 w-5 text-purple-500" />
      default:
        return <Calendar className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {user?.name}</h1>
        <p className="text-muted-foreground">Account: {user?.accountNumber}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Portfolio Value</CardDescription>
            <CardTitle className="text-2xl">{formatCurrency(portfolioValue)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              {isPositiveChange ? (
                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
              )}
              <span className={isPositiveChange ? "text-green-500" : "text-red-500"}>
                {isPositiveChange ? "+" : ""}
                {formatCurrency(portfolioChange)} ({portfolioChangePercent.toFixed(2)}%)
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>YTD Return</CardDescription>
            <CardTitle className="text-2xl">+8.45%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Percent className="h-4 w-4 text-muted-foreground mr-1" />
              <span className="text-muted-foreground">vs +7.82% benchmark</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Estimated Annual Income</CardDescription>
            <CardTitle className="text-2xl">{formatCurrency(32450.75)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 text-muted-foreground mr-1" />
              <span className="text-muted-foreground">2.52% yield</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Retirement Goal Progress</CardDescription>
            <CardTitle className="text-2xl">58%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Progress value={58} className="h-2" />
              <div className="text-xs text-muted-foreground">On track for 2045 target date</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Portfolio Performance</CardTitle>
            <CardDescription>Value over time (1 Year)</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[300px] w-full p-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                  <Tooltip
                    formatter={(value) => [`${formatCurrency(Number(value))}`, "Portfolio Value"]}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#8884d8"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="ml-auto" onClick={() => router.push("/client-portal/portfolio")}>
              View Portfolio Details
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Asset Allocation</CardTitle>
            <CardDescription>Current portfolio mix</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={assetAllocation}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {assetAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, "Allocation"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              className="ml-auto"
              onClick={() => router.push("/client-portal/portfolio/rebalance")}
            >
              View Rebalancing
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest portfolio activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex justify-between items-start border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <div className="font-medium">{transaction.type}</div>
                    <div className="text-sm text-muted-foreground">{transaction.description}</div>
                    <div className="text-xs text-muted-foreground">{formatDate(transaction.date)}</div>
                  </div>
                  <div className="text-right">
                    {transaction.amount > 0 ? (
                      <div className="font-medium text-green-500">{formatCurrency(transaction.amount)}</div>
                    ) : transaction.amount < 0 ? (
                      <div className="font-medium text-red-500">{formatCurrency(transaction.amount)}</div>
                    ) : (
                      <div className="font-medium">-</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              className="ml-auto"
              onClick={() => router.push("/client-portal/portfolio/transactions")}
            >
              View All Transactions
            </Button>
          </CardFooter>
        </Card>

        <Card className="lg:row-span-2">
          <CardHeader>
            <CardTitle>Important Alerts</CardTitle>
            <CardDescription>Items that need your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex gap-4 p-4 rounded-lg border bg-muted">
                  <div className="mt-1">{getAlertIcon(alert.type)}</div>
                  <div>
                    <h4 className="font-medium">{alert.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                    <div className="text-xs text-muted-foreground mt-2">{formatDate(alert.date)}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardContent className="border-t pt-6">
            <h3 className="font-medium mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex gap-4">
                  <div className="mt-1">{getEventIcon(event.type)}</div>
                  <div>
                    <h4 className="font-medium">{event.title}</h4>
                    <div className="text-xs text-muted-foreground mt-1">{formatDate(event.date)}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="ml-auto" onClick={() => router.push("/client-portal/alerts")}>
              View All Alerts
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Financial Goals</CardTitle>
            <CardDescription>Progress toward your objectives</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <div className="font-medium">Retirement</div>
                  <div className="text-sm">58% complete</div>
                </div>
                <Progress value={58} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <div>Current: {formatCurrency(875000)}</div>
                  <div>Target: {formatCurrency(1500000)}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <div className="font-medium">Home Purchase</div>
                  <div className="text-sm">57% complete</div>
                </div>
                <Progress value={57} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <div>Current: {formatCurrency(85000)}</div>
                  <div>Target: {formatCurrency(150000)}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <div className="font-medium">College Fund</div>
                  <div className="text-sm">38% complete</div>
                </div>
                <Progress value={38} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <div>Current: {formatCurrency(45000)}</div>
                  <div>Target: {formatCurrency(120000)}</div>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="ml-auto" onClick={() => router.push("/client-portal/goals")}>
              Manage Goals
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tax Center</CardTitle>
            <CardDescription>Tax documents and reporting</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-start border-b pb-3">
                <div>
                  <div className="font-medium">2023 Tax Documents</div>
                  <div className="text-sm text-muted-foreground">Forms 1099-DIV, 1099-B, 1099-INT</div>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Available
                </Badge>
              </div>

              <div className="flex justify-between items-start border-b pb-3">
                <div>
                  <div className="font-medium">2023 Realized Gains/Losses</div>
                  <div className="text-sm text-muted-foreground">Summary of taxable transactions</div>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Available
                </Badge>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium">2023 IRA Contribution Form 5498</div>
                  <div className="text-sm text-muted-foreground">IRA contribution information</div>
                </div>
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                  Pending
                </Badge>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="ml-auto" onClick={() => router.push("/client-portal/reports/tax")}>
              View Tax Center
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
