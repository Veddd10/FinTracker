"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Plus, Target, AlertTriangle, CheckCircle2, Calendar, Trash2, PiggyBank } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { useAuth } from "@/lib/auth"
import { useGoals } from "@/lib/goals"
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

const GOAL_CATEGORIES = [
  { value: "Emergency Fund", key: "goal.cat.emergency" },
  { value: "Retirement", key: "goal.cat.retirement" },
  { value: "Education", key: "goal.cat.education" },
  { value: "Home", key: "goal.cat.home" },
  { value: "Vehicle", key: "goal.cat.vehicle" },
  { value: "Travel", key: "goal.cat.travel" },
  { value: "Wedding", key: "goal.cat.wedding" },
  { value: "General", key: "goal.cat.general" },
]

const CONFETTI_COLORS = ["#8b5cf6", "#06b6d4", "#d946ef", "#10b981", "#f59e0b", "#f43f5e"]

// Shows a short confetti burst and a message when a goal is reached, then clears itself
function GoalCelebration({ name, onDone }: { name: string; onDone: () => void }) {
  const { t } = useLanguage()
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone
  const [pieces] = useState(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      duration: 2.2 + Math.random() * 1.6,
      size: 6 + Math.random() * 6,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      rotate: Math.random() * 360,
    })),
  )

  useEffect(() => {
    const timer = setTimeout(() => onDoneRef.current(), 3800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" role="status" aria-live="polite">
      <style>{`
        @keyframes fintrack-confetti-fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fintrack-confetti-piece { animation: none !important; opacity: 0 !important; }
        }
      `}</style>
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="fintrack-confetti-piece absolute top-0 block rounded-sm"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size * 0.4,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotate}deg)`,
            animation: `fintrack-confetti-fall ${piece.duration}s ease-in ${piece.delay}s forwards`,
          }}
        />
      ))}
      <div className="absolute left-1/2 top-1/3 w-[min(90vw,380px)] -translate-x-1/2 rounded-3xl border border-border/60 bg-background/80 p-6 text-center shadow-2xl shadow-fuchsia-500/20 backdrop-blur-xl">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 shadow-lg shadow-fuchsia-500/30">
          <Target className="h-7 w-7 text-white" />
        </div>
        <h2 className="text-2xl font-black tracking-tight">
          <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
            {t("goals.celebrateTitle")}
          </span>
        </h2>
        <p className="mt-2 text-muted-foreground">{t("goals.celebrateDesc").replace("{name}", name)}</p>
      </div>
    </div>
  )
}

export default function GoalsPage() {
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false)
  const [isContributeOpen, setIsContributeOpen] = useState(false)
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null)
  const [celebration, setCelebration] = useState<{ id: number; name: string } | null>(null)
  const { user, isLoading: authLoading } = useAuth()
  const { goals, isLoading: goalsLoading, deleteGoal } = useGoals()
  const { formatCurrency } = useCurrency()
  const { t } = useLanguage()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  if (authLoading || goalsLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-2xl border border-border/60 bg-background/70 px-6 py-4 font-semibold shadow-lg shadow-violet-500/10 backdrop-blur-md">
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
            {t("goals.loading")}
          </span>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const handleOpenContribute = (goalId: string) => {
    setSelectedGoalId(goalId)
    setIsContributeOpen(true)
  }

  const handleDeleteGoal = async (id: string) => {
    try {
      await deleteGoal(id)
      toast({
        title: t("goals.deleted"),
        description: t("goals.deletedDesc"),
      })
    } catch (error) {
      toast({
        title: t("goals.error"),
        description: t("goals.deleteFailed"),
        variant: "destructive",
      })
    }
  }

  const goalsWithProgress = goals.map((goal) => {
    const targetDate = new Date(goal.targetDate)
    const today = new Date()
    const daysRemaining = Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    const progress = Math.min(Math.round((goal.currentAmount / goal.targetAmount) * 100), 100)
    const status = progress >= 100 ? "completed" : daysRemaining <= 0 ? "overdue" : "active"

    return {
      ...goal,
      daysRemaining,
      progress,
      status,
    }
  })

  return (
    <DashboardShell>
      <DashboardHeader heading={t("goals.title")} text={t("goals.desc")}>
        <Button
          onClick={() => setIsAddGoalOpen(true)}
          className="rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white shadow-lg shadow-fuchsia-500/30 hover:opacity-90"
        >
          <Plus className="mr-2 h-4 w-4" />
          {t("goals.add")}
        </Button>
      </DashboardHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {goalsWithProgress.length === 0 ? (
          <div className="md:col-span-2 lg:col-span-3">
            <EmptyState title={t("goals.emptyTitle")} description={t("goals.emptyDesc")} icon={Target} />
            <div className="mt-4 flex justify-center">
              <Button
                onClick={() => setIsAddGoalOpen(true)}
                className="rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-600 px-6 text-white shadow-lg shadow-fuchsia-500/30 hover:opacity-90"
              >
                <Plus className="mr-2 h-4 w-4" />
                {t("goals.create")}
              </Button>
            </div>
          </div>
        ) : (
          goalsWithProgress.map((goal) => (
            <Card
              key={goal.id}
              className={`rounded-3xl border-border/60 bg-background/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                goal.status === "completed"
                  ? "shadow-lg shadow-emerald-500/10"
                  : goal.status === "overdue"
                    ? "shadow-lg shadow-rose-500/10"
                    : "shadow-lg shadow-fuchsia-500/5"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-black">{goal.name}</CardTitle>
                  {goal.status === "completed" && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                  )}
                  {goal.status === "overdue" && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                      <AlertTriangle className="h-5 w-5 text-white" />
                    </div>
                  )}
                  {goal.status === "active" && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-600 shadow-lg shadow-fuchsia-500/30">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                  )}
                </div>
                <CardDescription>
                  {t("goals.target")}: {formatCurrency(goal.targetAmount)} {t("goals.by")}{" "}
                  {new Date(goal.targetDate).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>
                      {t("goals.saved")}: {formatCurrency(goal.currentAmount)} {t("goals.of")}{" "}
                      {formatCurrency(goal.targetAmount)}
                    </span>
                    <span
                      className={`font-bold ${
                        goal.status === "completed"
                          ? "text-emerald-500"
                          : goal.status === "overdue"
                            ? "text-rose-500"
                            : "text-fuchsia-500"
                      }`}
                    >
                      {goal.progress}%
                    </span>
                  </div>
                  <Progress
                    value={goal.progress}
                    className="h-3 rounded-full bg-muted"
                    indicatorClassName={`rounded-full ${
                      goal.status === "completed"
                        ? "bg-gradient-to-r from-emerald-500 to-green-600"
                        : goal.status === "overdue"
                          ? "bg-gradient-to-r from-rose-500 to-red-600"
                          : "bg-gradient-to-r from-fuchsia-500 to-pink-600"
                    }`}
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="mr-1 h-4 w-4" />
                      {goal.daysRemaining > 0
                        ? `${goal.daysRemaining} ${t("goals.daysLeft")}`
                        : goal.daysRemaining === 0
                          ? t("goals.dueToday")
                          : `${Math.abs(goal.daysRemaining)} ${t("goals.daysOverdue")}`}
                    </div>
                    <div>
                      {formatCurrency(goal.targetAmount - goal.currentAmount)} {t("goals.toGo")}
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full text-rose-500 hover:bg-rose-500/10 hover:text-rose-600"
                  onClick={() => handleDeleteGoal(goal.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  {t("goals.delete")}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full hover:bg-fuchsia-500/10"
                  onClick={() => handleOpenContribute(goal.id)}
                  disabled={goal.status === "completed"}
                >
                  <PiggyBank className="mr-2 h-4 w-4 text-fuchsia-500" />
                  {t("goals.contribute")}
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>

      <AddGoalDialog open={isAddGoalOpen} onOpenChange={setIsAddGoalOpen} />
      <ContributeDialog
        open={isContributeOpen}
        onOpenChange={setIsContributeOpen}
        goalId={selectedGoalId}
        onGoalCompleted={(name) => setCelebration({ id: Date.now(), name })}
      />
      {celebration && (
        <GoalCelebration key={celebration.id} name={celebration.name} onDone={() => setCelebration(null)} />
      )}
    </DashboardShell>
  )
}

interface AddGoalDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function AddGoalDialog({ open, onOpenChange }: AddGoalDialogProps) {
  const [name, setName] = useState("")
  const [targetAmount, setTargetAmount] = useState("")
  const [targetDate, setTargetDate] = useState("")
  const [category, setCategory] = useState("")
  const [error, setError] = useState("")
  const { addGoal } = useGoals()
  const { t } = useLanguage()

  useEffect(() => {
    if (open) {
      setName("")
      setTargetAmount("")
      setTargetDate("")
      setCategory("")
      setError("")

      const sixMonthsFromNow = new Date()
      sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6)
      setTargetDate(sixMonthsFromNow.toISOString().split("T")[0])
    }
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name) {
      setError(t("goals.errName"))
      return
    }

    if (!targetAmount || Number.parseFloat(targetAmount) <= 0) {
      setError(t("goals.errAmount"))
      return
    }

    if (!targetDate) {
      setError(t("goals.errDate"))
      return
    }

    if (new Date(targetDate) < new Date()) {
      setError(t("goals.errFuture"))
      return
    }

    try {
      await addGoal({
        name,
        targetAmount: Number.parseFloat(targetAmount),
        currentAmount: 0,
        targetDate,
        category: category || "General",
      })

      toast({
        title: t("goals.created"),
        description: t("goals.createdDesc").replace("{name}", name),
      })

      onOpenChange(false)
    } catch (error) {
      setError(t("goals.errFailed"))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              {t("goals.dialogTitle")}{" "}
              <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                {t("goals.dialogHighlight")}
              </span>
            </DialogTitle>
            <DialogDescription>{t("goals.dialogDesc")}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-500">
                {error}
              </div>
            )}

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                {t("goals.name")}
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("goals.namePlaceholder")}
                className="col-span-3 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="targetAmount" className="text-right">
                {t("goals.targetAmount")}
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
                {t("goals.targetDate")}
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
                {t("goals.category")}
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" className="col-span-3 rounded-xl">
                  <SelectValue placeholder={t("goals.selectCategory")} />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {GOAL_CATEGORIES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {t(item.key)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white shadow-lg shadow-fuchsia-500/30 hover:opacity-90 sm:w-auto"
            >
              {t("goals.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface ContributeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  goalId: string | null
  onGoalCompleted?: (name: string) => void
}

function ContributeDialog({ open, onOpenChange, goalId, onGoalCompleted }: ContributeDialogProps) {
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const { goals, contributeToGoal } = useGoals()
  const { formatCurrency } = useCurrency()
  const { t } = useLanguage()

  useEffect(() => {
    if (open) {
      setAmount("")
      setError("")
    }
  }, [open])

  const selectedGoal = goals.find((g) => g.id === goalId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!goalId || !selectedGoal) {
      setError(t("goals.notFound"))
      return
    }

    if (!amount || Number.parseFloat(amount) <= 0) {
      setError(t("goals.errContribAmount"))
      return
    }

    const contributionAmount = Number.parseFloat(amount)
    const remainingAmount = selectedGoal.targetAmount - selectedGoal.currentAmount

    if (contributionAmount > remainingAmount) {
      setError(t("goals.errMax").replace("{max}", formatCurrency(remainingAmount)))
      return
    }

    try {
      await contributeToGoal(goalId, contributionAmount)

      if (contributionAmount >= remainingAmount) {
        onGoalCompleted?.(selectedGoal.name)
      }

      toast({
        title: t("goals.contributed"),
        description: t("goals.contributedDesc")
          .replace("{amount}", formatCurrency(contributionAmount))
          .replace("{name}", selectedGoal.name),
      })

      onOpenChange(false)
    } catch (error) {
      setError(t("goals.errContribFailed"))
    }
  }

  if (!selectedGoal) {
    return null
  }

  const remainingAmount = selectedGoal.targetAmount - selectedGoal.currentAmount

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              {t("goals.contributeTitle")}{" "}
              <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                {t("goals.contributeHighlight")}
              </span>
            </DialogTitle>
            <DialogDescription>{t("goals.contributeDesc").replace("{name}", selectedGoal.name)}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-500">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{t("goals.currentProgress")}</span>
                <span>
                  {formatCurrency(selectedGoal.currentAmount)} {t("goals.of")}{" "}
                  {formatCurrency(selectedGoal.targetAmount)}
                </span>
              </div>
              <Progress
                value={(selectedGoal.currentAmount / selectedGoal.targetAmount) * 100}
                className="h-3 rounded-full bg-muted"
                indicatorClassName="rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-600"
              />
              <div className="text-right text-sm text-muted-foreground">
                {formatCurrency(remainingAmount)} {t("goals.remaining")}
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                {t("goals.amount")}
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">₹</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  max={remainingAmount}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="rounded-xl"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white shadow-lg shadow-fuchsia-500/30 hover:opacity-90 sm:w-auto"
            >
              {t("goals.addContribution")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}