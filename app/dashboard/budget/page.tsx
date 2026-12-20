"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Plus, PieChart, AlertTriangle, CheckCircle2 } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { useAuth } from "@/lib/auth"
import { useTransactions } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useCurrency } from "@/lib/currency-context"
import { useLanguage } from "@/lib/language-context"
import { EmptyState } from "@/components/empty-state"
import { toast } from "@/components/ui/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Define the Budget type
interface Budget {
  id: string
  userId: string
  category: string
  amount: number
}

export default function BudgetPage() {
  const [isAddBudgetOpen, setIsAddBudgetOpen] = useState(false)
  const { user, isLoading: authLoading } = useAuth()
  const { transactions } = useTransactions()
  const { budgets, isLoading: budgetsLoading, addBudget, deleteBudget } = useBudgets()
  const { formatCurrency } = useCurrency()
  const { t } = useLanguage()
  const router = useRouter()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  if (authLoading || budgetsLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-2xl border border-border/60 bg-background/70 px-6 py-4 font-semibold shadow-lg shadow-violet-500/10 backdrop-blur-md">
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
            {t("budget.loading")}
          </span>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }

  // Calculate spending by category for the current month
  const currentDate = new Date()
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  // t.date is optional, so fall back to createdAt, then skip if neither exists
  const currentMonthTransactions = transactions.filter((tx) => {
    const rawDate = tx.date || tx.createdAt
    if (!rawDate) return false
    const txDate = new Date(rawDate)
    return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear && tx.amount < 0
  })

  const spendingByCategory: Record<string, number> = {}

  currentMonthTransactions.forEach((tx) => {
    if (!spendingByCategory[tx.category]) {
      spendingByCategory[tx.category] = 0
    }
    spendingByCategory[tx.category] += Math.abs(tx.amount)
  })

  // Calculate budget progress
  const budgetProgress = budgets.map((budget) => {
    const spent = spendingByCategory[budget.category] || 0
    const percentage = Math.min(Math.round((spent / budget.amount) * 100), 100)
    const remaining = Math.max(budget.amount - spent, 0)
    const status = percentage >= 100 ? "exceeded" : percentage >= 80 ? "warning" : "good"

    return {
      ...budget,
      spent,
      percentage,
      remaining,
      status,
    }
  })

  return (
    <DashboardShell>
      <DashboardHeader heading={t("budget.title")} text={t("budget.desc")}>
        <Button
          onClick={() => setIsAddBudgetOpen(true)}
          className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:opacity-90"
        >
          <Plus className="mr-2 h-4 w-4" />
          {t("budget.add")}
        </Button>
      </DashboardHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {budgetProgress.length === 0 ? (
          <div className="md:col-span-2 lg:col-span-3">
            {/* EmptyState does not accept an action prop, so the button sits below it */}
            <EmptyState title={t("budget.emptyTitle")} description={t("budget.emptyDesc")} icon={PieChart} />
            <div className="mt-4 flex justify-center">
              <Button
                onClick={() => setIsAddBudgetOpen(true)}
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 text-white shadow-lg shadow-cyan-500/30 hover:opacity-90"
              >
                <Plus className="mr-2 h-4 w-4" />
                {t("budget.create")}
              </Button>
            </div>
          </div>
        ) : (
          budgetProgress.map((budget) => (
            <Card
              key={budget.id}
              className={`rounded-3xl border-border/60 bg-background/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                budget.status === "exceeded"
                  ? "shadow-lg shadow-rose-500/10"
                  : budget.status === "warning"
                    ? "shadow-lg shadow-yellow-500/10"
                    : "shadow-lg shadow-cyan-500/5"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-black">{budget.category}</CardTitle>
                  {budget.status === "exceeded" && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                      <AlertTriangle className="h-5 w-5 text-white" />
                    </div>
                  )}
                  {budget.status === "warning" && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30">
                      <AlertTriangle className="h-5 w-5 text-white" />
                    </div>
                  )}
                  {budget.status === "good" && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                  )}
                </div>
                <CardDescription>
                  {t("budget.monthly")}: {formatCurrency(budget.amount)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>
                      {t("budget.spent")}: {formatCurrency(budget.spent)}
                    </span>
                    <span
                      className={`font-bold ${
                        budget.status === "exceeded"
                          ? "text-rose-500"
                          : budget.status === "warning"
                            ? "text-amber-500"
                            : "text-emerald-500"
                      }`}
                    >
                      {budget.percentage}%
                    </span>
                  </div>
                  <Progress
                    value={budget.percentage}
                    className="h-3 rounded-full bg-muted"
                    indicatorClassName={`rounded-full ${
                      budget.status === "exceeded"
                        ? "bg-gradient-to-r from-rose-500 to-red-600"
                        : budget.status === "warning"
                          ? "bg-gradient-to-r from-amber-400 to-orange-500"
                          : "bg-gradient-to-r from-emerald-500 to-cyan-500"
                    }`}
                  />
                  <div className="text-sm text-muted-foreground">
                    {t("budget.remaining")}: {formatCurrency(budget.remaining)}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full rounded-full text-rose-500 hover:bg-rose-500/10 hover:text-rose-600"
                  onClick={() => {
                    deleteBudget(budget.id)
                    toast({
                      title: t("budget.deleted"),
                      description: t("budget.deletedDesc").replace("{category}", budget.category),
                    })
                  }}
                >
                  {t("budget.delete")}
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>

      <AddBudgetDialog
        open={isAddBudgetOpen}
        onOpenChange={setIsAddBudgetOpen}
        onAddBudget={addBudget}
        existingCategories={Array.from(new Set(transactions.map((tx) => tx.category)))}
        existingBudgets={budgets.map((b) => b.category)}
      />
    </DashboardShell>
  )
}

interface AddBudgetDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddBudget: (budget: Omit<Budget, "id" | "userId">) => Promise<void>
  existingCategories: string[]
  existingBudgets: string[]
}

function AddBudgetDialog({
  open,
  onOpenChange,
  onAddBudget,
  existingCategories,
  existingBudgets,
}: AddBudgetDialogProps) {
  const [category, setCategory] = useState("")
  const [customCategory, setCustomCategory] = useState("")
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const { t } = useLanguage()

  // Reset form when dialog opens
  useEffect(() => {
    if (open) {
      setCategory("")
      setCustomCategory("")
      setAmount("")
      setError("")
    }
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const selectedCategory = category === "custom" ? customCategory : category

    if (!selectedCategory) {
      setError(t("budget.errCategory"))
      return
    }

    if (!amount || Number.parseFloat(amount) <= 0) {
      setError(t("budget.errAmount"))
      return
    }

    if (existingBudgets.includes(selectedCategory)) {
      setError(t("budget.errExists"))
      return
    }

    try {
      await onAddBudget({
        category: selectedCategory,
        amount: Number.parseFloat(amount),
      })

      toast({
        title: t("budget.created"),
        description: t("budget.createdDesc").replace("{category}", selectedCategory),
      })

      onOpenChange(false)
    } catch (error) {
      setError(t("budget.errFailed"))
    }
  }

  // Filter out categories that already have budgets
  const availableCategories = existingCategories.filter((cat) => !existingBudgets.includes(cat))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              {t("budget.dialogTitle")}{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                {t("budget.dialogHighlight")}
              </span>
            </DialogTitle>
            <DialogDescription>{t("budget.dialogDesc")}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-500">
                {error}
              </div>
            )}

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                {t("budget.category")}
              </Label>
              <div className="col-span-3">
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder={t("budget.selectCategory")} />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {availableCategories.length > 0 ? (
                      availableCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="custom">{t("budget.customCategory")}</SelectItem>
                    )}
                    <SelectItem value="custom">{t("budget.customCategory")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {category === "custom" && (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="customCategory" className="text-right">
                  {t("budget.custom")}
                </Label>
                <Input
                  id="customCategory"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder={t("budget.enterCategory")}
                  className="col-span-3 rounded-xl"
                />
              </div>
            )}

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                {t("budget.amount")}
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">₹</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="col-span-3 rounded-xl"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:opacity-90 sm:w-auto"
            >
              {t("budget.add")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}