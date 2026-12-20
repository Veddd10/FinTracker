"use client"

import type React from "react"
import { useCurrency } from "@/lib/currency-context"
import { useTransactions } from "@/lib/transactions"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

interface RecentTransactionsProps extends React.HTMLAttributes<HTMLDivElement> {
  transactions?: any[]
}

export function RecentTransactions({
  transactions: propTransactions,
  className,
  ...props
}: RecentTransactionsProps) {
  const { formatCurrency } = useCurrency()
  const { transactions: contextTransactions } = useTransactions()

  const transactions = propTransactions || contextTransactions

  // Safe date function
  const getValidDate = (transaction: any) => {
    const dateValue =
      transaction.date ||
      transaction.createdAt ||
      new Date().toISOString()

    const parsedDate = new Date(dateValue)

    return isNaN(parsedDate.getTime())
      ? new Date()
      : parsedDate
  }

  // Sort transactions safely by date (newest first)
  const sortedTransactions = [...transactions].sort(
    (a, b) =>
      getValidDate(b).getTime() -
      getValidDate(a).getTime()
  )

  // Get latest 5
  const recentTransactions =
    sortedTransactions.slice(0, 5)

  return (
    <div className={cn("space-y-8", className)} {...props}>
      {recentTransactions.length > 0 ? (
        recentTransactions.map((transaction) => (
          <div
            key={transaction.id || transaction._id}
            className="flex items-center"
          >
            <div
              className={cn(
                "mr-4 h-9 w-9 rounded-full",
                transaction.amount > 0
                  ? "bg-green-100"
                  : "bg-red-100"
              )}
            >
              <div
                className={cn(
                  "flex h-full w-full items-center justify-center",
                  transaction.amount > 0
                    ? "text-green-700"
                    : "text-red-700"
                )}
              >
                {transaction.amount > 0 ? "+" : "-"}
              </div>
            </div>

            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                {transaction.description || "No description"}
              </p>

              <p className="text-xs text-muted-foreground">
                {transaction.category} •{" "}
                {format(
                  getValidDate(transaction),
                  "MMM d, yyyy"
                )}
              </p>
            </div>

            <div
              className={cn(
                "font-medium",
                transaction.amount > 0
                  ? "text-green-700"
                  : "text-red-700"
              )}
            >
              {transaction.amount > 0 ? "+" : "-"}
              {formatCurrency(
                Math.abs(Number(transaction.amount))
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="flex h-[100px] items-center justify-center">
          <p className="text-sm text-muted-foreground">
            No transactions yet.
          </p>
        </div>
      )}
    </div>
  )
}