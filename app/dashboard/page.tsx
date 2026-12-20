"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RecentTransactions } from "@/components/recent-transactions"
import { BillReminders } from "@/components/bill-reminders"
import { AddTransactionDialog } from "@/components/add-transaction-dialog"
import { useAuth } from "@/lib/auth"
import { useTransactions } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useGoals } from "@/lib/goals"
import { useCurrency } from "@/lib/currency-context"
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  Target,
  Calculator,
  Newspaper,
  Receipt,
  Plus,
  PieChart,
  CheckCircle2,
  Circle,
  X,
  Lightbulb,
  TrendingDown,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import React from "react"
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function DashboardPage() {
  const { user } = useAuth()
  const { transactions } = useTransactions()
  const { budgets, addBudget } = useBudgets()
  const { goals, addGoal } = useGoals()
  const { currency, formatAmount } = useCurrency()
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false)
  const [isAddBudgetOpen, setIsAddBudgetOpen] = useState(false)
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false)
  const [checklistDismissed, setChecklistDismissed] = useState(false)

  // Remember if the user hid the getting-started checklist
  useEffect(() => {
    if (!user) return
    try {
      setChecklistDismissed(localStorage.getItem(`fintrack_checklist_dismissed_${user.id}`) === "1")
    } catch (error) {
      console.error("Could not read checklist state:", error)
    }
  }, [user?.id])

  const dismissChecklist = () => {
    setChecklistDismissed(true)
    if (!user) return
    try {
      localStorage.setItem(`fintrack_checklist_dismissed_${user.id}`, "1")
    } catch (error) {
      console.error("Could not save checklist state:", error)
    }
  }

  // Calculate totals
  const totalIncome = transactions.filter((t) => t.amount > 0).reduce((sum, t) => sum + t.amount, 0)
  const totalExpenses = transactions.filter((t) => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0)
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0)
  const netBalance = totalIncome - totalExpenses

  // Income vs Expenses (for the pie chart)
  const incomeExpenseData = [
    { name: "Income", value: totalIncome, color: "#22c55e" },
    { name: "Expenses", value: totalExpenses, color: "#ef4444" },
  ].filter((item) => item.value > 0)

  const checklistSteps = [
    {
      id: "transaction",
      label: "Add your first transaction",
      done: transactions.length > 0,
      action: () => setIsAddTransactionOpen(true),
    },
    {
      id: "budget",
      label: "Set a monthly budget",
      done: budgets.length > 0,
      action: () => setIsAddBudgetOpen(true),
    },
    {
      id: "goal",
      label: "Create a savings goal",
      done: goals.length > 0,
      action: () => setIsAddGoalOpen(true),
    },
  ]
  const completedSteps = checklistSteps.filter((step) => step.done).length
  const showChecklist = !checklistDismissed && completedSteps < checklistSteps.length

  // Weekly comparison and biggest expense category for the insights card
  const now = Date.now()
  const DAY = 24 * 60 * 60 * 1000
  const txTime = (tx: (typeof transactions)[number]) => {
    const raw = tx.date || tx.createdAt
    return raw ? new Date(raw).getTime() : Number.NaN
  }
  const expenses = transactions.filter((tx) => tx.amount < 0)
  const spentBetween = (from: number, to: number) =>
    expenses
      .filter((tx) => {
        const time = txTime(tx)
        return !Number.isNaN(time) && time >= from && time < to
      })
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0)
  const spentThisWeek = spentBetween(now - 7 * DAY, Infinity)
  const spentLastWeek = spentBetween(now - 14 * DAY, now - 7 * DAY)

  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime()
  const categoryTotals: Record<string, number> = {}
  expenses.forEach((tx) => {
    const time = txTime(tx)
    if (Number.isNaN(time) || time < monthStart) return
    categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + Math.abs(tx.amount)
  })
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]

  let weekInsight = "No spending logged in the last two weeks."
  if (spentLastWeek > 0) {
    const change = Math.round(((spentThisWeek - spentLastWeek) / spentLastWeek) * 100)
    weekInsight =
      change === 0
        ? "You spent about the same as last week."
        : change < 0
          ? `You spent ${Math.abs(change)}% less than last week.`
          : `You spent ${change}% more than last week.`
  } else if (spentThisWeek > 0) {
    weekInsight = `You spent ${formatAmount(spentThisWeek)} this week.`
  }
  const categoryInsight = topCategory
    ? `Your biggest expense this month is ${topCategory[0]} at ${formatAmount(topCategory[1])}.`
    : "Add an expense to see your biggest spending category."
  const spendingUp = spentLastWeek > 0 && spentThisWeek > spentLastWeek

  // Budgets at 80% or more of their monthly limit this month
  const budgetAlerts = budgets
    .map((budget) => {
      const spent = categoryTotals[budget.category] || 0
      const percent = budget.amount > 0 ? Math.round((spent / budget.amount) * 100) : 0
      return { category: budget.category, spent, percent }
    })
    .filter((item) => item.percent >= 80)
    .sort((a, b) => b.percent - a.percent)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            Dash
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">board</span>
          </h1>
          <p className="text-muted-foreground">Welcome back, {user?.name || "User"}! Here's your financial overview.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => setIsAddBudgetOpen(true)}
            variant="outline"
            className="h-10 rounded-full bg-background/70 px-4 py-2 font-semibold backdrop-blur-md"
          >
            <PieChart className="mr-2 h-4 w-4" />
            ADD BUDGET
          </Button>
          <Button
            onClick={() => setIsAddGoalOpen(true)}
            variant="outline"
            className="h-10 rounded-full bg-background/70 px-4 py-2 font-semibold backdrop-blur-md"
          >
            <Target className="mr-2 h-4 w-4" />
            ADD GOAL
          </Button>
          <Button
            onClick={() => setIsAddTransactionOpen(true)}
            className="h-10 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-2 font-semibold text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
          >
            <Plus className="mr-2 h-4 w-4" />
            ADD TRANSACTION
          </Button>
        </div>
      </div>

      {/* Getting started checklist */}
      {showChecklist && (
        <Card className="rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-lg font-black">Getting started</CardTitle>
              <CardDescription>
                {completedSteps} of {checklistSteps.length} steps complete
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={dismissChecklist}
              aria-label="Hide checklist"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress
              value={(completedSteps / checklistSteps.length) * 100}
              className="h-2 rounded-full bg-muted"
              indicatorClassName="rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
            />
            <div className="grid gap-3 md:grid-cols-3">
              {checklistSteps.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={step.done ? undefined : step.action}
                  disabled={step.done}
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${
                    step.done
                      ? "border-emerald-400/40 bg-emerald-500/10"
                      : "border-border/60 bg-background/50 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/10"
                  }`}
                >
                  {step.done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />
                  )}
                  <span className={`text-sm font-medium ${step.done ? "text-muted-foreground line-through" : ""}`}>
                    {step.label}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stat cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-green-500/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
              <DollarSign className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{formatAmount(totalIncome)}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-rose-500/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
              <CreditCard className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{formatAmount(totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">+10.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/30">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black ${netBalance >= 0 ? "text-green-600" : "text-red-600"}`}>
              {formatAmount(netBalance)}
            </div>
            <p className="text-xs text-muted-foreground">{netBalance >= 0 ? "Positive balance" : "Negative balance"}</p>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-cyan-500/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Allocated</CardTitle>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30">
              <Target className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{formatAmount(totalBudget)}</div>
            <p className="text-xs text-muted-foreground">Monthly budget</p>
          </CardContent>
        </Card>
      </div>

      {/* Budget alerts */}
      {budgetAlerts.length > 0 && (
        <Card className="rounded-3xl border-rose-400/30 bg-background/70 shadow-lg shadow-rose-500/10 backdrop-blur-md">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg font-black">Budget alerts</CardTitle>
                <CardDescription>Categories at 80% or more of their monthly budget</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {budgetAlerts.map((item) => (
              <div key={item.category} className="rounded-2xl border border-border/60 bg-background/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{item.category}</span>
                  <span className={`text-sm font-black ${item.percent >= 100 ? "text-rose-500" : "text-amber-500"}`}>
                    {item.percent}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatAmount(item.spent)} spent this month
                  {item.percent >= 100 ? " · over budget" : ""}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Insights */}
      <Card className="rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-amber-500/5 backdrop-blur-md">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30">
              <Lightbulb className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg font-black">Insights</CardTitle>
              <CardDescription>Based on your recent transactions</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/50 p-4">
            {spendingUp ? (
              <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
            ) : (
              <TrendingDown className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            )}
            <p className="text-sm font-medium">{weekInsight}</p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/50 p-4">
            <PieChart className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" />
            <p className="text-sm font-medium">{categoryInsight}</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 rounded-3xl border-border/60 bg-background/70 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Financial Overview</CardTitle>
            <CardDescription>Income vs Expenses</CardDescription>
          </CardHeader>
          <CardContent>
            {incomeExpenseData.length === 0 ? (
              <p className="py-16 text-center text-sm text-muted-foreground">No transactions yet</p>
            ) : (
              <div className="relative h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <defs>
                      <linearGradient id="incomeGradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="expenseGradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fb7185" />
                        <stop offset="100%" stopColor="#e11d48" />
                      </linearGradient>
                    </defs>
                    <Pie
                      data={incomeExpenseData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={110}
                      paddingAngle={4}
                      cornerRadius={10}
                      stroke="none"
                      labelLine={false}
                      label={(props: any) => {
                        const RADIAN = Math.PI / 180
                        const radius = props.innerRadius + (props.outerRadius - props.innerRadius) * 0.5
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
                      {incomeExpenseData.map((entry) => (
                        <Cell
                          key={`cell-${entry.name}`}
                          fill={entry.name === "Income" ? "url(#incomeGradient)" : "url(#expenseGradient)"}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => formatAmount(Number(value))}
                      contentStyle={{
                        borderRadius: "12px",
                        fontSize: "12px",
                        border: "1px solid rgba(255,255,255,0.1)",
                        backgroundColor: "rgba(15,23,42,0.9)",
                        color: "#fff",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px" }} iconType="circle" />
                  </RechartsPieChart>
                </ResponsiveContainer>
                {/* Center label showing net balance */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-muted-foreground">Net Balance</span>
                  <span className={`text-lg font-black ${netBalance >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {formatAmount(netBalance)}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="col-span-3 rounded-3xl border-border/60 bg-background/70 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Your latest financial activities</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentTransactions transactions={transactions} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <BillReminders />
        <Card className="rounded-3xl border-border/60 bg-background/70 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Access your most used tools</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="flex h-16 w-full flex-col gap-1 rounded-2xl bg-transparent transition-all hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/10"
                onClick={() => setIsAddTransactionOpen(true)}
              >
                <CreditCard className="h-5 w-5 text-violet-500" />
                <span className="text-sm">Add Transaction</span>
              </Button>
              <Button
                variant="outline"
                className="flex h-16 w-full flex-col gap-1 rounded-2xl bg-transparent transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/10"
                onClick={() => setIsAddBudgetOpen(true)}
              >
                <Target className="h-5 w-5 text-cyan-500" />
                <span className="text-sm">Add Budget</span>
              </Button>
              <Link href="/dashboard/calculator">
                <Button
                  variant="outline"
                  className="flex h-16 w-full flex-col gap-1 rounded-2xl bg-transparent transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/10"
                >
                  <Calculator className="h-5 w-5 text-emerald-500" />
                  <span className="text-sm">Calculator</span>
                </Button>
              </Link>
              <Button
                variant="outline"
                className="flex h-16 w-full flex-col gap-1 rounded-2xl bg-transparent transition-all hover:-translate-y-0.5 hover:border-amber-400/60 hover:bg-amber-500/10"
                onClick={() => setIsAddGoalOpen(true)}
              >
                <Receipt className="h-5 w-5 text-amber-500" />
                <span className="text-sm">Add Goal</span>
              </Button>
            </div>
            <Link href="/dashboard/market-news" className="w-full">
              <Button
                variant="outline"
                className="flex h-12 w-full items-center gap-2 rounded-full bg-transparent transition-all hover:bg-fuchsia-500/10"
              >
                <Newspaper className="h-4 w-4 text-fuchsia-500" />
                <span>View Market News</span>
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <AddTransactionDialog open={isAddTransactionOpen} onOpenChange={setIsAddTransactionOpen} />
      <AddBudgetDialog
        open={isAddBudgetOpen}
        onOpenChange={setIsAddBudgetOpen}
        onAddBudget={addBudget}
        existingCategories={Array.from(new Set(transactions.map((t) => t.category)))}
        existingBudgets={budgets.map((b) => b.category)}
      />
      <AddGoalDialog open={isAddGoalOpen} onOpenChange={setIsAddGoalOpen} onAddGoal={addGoal} />
    </div>
  )
}

interface AddBudgetDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddBudget: (budget: { category: string; amount: number }) => Promise<void>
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const selectedCategory = category === "custom" ? customCategory : category

    if (!selectedCategory) {
      setError("Please select or enter a category")
      return
    }

    if (!amount || Number.parseFloat(amount) <= 0) {
      setError("Please enter a valid amount")
      return
    }

    if (existingBudgets.includes(selectedCategory)) {
      setError("A budget for this category already exists")
      return
    }

    try {
      await onAddBudget({
        category: selectedCategory,
        amount: Number.parseFloat(amount),
      })

      toast({
        title: "Budget created",
        description: `Budget for ${selectedCategory} has been set.`,
      })

      onOpenChange(false)
      setCategory("")
      setCustomCategory("")
      setAmount("")
    } catch (error) {
      setError("Failed to create budget. Please try again.")
    }
  }

  const availableCategories = existingCategories.filter((cat) => !existingBudgets.includes(cat))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              Add{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Budget</span>
            </DialogTitle>
            <DialogDescription>Set a monthly spending limit for a category.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-500">
                {error}
              </div>
            )}

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <div className="col-span-3">
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {availableCategories.length > 0 ? (
                      availableCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="custom">Custom category</SelectItem>
                    )}
                    <SelectItem value="custom">Custom category</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {category === "custom" && (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="customCategory" className="text-right">
                  Custom
                </Label>
                <Input
                  id="customCategory"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="Enter category name"
                  className="col-span-3 rounded-xl"
                />
              </div>
            )}

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                Amount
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
              Add Budget
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface AddGoalDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddGoal: (goal: {
    name: string
    targetAmount: number
    currentAmount: number
    targetDate: string
    category: string
  }) => Promise<void>
}

function AddGoalDialog({ open, onOpenChange, onAddGoal }: AddGoalDialogProps) {
  const [name, setName] = useState("")
  const [targetAmount, setTargetAmount] = useState("")
  const [targetDate, setTargetDate] = useState("")
  const [category, setCategory] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name) {
      setError("Please enter a goal name")
      return
    }

    if (!targetAmount || Number.parseFloat(targetAmount) <= 0) {
      setError("Please enter a valid target amount")
      return
    }

    if (!targetDate) {
      setError("Please select a target date")
      return
    }

    if (new Date(targetDate) < new Date()) {
      setError("Target date must be in the future")
      return
    }

    try {
      await onAddGoal({
        name,
        targetAmount: Number.parseFloat(targetAmount),
        currentAmount: 0,
        targetDate,
        category: category || "General",
      })

      toast({
        title: "Goal created",
        description: `Your goal "${name}" has been created.`,
      })

      onOpenChange(false)
      setName("")
      setTargetAmount("")
      setTargetDate("")
      setCategory("")
    } catch (error) {
      setError("Failed to create goal. Please try again.")
    }
  }

  React.useEffect(() => {
    if (open && !targetDate) {
      const sixMonthsFromNow = new Date()
      sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6)
      setTargetDate(sixMonthsFromNow.toISOString().split("T")[0])
    }
  }, [open, targetDate])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              Add{" "}
              <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                Financial Goal
              </span>
            </DialogTitle>
            <DialogDescription>Create a new savings goal to track your progress.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-500">
                {error}
              </div>
            )}

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Goal Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter the goal"
                className="col-span-3 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="targetAmount" className="text-right">
                Target Amount
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">₹</span>
                <Input
                  id="targetAmount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  placeholder="0.00"
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="targetDate" className="text-right">
                Target Date
              </Label>
              <Input
                id="targetDate"
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="col-span-3 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" className="col-span-3 rounded-xl">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="Emergency Fund">Emergency Fund</SelectItem>
                  <SelectItem value="Retirement">Retirement</SelectItem>
                  <SelectItem value="Education">Education</SelectItem>
                  <SelectItem value="Home">Home</SelectItem>
                  <SelectItem value="Vehicle">Vehicle</SelectItem>
                  <SelectItem value="Travel">Travel</SelectItem>
                  <SelectItem value="Wedding">Wedding</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white shadow-lg shadow-fuchsia-500/30 hover:opacity-90 sm:w-auto"
            >
              Create Goal
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}