"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowDownRight, ArrowUpRight, RefreshCw } from "lucide-react"

interface RecentTransactionsProps {
  data: Array<{
    id: string
    date: string
    type: string
    description: string
    amount: number
  }>
  showAll?: boolean
}

export function RecentTransactions({ data, showAll = false }: RecentTransactionsProps) {
  // Sort transactions by date (newest first)
  const sortedTransactions = [...data].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  // Limit to 5 transactions unless showAll is true
  const transactions = showAll ? sortedTransactions : sortedTransactions.slice(0, 5)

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

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "Deposit":
        return <ArrowUpRight className="h-4 w-4 text-green-500" />
      case "Withdrawal":
        return <ArrowDownRight className="h-4 w-4 text-red-500" />
      case "Dividend":
        return <ArrowUpRight className="h-4 w-4 text-green-500" />
      case "Rebalance":
        return <RefreshCw className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Description</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((transaction) => (
          <TableRow key={transaction.id}>
            <TableCell>{formatDate(transaction.date)}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {getTransactionIcon(transaction.type)}
                {transaction.type}
              </div>
            </TableCell>
            <TableCell>{transaction.description}</TableCell>
            <TableCell className="text-right">
              {transaction.amount > 0 ? (
                <span className="text-green-500">{formatCurrency(transaction.amount)}</span>
              ) : transaction.amount < 0 ? (
                <span className="text-red-500">{formatCurrency(transaction.amount)}</span>
              ) : (
                <span>-</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
