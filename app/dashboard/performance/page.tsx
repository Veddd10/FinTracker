"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "@/components/ui/chart"

export default function PerformancePage() {
  // Sample performance data
  const monthlyData = [
    { month: "Jan", income: 4500, expenses: 3200, savings: 1300 },
    { month: "Feb", income: 4200, expenses: 3100, savings: 1100 },
    { month: "Mar", income: 4800, expenses: 3400, savings: 1400 },
    { month: "Apr", income: 4600, expenses: 3300, savings: 1300 },
    { month: "May", income: 5000, expenses: 3600, savings: 1400 },
    { month: "Jun", income: 5200, expenses: 3800, savings: 1400 },
    { month: "Jul", income: 5100, expenses: 3700, savings: 1400 },
    { month: "Aug", income: 5300, expenses: 3900, savings: 1400 },
    { month: "Sep", income: 5400, expenses: 4000, savings: 1400 },
    { month: "Oct", income: 5500, expenses: 4100, savings: 1400 },
    { month: "Nov", income: 5600, expenses: 4200, savings: 1400 },
    { month: "Dec", income: 6000, expenses: 4500, savings: 1500 },
  ]

  const categoryData = [
    { category: "Housing", amount: 1500 },
    { category: "Food", amount: 800 },
    { category: "Transportation", amount: 400 },
    { category: "Utilities", amount: 300 },
    { category: "Entertainment", amount: 250 },
    { category: "Healthcare", amount: 200 },
    { category: "Clothing", amount: 150 },
    { category: "Savings", amount: 1000 },
    { category: "Other", amount: 400 },
  ]

  return (
    <DashboardShell>
      <DashboardHeader heading="Performance Analysis" text="Track and analyze your financial performance" />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="income">Income</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="savings">Savings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Performance</CardTitle>
              <CardDescription>Monthly income, expenses, and savings</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value}`, ""]} />
                  <Legend />
                  <Line type="monotone" dataKey="income" stroke="#4ade80" name="Income" strokeWidth={2} />
                  <Line type="monotone" dataKey="expenses" stroke="#f87171" name="Expenses" strokeWidth={2} />
                  <Line type="monotone" dataKey="savings" stroke="#60a5fa" name="Savings" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Total Income</CardTitle>
                <CardDescription>Year to date</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹60,200</div>
                <p className="text-xs text-muted-foreground">+8% from last year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Total Expenses</CardTitle>
                <CardDescription>Year to date</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹44,600</div>
                <p className="text-xs text-muted-foreground">+5% from last year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Total Savings</CardTitle>
                <CardDescription>Year to date</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹15,600</div>
                <p className="text-xs text-muted-foreground">+12% from last year</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="income">
          <Card>
            <CardHeader>
              <CardTitle>Income Analysis</CardTitle>
              <CardDescription>Detailed breakdown of income sources</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value}`, ""]} />
                  <Legend />
                  <Bar dataKey="income" fill="#4ade80" name="Income" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses">
          <Card>
            <CardHeader>
              <CardTitle>Expense Analysis</CardTitle>
              <CardDescription>Detailed breakdown of expenses by category</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value}`, ""]} />
                  <Legend />
                  <Bar dataKey="amount" fill="#f87171" name="Amount" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="savings">
          <Card>
            <CardHeader>
              <CardTitle>Savings Analysis</CardTitle>
              <CardDescription>Monthly savings and growth trends</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value}`, ""]} />
                  <Legend />
                  <Line type="monotone" dataKey="savings" stroke="#60a5fa" name="Savings" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
