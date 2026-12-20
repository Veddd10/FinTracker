"use client"

import { useState, useEffect } from "react"
import type React from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { useTransactions, type Transaction } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { useLanguage } from "@/lib/language-context"
import { Plus, Search, Filter, ArrowUpDown, Edit, Trash2, ArrowUpRight, ArrowDownRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AddTransactionDialog } from "@/components/add-transaction-dialog"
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

interface EditTransactionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  transaction: Transaction | null
}

// Same category values as the Add Transaction dialog
const CATEGORIES = [
  "food",
  "housing",
  "transportation",
  "utilities",
  "entertainment",
  "healthcare",
  "salary",
  "freelance",
  "investment",
  "shoping",
  "other",
]

// Turns a stored date into the yyyy-mm-dd value a date input needs
const toDateInput = (value?: string) => {
  if (value && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10)
  const parsed = value ? new Date(value) : new Date()
  return Number.isNaN(parsed.getTime())
    ? new Date().toLocaleDateString("en-CA")
    : parsed.toLocaleDateString("en-CA")
}

export function EditTransactionDialog({ open, onOpenChange, transaction }: EditTransactionDialogProps) {
  const { t } = useLanguage()
  const { updateTransaction } = useTransactions()
  const [transactionType, setTransactionType] = useState<"expense" | "income">("expense")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [date, setDate] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Fill the form with the selected transaction each time the dialog opens
  useEffect(() => {
    if (open && transaction) {
      setTransactionType(transaction.amount < 0 ? "expense" : "income")
      setAmount(String(Math.abs(transaction.amount)))
      setDescription(transaction.description ?? "")
      setCategory(transaction.category ?? "")
      setDate(toDateInput(transaction.date ?? transaction.createdAt))
    }
  }, [open, transaction])

  const transactionId = transaction ? (transaction._id ?? transaction.id) : undefined

  // Keep the saved category even if it isn't one of the standard ones
  const categoryOptions =
    !category || CATEGORIES.includes(category) ? CATEGORIES : [category, ...CATEGORIES]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!transaction || !transactionId) return

    if (!amount || !description || !category || !date) {
      toast({
        title: t("add.missingTitle"),
        description: t("add.missingDesc"),
        variant: "destructive",
      })
      return
    }

    const numericAmount = Number.parseFloat(amount)

    if (isNaN(numericAmount) || numericAmount <= 0) {
      toast({
        title: t("add.invalidTitle"),
        description: t("add.invalidDesc"),
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const signedAmount = transactionType === "expense" ? -Math.abs(numericAmount) : Math.abs(numericAmount)

      await updateTransaction(transactionId, {
        amount: signedAmount,
        description,
        category,
        date,
      })

      onOpenChange(false)

      toast({
        title: t("tx.updated"),
        description: t("tx.updatedDesc"),
      })
    } catch (error) {
      console.error("Error updating transaction:", error)
      toast({
        title: t("tx.error"),
        description: t("tx.updateFailed"),
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              {t("tx.editDialogTitle")}{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                {t("tx.editDialogHighlight")}
              </span>
            </DialogTitle>
            <DialogDescription>{t("tx.editDialogDesc")}</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <RadioGroup
              value={transactionType}
              onValueChange={(value) => setTransactionType(value as "expense" | "income")}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="expense" id="edit-expense" className="peer sr-only" />
                <Label
                  htmlFor="edit-expense"
                  className={`flex cursor-pointer flex-col items-center justify-between rounded-2xl border-2 p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                    transactionType === "expense"
                      ? "border-rose-400/70 bg-gradient-to-br from-rose-500/20 to-red-600/10 shadow-lg shadow-rose-500/20"
                      : "border-border/60 bg-background/50 hover:bg-rose-500/5"
                  }`}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                    <ArrowDownRight className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-semibold">{t("add.expense")}</span>
                </Label>
              </div>

              <div>
                <RadioGroupItem value="income" id="edit-income" className="peer sr-only" />
                <Label
                  htmlFor="edit-income"
                  className={`flex cursor-pointer flex-col items-center justify-between rounded-2xl border-2 p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                    transactionType === "income"
                      ? "border-emerald-400/70 bg-gradient-to-br from-emerald-500/20 to-green-600/10 shadow-lg shadow-emerald-500/20"
                      : "border-border/60 bg-background/50 hover:bg-emerald-500/5"
                  }`}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-semibold">{t("add.income")}</span>
                </Label>
              </div>
            </RadioGroup>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-amount" className="text-right">
                {t("add.amount")}
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">₹</span>
                <Input
                  id="edit-amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-description" className="text-right">
                {t("add.description")}
              </Label>
              <Input
                id="edit-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("add.descPlaceholder")}
                className="col-span-3 rounded-xl"
                required
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-category" className="text-right">
                {t("add.category")}
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="edit-category" className="col-span-3 rounded-xl">
                  <SelectValue placeholder={t("add.selectCategory")} />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {categoryOptions.map((value) => (
                    <SelectItem key={value} value={value}>
                      {CATEGORIES.includes(value) ? t(`cat.${value}`) : value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-date" className="text-right">
                {t("add.date")}
              </Label>
              <Input
                id="edit-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="col-span-3 rounded-xl"
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90 sm:w-auto"
            >
              {isLoading ? t("tx.saving") : t("tx.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}