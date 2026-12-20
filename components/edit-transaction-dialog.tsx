"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { useTransactions, type Transaction } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { useLanguage } from "@/lib/language-context"
import { Plus, Search, Filter, ArrowUpDown, Edit, Trash2 } from "lucide-react"
import { AddTransactionDialog } from "@/components/add-transaction-dialog"
import { EditTransactionDialog } from "@/components/edit-transaction-dialog"
import { EmptyState } from "@/components/empty-state"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/use-toast"
import { SmartCategorization } from "@/components/smart-categorization"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function TransactionsPage() {
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [sortField, setSortField] = useState<"date" | "amount">("date")
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const { user, isLoading: authLoading } = useAuth()
  const { transactions, deleteTransaction, isLoading: transactionsLoading } = useTransactions()
  const { formatCurrency } = useCurrency()
  const { t } = useLanguage()
  const router = useRouter()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  if (authLoading || transactionsLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-2xl border border-border/60 bg-background/70 px-6 py-4 font-semibold shadow-lg shadow-violet-500/10 backdrop-blur-md">
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
            {t("tx.loading")}
          </span>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }

  // Filter and sort transactions
  const filteredTransactions = transactions
    .filter((transaction) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          (transaction.description ?? "").toLowerCase().includes(query) ||
          (transaction.category && transaction.category.toLowerCase().includes(query))
        )
      }
      return true
    })
    .filter((transaction) => {
      if (categoryFilter) {
        return transaction.category === categoryFilter
      }
      return true
    })
    .sort((a, b) => {
      if (sortField === "date") {
        return sortOrder === "asc"
          ? new Date(a.date ?? 0).getTime() - new Date(b.date ?? 0).getTime()
          : new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime()
      } else {
        return sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount
      }
    })

  // Get unique categories for filter
  const categories = Array.from(new Set(transactions.map((t) => t.category).filter(Boolean)))

  const handleDeleteTransaction = async () => {
    if (!selectedTransaction) return

    try {
      await deleteTransaction(selectedTransaction)
      toast({
        title: t("tx.deleted"),
        description: t("tx.deletedDesc"),
      })
    } catch (error) {
      toast({
        title: t("tx.error"),
        description: t("tx.deleteFailed"),
        variant: "destructive",
      })
    } finally {
      setSelectedTransaction(null)
      setIsDeleteDialogOpen(false)
    }
  }

  const countLabel = `${filteredTransactions.length} ${
    filteredTransactions.length !== 1 ? t("tx.countPlural") : t("tx.count")
  }`

  return (
    <DashboardShell>
      <DashboardHeader heading={t("tx.title")} text={t("tx.desc")}>
        <Button
          onClick={() => setIsAddTransactionOpen(true)}
          size="lg"
          className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 font-semibold text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
        >
          <Plus className="mr-2 h-4 w-4" />
          {t("tx.add")}
        </Button>
      </DashboardHeader>

      {transactions.length === 0 ? (
        <div className="space-y-4">
          <EmptyState title={t("tx.emptyTitle")} description={t("tx.emptyDesc")} icon={Plus} />
          <div className="flex justify-center">
            <Button
              onClick={() => setIsAddTransactionOpen(true)}
              size="lg"
              className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 font-semibold text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              <Plus className="mr-2 h-4 w-4" />
              {t("tx.addFirst")}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            <SmartCategorization />

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-violet-500" />
                  <Input
                    type="search"
                    placeholder={t("tx.search")}
                    className="w-full rounded-full border-border/60 bg-background/70 pl-9 backdrop-blur-md md:w-[300px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full bg-background/70 backdrop-blur-md hover:bg-violet-500/10"
                    >
                      <Filter className="mr-2 h-4 w-4 text-violet-500" />
                      {t("tx.filter")}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="rounded-2xl border-border/60 bg-background/80 backdrop-blur-xl"
                  >
                    <DropdownMenuLabel>{t("tx.filterBy")}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setCategoryFilter(null)} className="rounded-xl">
                      {t("tx.allCategories")}
                    </DropdownMenuItem>
                    {categories.map((category) => (
                      <DropdownMenuItem
                        key={category}
                        onClick={() => setCategoryFilter(category)}
                        className="rounded-xl"
                      >
                        {category}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full bg-background/70 backdrop-blur-md hover:bg-cyan-500/10"
                    >
                      <ArrowUpDown className="mr-2 h-4 w-4 text-cyan-500" />
                      {t("tx.sort")}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="rounded-2xl border-border/60 bg-background/80 backdrop-blur-xl"
                  >
                    <DropdownMenuLabel>{t("tx.sortBy")}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="rounded-xl"
                      onClick={() => {
                        setSortField("date")
                        setSortOrder("desc")
                      }}
                    >
                      {t("tx.newest")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="rounded-xl"
                      onClick={() => {
                        setSortField("date")
                        setSortOrder("asc")
                      }}
                    >
                      {t("tx.oldest")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="rounded-xl"
                      onClick={() => {
                        setSortField("amount")
                        setSortOrder("desc")
                      }}
                    >
                      {t("tx.highest")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="rounded-xl"
                      onClick={() => {
                        setSortField("amount")
                        setSortOrder("asc")
                      }}
                    >
                      {t("tx.lowest")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="inline-flex w-fit items-center rounded-full border border-border/60 bg-background/70 px-4 py-1.5 text-sm font-medium backdrop-blur-md">
                {countLabel}
                {categoryFilter && (
                  <span className="ml-1 bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                    {` ${t("tx.in")} ${categoryFilter}`}
                  </span>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/60 hover:bg-transparent">
                      <TableHead className="font-bold">{t("tx.colDate")}</TableHead>
                      <TableHead className="font-bold">{t("tx.colDesc")}</TableHead>
                      <TableHead className="font-bold">{t("tx.colCategory")}</TableHead>
                      <TableHead className="text-right font-bold">{t("tx.colAmount")}</TableHead>
                      <TableHead className="text-right font-bold">{t("tx.colActions")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                          {t("tx.noResults")}
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredTransactions.map((transaction, index) => (
                        <TableRow
                          key={transaction.id ?? transaction._id ?? index}
                          className="transition-colors hover:bg-violet-500/5"
                        >
                          <TableCell>
                            {transaction.date ? new Date(transaction.date).toLocaleDateString() : "-"}
                          </TableCell>
                          <TableCell className="font-medium">{transaction.description}</TableCell>
                          <TableCell>
                            <span className="inline-flex items-center rounded-full border border-violet-400/40 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-600 dark:text-violet-300">
                              {transaction.category || t("tx.uncategorized")}
                            </span>
                          </TableCell>
                          <TableCell
                            className={`text-right font-black ${transaction.amount > 0 ? "text-green-600" : "text-rose-500"}`}
                          >
                            {transaction.amount > 0 ? "+" : ""}
                            {formatCurrency(transaction.amount)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="rounded-full text-cyan-500 hover:bg-cyan-500/10 hover:text-cyan-600"
                                onClick={() => {
                                  setEditingTransaction(transaction)
                                  setIsEditOpen(true)
                                }}
                              >
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">{t("tx.edit")}</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="rounded-full text-rose-500 hover:bg-rose-500/10 hover:text-rose-700"
                                onClick={() => {
                                  setSelectedTransaction(transaction.id ?? null)
                                  setIsDeleteDialogOpen(true)
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">{t("tx.delete")}</span>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
            <AlertDialogContent className="rounded-3xl border-border/60 bg-background/80 backdrop-blur-xl">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-2xl font-black tracking-tight">{t("tx.sureTitle")}</AlertDialogTitle>
                <AlertDialogDescription>{t("tx.sureDesc")}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-full">{t("tx.cancel")}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteTransaction}
                  className="rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white hover:opacity-90"
                >
                  {t("tx.delete")}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}

      <EditTransactionDialog open={isEditOpen} onOpenChange={setIsEditOpen} transaction={editingTransaction} />
      <AddTransactionDialog open={isAddTransactionOpen} onOpenChange={setIsAddTransactionOpen} />
    </DashboardShell>
  )
}