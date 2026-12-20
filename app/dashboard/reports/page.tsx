"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardShell } from "@/components/dashboard-shell"
import { useAuth } from "@/lib/auth"
import { useTransactions, type Transaction } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useGoals } from "@/lib/goals"
import { useCurrency } from "@/lib/currency-context"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieChartIcon } from "lucide-react"

const PERIOD_OPTIONS = [
  { value: "3", label: "3 Months" },
  { value: "6", label: "6 Months" },
  { value: "12", label: "12 Months" },
]

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-emerald-500/5 backdrop-blur-md"

const tooltipStyle = {
  borderRadius: "12px",
  backgroundColor: "rgba(15,23,42,0.9)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
}

// Use the transaction's date, then createdAt, and fall back to now if neither is valid
const getValidDate = (transaction: Transaction): Date => {
  const dateValue = transaction.date || transaction.createdAt || new Date().toISOString()
  const parsedDate = new Date(dateValue)
  return isNaN(parsedDate.getTime()) ? new Date() : parsedDate
}

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("6")
  const { user, isLoading: authLoading } = useAuth()
  const { transactions, isLoading: transactionsLoading } = useTransactions()
  const { isLoading: budgetsLoading } = useBudgets()
  const { isLoading: goalsLoading } = useGoals()
  const { formatCurrency } = useCurrency()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  const filteredTransactions = useMemo(() => {
    const months = Number.parseInt(selectedPeriod)
    const cutoffDate = new Date()
    cutoffDate.setMonth(cutoffDate.getMonth() - months)

    return transactions.filter((transaction) => getValidDate(transaction) >= cutoffDate)
  }, [transactions, selectedPeriod])

  const summaryStats = useMemo(() => {
    const totalIncome = filteredTransactions
      .filter((t) => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0)

    const totalExpenses = filteredTransactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)

    return {
      totalIncome,
      totalExpenses,
      netIncome: totalIncome - totalExpenses,
    }
  }, [filteredTransactions])

  // Income vs expenses slices for the pie chart (zero slices are hidden)
  const pieData = [
    { name: "Income", value: summaryStats.totalIncome, color: "#10b981" },
    { name: "Expenses", value: summaryStats.totalExpenses, color: "#f43f5e" },
  ].filter((item) => item.value > 0)

  if (authLoading || transactionsLoading || budgetsLoading || goalsLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-2xl border border-border/60 bg-background/70 px-6 py-4 font-semibold shadow-lg shadow-emerald-500/10 backdrop-blur-md">
          <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
            Loading...
          </span>
        </div>
      </div>
    )
  }

  if (!user) return null

  const isNetPositive = summaryStats.netIncome >= 0

  const summaryCards = [
    {
      title: "Total Income",
      value: formatCurrency(summaryStats.totalIncome),
      icon: DollarSign,
      gradient: "from-emerald-500 to-green-600",
      glow: "shadow-emerald-500/30",
      valueClass: "text-emerald-600 dark:text-emerald-300",
    },
    {
      title: "Total Expenses",
      value: formatCurrency(summaryStats.totalExpenses),
      icon: TrendingDown,
      gradient: "from-rose-500 to-red-600",
      glow: "shadow-rose-500/30",
      valueClass: "text-rose-600 dark:text-rose-300",
    },
    {
      title: "Net Income",
      value: formatCurrency(summaryStats.netIncome),
      icon: isNetPositive ? TrendingUp : TrendingDown,
      gradient: isNetPositive ? "from-violet-500 to-cyan-500" : "from-amber-400 to-orange-500",
      glow: isNetPositive ? "shadow-violet-500/30" : "shadow-amber-500/30",
      valueClass: isNetPositive ? "text-violet-600 dark:text-violet-300" : "text-amber-600 dark:text-amber-300",
    },
  ]

  return (
    <DashboardShell>
      {/* Header with period options */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            Financial{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              Reports
            </span>
          </h1>
          <p className="text-muted-foreground">Analyze your financial data</p>
        </div>

        <div className="inline-flex w-fit items-center gap-1 rounded-full border border-border/60 bg-background/70 p-1 backdrop-blur-md">
          {PERIOD_OPTIONS.map((option) => {
            const active = selectedPeriod === option.value
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedPeriod(option.value)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30"
                    : "text-muted-foreground hover:bg-emerald-500/10 hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {summaryCards.map((item) => {
          const Icon = item.icon
          return (
            <Card
              key={item.title}
              className={`${glassCard} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg ${item.glow}`}
                >
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-black ${item.valueClass}`}>{item.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Income vs expenses pie chart (2D) */}
      <Card className={`mt-6 ${glassCard}`}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/30">
              <PieChartIcon className="h-4 w-4 text-white" />
            </div>
            Income vs Expenses
          </CardTitle>
          <CardDescription>Share of income and expenses for the last {selectedPeriod} months</CardDescription>
        </CardHeader>
        <CardContent>
          {pieData.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">
              No transactions found for this period. Add a transaction to see the report.
            </p>
          ) : (
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    stroke="none"
                    labelLine={false}
                    label={(props: any) => {
                      const RADIAN = Math.PI / 180
                      const radius = (props.innerRadius + props.outerRadius) / 2
                      const x = props.cx + radius * Math.cos(-props.midAngle * RADIAN)
                      const y = props.cy + radius * Math.sin(-props.midAngle * RADIAN)
                      return (
                        <text
                          x={x}
                          y={y}
                          fill="#ffffff"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize={12}
                          fontWeight={700}
                        >
                          {`${((props.percent ?? 0) * 100).toFixed(0)}%`}
                        </text>
                      )
                    }}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "12px" }} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardShell>
  )
}