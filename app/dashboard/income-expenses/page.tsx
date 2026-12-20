"use client"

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
} from "recharts"

const monthlyData = [
  { month: "Jan", income: 5200, expenses: 4300 },
  { month: "Feb", income: 5100, expenses: 4100 },
  { month: "Mar", income: 5300, expenses: 4400 },
  { month: "Apr", income: 5400, expenses: 4200 },
  { month: "May", income: 5600, expenses: 4500 },
  { month: "Jun", income: 5800, expenses: 4600 },
  { month: "Jul", income: 5900, expenses: 4700 },
  { month: "Aug", income: 6100, expenses: 4800 },
  { month: "Sep", income: 6200, expenses: 4900 },
  { month: "Oct", income: 6300, expenses: 5000 },
  { month: "Nov", income: 6400, expenses: 5100 },
  { month: "Dec", income: 6500, expenses: 5200 },
]

const quarterlyData = [
  { quarter: "Q1", income: 15600, expenses: 12800 },
  { quarter: "Q2", income: 16800, expenses: 13300 },
  { quarter: "Q3", income: 18200, expenses: 14400 },
  { quarter: "Q4", income: 19200, expenses: 15300 },
]

const yearlyData = [
  { year: "2020", income: 58000, expenses: 49000 },
  { year: "2021", income: 62000, expenses: 51000 },
  { year: "2022", income: 67000, expenses: 54000 },
  { year: "2023", income: 69800, expenses: 55800 },
]

export default function IncomeExpensesPage() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <h1 className="text-3xl font-bold">Income vs Expenses</h1>

      <Tabs defaultValue="monthly" className="w-full">
        <TabsList>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
          <TabsTrigger value="yearly">Yearly</TabsTrigger>
        </TabsList>

        {/* MONTHLY */}
        <TabsContent value="monthly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Income vs Expenses</CardTitle>
              <CardDescription>
                Compare monthly income and expenses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="income" fill="#22c55e" />
                    <Bar dataKey="expenses" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={monthlyData.map((item) => ({
                      month: item.month,
                      savings: item.income - item.expenses,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="savings"
                      stroke="#3b82f6"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* QUARTERLY */}
        <TabsContent value="quarterly">
          <Card>
            <CardHeader>
              <CardTitle>Quarterly Income vs Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={quarterlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="quarter" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="income" fill="#22c55e" />
                    <Bar dataKey="expenses" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* YEARLY */}
        <TabsContent value="yearly">
          <Card>
            <CardHeader>
              <CardTitle>Yearly Income vs Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="income" fill="#22c55e" />
                    <Bar dataKey="expenses" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}