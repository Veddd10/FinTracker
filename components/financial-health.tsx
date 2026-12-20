"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useTransactions } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useGoals } from "@/lib/goals"
import { Button } from "@/components/ui/button"
import { Info, AlertTriangle, CheckCircle, TrendingUp, TrendingDown, HelpCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function FinancialHealth() {
  const { transactions } = useTransactions()
  const { budgets } = useBudgets()
  const { goals } = useGoals()
  const [healthScore, setHealthScore] = useState(0)
  const [savingsRate, setSavingsRate] = useState(0)
  const [budgetAdherence, setBudgetAdherence] = useState(0)
  const [goalProgress, setGoalProgress] = useState(0)
  const [expenseStability, setExpenseStability] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    calculateFinancialHealth()
  }, [transactions, budgets, goals])

  const calculateFinancialHealth = () => {
    setIsLoading(true)

    // Calculate savings rate
    let totalIncome = 0
    let totalExpense = 0
    let savingsRateScore = 0

    transactions.forEach((transaction) => {
      if (transaction.amount > 0) {
        totalIncome += transaction.amount
      } else {
        totalExpense += Math.abs(transaction.amount)
      }
    })

    if (totalIncome > 0) {
      const savingsAmount = totalIncome - totalExpense
      const calculatedSavingsRate = (savingsAmount / totalIncome) * 100
      savingsRateScore = Math.min(Math.max(calculatedSavingsRate * 2, 0), 100)
      setSavingsRate(Math.round(calculatedSavingsRate))
    } else {
      setSavingsRate(0)
    }

    // Calculate budget adherence
    let budgetAdherenceScore = 0
    if (budgets.length > 0) {
      const budgetsWithinLimit = budgets.filter((budget) => budget.spent <= budget.amount).length
      budgetAdherenceScore = (budgetsWithinLimit / budgets.length) * 100
      setBudgetAdherence(Math.round(budgetAdherenceScore))
    } else {
      setBudgetAdherence(0)
    }

    // Calculate goal progress
    let goalProgressScore = 0
    if (goals.length > 0) {
      let totalProgress = 0
      goals.forEach((goal) => {
        totalProgress += (goal.currentAmount / goal.targetAmount) * 100
      })
      goalProgressScore = totalProgress / goals.length
      setGoalProgress(Math.round(goalProgressScore))
    } else {
      setGoalProgress(0)
    }

    // Calculate expense stability (month-to-month variance)
    let expenseStabilityScore = 100 // Default to perfect stability
    if (transactions.length > 0) {
      const monthlyExpenses = new Map<string, number>()

      transactions.forEach((transaction) => {
        if (transaction.amount < 0) {
          const date = new Date(transaction.date)
          const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
          const currentAmount = monthlyExpenses.get(monthKey) || 0
          monthlyExpenses.set(monthKey, currentAmount + Math.abs(transaction.amount))
        }
      })

      const expenseValues = Array.from(monthlyExpenses.values())

      if (expenseValues.length > 1) {
        // Calculate coefficient of variation (standard deviation / mean)
        const mean = expenseValues.reduce((sum, value) => sum + value, 0) / expenseValues.length
        const variance = expenseValues.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / expenseValues.length
        const stdDev = Math.sqrt(variance)
        const cv = stdDev / mean

        // Convert to a score (lower variance is better)
        expenseStabilityScore = Math.max(100 - cv * 100, 0)
      }

      setExpenseStability(Math.round(expenseStabilityScore))
    } else {
      setExpenseStability(0)
    }

    // Calculate overall health score (weighted average)
    const weights = {
      savingsRate: 0.4,
      budgetAdherence: 0.3,
      goalProgress: 0.2,
      expenseStability: 0.1,
    }

    const overallScore =
      savingsRateScore * weights.savingsRate +
      budgetAdherenceScore * weights.budgetAdherence +
      goalProgressScore * weights.goalProgress +
      expenseStabilityScore * weights.expenseStability

    setHealthScore(Math.round(overallScore))
    setIsLoading(false)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500"
    if (score >= 60) return "bg-yellow-500"
    if (score >= 40) return "bg-orange-500"
    return "bg-red-500"
  }

  const getScoreText = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 40) return "Fair"
    return "Needs Improvement"
  }

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="h-5 w-5 text-green-500" />
    if (score >= 60) return <TrendingUp className="h-5 w-5 text-yellow-500" />
    if (score >= 40) return <AlertTriangle className="h-5 w-5 text-orange-500" />
    return <TrendingDown className="h-5 w-5 text-red-500" />
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Financial Health Score</CardTitle>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <HelpCircle className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>
                  Your financial health score is calculated based on savings rate, budget adherence, goal progress, and
                  expense stability.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <CardDescription>A comprehensive assessment of your financial well-being</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-4xl font-bold">{healthScore}</span>
            {getScoreIcon(healthScore)}
          </div>
          <span className="text-lg font-medium">{getScoreText(healthScore)}</span>
          <Progress value={healthScore} className="h-2 w-full" indicatorClassName={getScoreColor(healthScore)} />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-sm font-medium">Savings Rate</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                        <Info className="h-3 w-3" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Percentage of income saved after expenses</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <span className="text-sm font-medium">{savingsRate}%</span>
            </div>
            <Progress value={savingsRate} className="h-1.5" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-sm font-medium">Budget Adherence</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                        <Info className="h-3 w-3" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Percentage of budgets that are within limits</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <span className="text-sm font-medium">{budgetAdherence}%</span>
            </div>
            <Progress value={budgetAdherence} className="h-1.5" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-sm font-medium">Goal Progress</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                        <Info className="h-3 w-3" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Average progress towards your financial goals</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <span className="text-sm font-medium">{goalProgress}%</span>
            </div>
            <Progress value={goalProgress} className="h-1.5" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-sm font-medium">Expense Stability</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                        <Info className="h-3 w-3" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Consistency of your monthly expenses</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <span className="text-sm font-medium">{expenseStability}%</span>
            </div>
            <Progress value={expenseStability} className="h-1.5" />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="text-sm text-muted-foreground">
          <p>
            {healthScore >= 80
              ? "Your finances are in excellent shape! Keep up the good work."
              : healthScore >= 60
                ? "You're doing well, but there's room for improvement in some areas."
                : healthScore >= 40
                  ? "Consider focusing on improving your savings rate and budget adherence."
                  : "It's recommended to review your spending habits and create a budget plan."}
          </p>
        </div>
      </CardFooter>
    </Card>
  )
}
