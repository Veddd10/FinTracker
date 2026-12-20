"use client"

import { useMemo } from "react"
import { useTransactions } from "@/lib/transactions"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

export function Overview() {
  const { transactions } = useTransactions()

  const chartData = useMemo(() => {
    const monthlyData: Record<
      string,
      { month: string; income: number; expenses: number }
    > = {}

    transactions.forEach((transaction: any) => {
      const rawDate =
        transaction?.date ||
        transaction?.createdAt ||
        new Date().toISOString()

      const date = new Date(rawDate)

      if (isNaN(date.getTime())) return

      const monthKey = date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = {
          month: monthKey,
          income: 0,
          expenses: 0,
        }
      }

      const amount = Number(transaction.amount) || 0

      if (amount > 0) {
        monthlyData[monthKey].income += amount
      } else {
        monthlyData[monthKey].expenses += Math.abs(amount)
      }
    })

    return Object.values(monthlyData).sort((a, b) =>
      a.month.localeCompare(b.month)
    )
  }, [transactions])

  if (!chartData.length) {
    return (
      <div className="flex h-[300px] items-center justify-center text-muted-foreground">
        No transaction data available
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="income"
          name="Income"
          stroke="#22c55e"
          strokeWidth={2}
        />
        <Line
          type="monotone"
          dataKey="expenses"
          name="Expenses"
          stroke="#ef4444"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}