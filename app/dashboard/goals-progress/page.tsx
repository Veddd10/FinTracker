"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import { Target, CheckCircle, Clock, AlertTriangle, DollarSign } from "lucide-react"
import { useGoals } from "@/lib/goals"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"

export default function GoalsProgressPage() {
  const { goals } = useGoals()
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [timeRange, setTimeRange] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  // Calculate goal progress
  const goalsWithProgress = goals.map((goal) => {
    const now = new Date()
    const targetDate = new Date(goal.targetDate)
    const startDate = new Date(goal.createdAt || now)

    // Calculate time progress
    const totalDays = Math.max(1, Math.ceil((targetDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)))
    const elapsedDays = Math.max(0, Math.ceil((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)))
    const remainingDays = Math.max(0, Math.ceil((targetDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
    const timeProgress = Math.min(100, (elapsedDays / totalDays) * 100)

    // Calculate financial progress
    const currentAmount = goal.currentAmount || 0
    const targetAmount = goal.targetAmount
    const amountProgress = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0

    // Calculate required monthly savings
    const remainingAmount = Math.max(0, targetAmount - currentAmount)
    const remainingMonths = Math.max(1, remainingDays / 30)
    const requiredMonthlySavings = remainingAmount / remainingMonths

    // Determine status
    let status: "completed" | "on-track" | "at-risk" | "urgent" | "overdue"
    if (amountProgress >= 100) {
      status = "completed"
    } else if (now > targetDate) {
      status = "overdue"
    } else if (amountProgress >= timeProgress - 10) {
      status = "on-track"
    } else if (remainingDays <= 30) {
      status = "urgent"
    } else {
      status = "at-risk"
    }

    return {
      ...goal,
      timeProgress,
      amountProgress: Math.min(amountProgress, 100),
      remainingDays,
      remainingAmount,
      requiredMonthlySavings,
      status,
      isOverdue: now > targetDate,
      daysUntilTarget: remainingDays,
    }
  })

  // Filter goals
  const filteredGoals = goalsWithProgress.filter((goal) => {
    if (statusFilter !== "all" && goal.status !== statusFilter) return false

    if (timeRange !== "all") {
      const now = new Date()
      const targetDate = new Date(goal.targetDate)
      const monthsUntilTarget = (targetDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30)

      switch (timeRange) {
        case "1month":
          return monthsUntilTarget <= 1
        case "3months":
          return monthsUntilTarget <= 3
        case "6months":
          return monthsUntilTarget <= 6
        case "1year":
          return monthsUntilTarget <= 12
        default:
          return true
      }
    }

    return true
  })

  // Calculate summary metrics
  const totalGoals = goals.length
  const completedGoals = goalsWithProgress.filter((g) => g.status === "completed").length
  const onTrackGoals = goalsWithProgress.filter((g) => g.status === "on-track").length
  const atRiskGoals = goalsWithProgress.filter((g) => g.status === "at-risk" || g.status === "urgent").length
  const overdueGoals = goalsWithProgress.filter((g) => g.status === "overdue").length

  const totalTargetAmount = goals.reduce((sum, g) => sum + g.targetAmount, 0)
  const totalCurrentAmount = goals.reduce((sum, g) => sum + (g.currentAmount || 0), 0)
  const totalProgress = totalTargetAmount > 0 ? (totalCurrentAmount / totalTargetAmount) * 100 : 0

  // Timeline data for chart
  const timelineData = goalsWithProgress
    .filter((g) => g.status !== "completed")
    .sort((a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime())
    .slice(0, 10)
    .map((goal) => ({
      name: goal.name.length > 15 ? goal.name.substring(0, 15) + "..." : goal.name,
      target: goal.targetAmount,
      current: goal.currentAmount || 0,
      progress: goal.amountProgress,
      daysLeft: goal.remainingDays,
    }))

  // Monthly progress data
  const monthlyProgressData = Array.from({ length: 12 }, (_, i) => {
    const month = new Date()
    month.setMonth(month.getMonth() - (11 - i))

    const monthGoals = goalsWithProgress.filter((g) => {
      const created = new Date(g.createdAt || new Date())
      return created <= month
    })

    const monthlyTarget = monthGoals.reduce((sum, g) => sum + g.targetAmount, 0)
    const monthlyProgress = monthGoals.reduce((sum, g) => sum + (g.currentAmount || 0), 0)

    return {
      month: month.toLocaleDateString("en-US", { month: "short" }),
      target: monthlyTarget,
      progress: monthlyProgress,
      percentage: monthlyTarget > 0 ? (monthlyProgress / monthlyTarget) * 100 : 0,
    }
  })

  const chartConfig = {
    target: { label: "Target", color: "hsl(var(--chart-1))" },
    current: { label: "Current", color: "hsl(var(--chart-2))" },
    progress: { label: "Progress", color: "hsl(var(--chart-3))" },
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Goals Progress</h1>
          <p className="text-muted-foreground">
            Track your financial goals and monitor progress towards achieving them
          </p>
        </div>
        <div className="flex space-x-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="on-track">On Track</SelectItem>
              <SelectItem value="at-risk">At Risk</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Goals</SelectItem>
              <SelectItem value="1month">Due in 1M</SelectItem>
              <SelectItem value="3months">Due in 3M</SelectItem>
              <SelectItem value="6months">Due in 6M</SelectItem>
              <SelectItem value="1year">Due in 1Y</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalGoals}</div>
            <div className="text-xs text-muted-foreground">
              {completedGoals} completed ({totalGoals > 0 ? ((completedGoals / totalGoals) * 100).toFixed(1) : 0}%)
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Progress</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProgress.toFixed(1)}%</div>
            <div className="text-xs text-muted-foreground">
              {formatCurrency(totalCurrentAmount)} of {formatCurrency(totalTargetAmount)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Track</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{onTrackGoals}</div>
            <div className="text-xs text-muted-foreground">goals progressing well</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Need Attention</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{atRiskGoals + overdueGoals}</div>
            <div className="text-xs text-muted-foreground">
              {overdueGoals} overdue, {atRiskGoals} at risk
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="individual">Individual Goals</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Goals Progress Overview</CardTitle>
                <CardDescription>Progress towards target amounts by goal</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={timelineData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="target" fill="var(--color-target)" name="Target" />
                      <Bar dataKey="current" fill="var(--color-current)" name="Current" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Progress Trend</CardTitle>
                <CardDescription>Overall goal progress over the last 12 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyProgressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="progress"
                        stroke="var(--color-progress)"
                        fill="var(--color-progress)"
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="individual" className="space-y-4">
          <div className="grid gap-4">
            {filteredGoals.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <span>{goal.name}</span>
                      <Badge
                        variant={
                          goal.status === "completed"
                            ? "default"
                            : goal.status === "on-track"
                              ? "secondary"
                              : goal.status === "overdue"
                                ? "destructive"
                                : "outline"
                        }
                      >
                        {goal.status === "completed"
                          ? "Completed"
                          : goal.status === "on-track"
                            ? "On Track"
                            : goal.status === "at-risk"
                              ? "At Risk"
                              : goal.status === "urgent"
                                ? "Urgent"
                                : "Overdue"}
                      </Badge>
                    </CardTitle>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{goal.amountProgress.toFixed(1)}%</div>
                      <div className="text-sm text-muted-foreground">complete</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Progress value={goal.amountProgress} className="h-3" />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Target</div>
                        <div className="font-medium">{formatCurrency(goal.targetAmount)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Current</div>
                        <div className="font-medium">{formatCurrency(goal.currentAmount || 0)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Remaining</div>
                        <div className="font-medium">{formatCurrency(goal.remainingAmount)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Target Date</div>
                        <div className="font-medium">{new Date(goal.targetDate).toLocaleDateString()}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {goal.remainingDays > 0
                            ? `${goal.remainingDays} days remaining`
                            : goal.isOverdue
                              ? `${Math.abs(goal.remainingDays)} days overdue`
                              : "Due today"}
                        </span>
                      </div>
                      <div className="text-muted-foreground">
                        Need {formatCurrency(goal.requiredMonthlySavings)}/month
                      </div>
                    </div>

                    {goal.status === "urgent" && (
                      <div className="p-3 bg-orange-50 dark:bg-orange-950 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4 text-orange-600" />
                          <span className="text-sm font-medium text-orange-800 dark:text-orange-200">
                            Goal due within 30 days - increase savings to{" "}
                            {formatCurrency(goal.requiredMonthlySavings * 2)}/month
                          </span>
                        </div>
                      </div>
                    )}

                    {goal.status === "overdue" && (
                      <div className="p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          <span className="text-sm font-medium text-red-800 dark:text-red-200">
                            Goal is overdue - consider revising target date or increasing contributions
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Goals Timeline</CardTitle>
              <CardDescription>Upcoming goal deadlines and progress status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {goalsWithProgress
                  .filter((g) => g.status !== "completed")
                  .sort((a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime())
                  .map((goal, index) => (
                    <div key={goal.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <div className="flex-shrink-0">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            goal.status === "on-track"
                              ? "bg-green-500"
                              : goal.status === "at-risk"
                                ? "bg-yellow-500"
                                : goal.status === "urgent"
                                  ? "bg-orange-500"
                                  : "bg-red-500"
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium truncate">{goal.name}</h4>
                          <Badge variant="outline">
                            {goal.remainingDays > 0
                              ? `${goal.remainingDays}d left`
                              : goal.isOverdue
                                ? `${Math.abs(goal.remainingDays)}d overdue`
                                : "Due today"}
                          </Badge>
                        </div>
                        <div className="mt-1">
                          <Progress value={goal.amountProgress} className="h-2" />
                        </div>
                        <div className="flex items-center justify-between mt-2 text-sm text-muted-foreground">
                          <span>
                            {formatCurrency(goal.currentAmount || 0)} / {formatCurrency(goal.targetAmount)}
                          </span>
                          <span>{goal.amountProgress.toFixed(1)}% complete</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Goal Insights</CardTitle>
                <CardDescription>Analysis of your goal achievement patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-100">Overall Performance</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                      You've completed {completedGoals} out of {totalGoals} goals (
                      {totalGoals > 0 ? ((completedGoals / totalGoals) * 100).toFixed(1) : 0}% success rate). Your total
                      progress across all active goals is {totalProgress.toFixed(1)}%.
                    </p>
                  </div>

                  {atRiskGoals > 0 && (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                      <h4 className="font-medium text-yellow-900 dark:text-yellow-100">Goals at Risk</h4>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                        {atRiskGoals} goal(s) are behind schedule. Consider increasing your monthly contributions or
                        adjusting target dates.
                      </p>
                    </div>
                  )}

                  {overdueGoals > 0 && (
                    <div className="p-4 bg-red-50 dark:bg-red-950 rounded-lg">
                      <h4 className="font-medium text-red-900 dark:text-red-100">Overdue Goals</h4>
                      <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                        {overdueGoals} goal(s) have passed their target date. Review and update these goals with
                        realistic timelines.
                      </p>
                    </div>
                  )}

                  {onTrackGoals === totalGoals - completedGoals && totalGoals > completedGoals && (
                    <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                      <h4 className="font-medium text-green-900 dark:text-green-100">Excellent Progress!</h4>
                      <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                        All your active goals are on track. Keep up the great work with your savings discipline!
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>Personalized suggestions to achieve your goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {goalsWithProgress
                    .filter((g) => g.status === "urgent" || g.status === "at-risk")
                    .slice(0, 3)
                    .map((goal) => (
                      <div key={goal.id} className="p-3 border border-orange-200 dark:border-orange-800 rounded-lg">
                        <div className="font-medium text-orange-900 dark:text-orange-100">
                          Boost savings for "{goal.name}"
                        </div>
                        <div className="text-sm text-orange-700 dark:text-orange-300">
                          Increase monthly contribution to {formatCurrency(goal.requiredMonthlySavings * 1.5)} to get
                          back on track
                        </div>
                      </div>
                    ))}

                  {overdueGoals > 0 && (
                    <div className="p-3 border border-red-200 dark:border-red-800 rounded-lg">
                      <div className="font-medium text-red-900 dark:text-red-100">Review overdue goals</div>
                      <div className="text-sm text-red-700 dark:text-red-300">
                        Update target dates for {overdueGoals} overdue goal(s) to maintain motivation and realistic
                        expectations.
                      </div>
                    </div>
                  )}

                  {totalProgress > 80 && (
                    <div className="p-3 border border-green-200 dark:border-green-800 rounded-lg">
                      <div className="font-medium text-green-900 dark:text-green-100">Consider new goals</div>
                      <div className="text-sm text-green-700 dark:text-green-300">
                        You're doing great! Consider setting new financial goals to continue building wealth.
                      </div>
                    </div>
                  )}

                  {goalsWithProgress.filter((g) => g.status === "on-track").length === 0 && totalGoals > 0 && (
                    <div className="p-3 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <div className="font-medium text-blue-900 dark:text-blue-100">Optimize your strategy</div>
                      <div className="text-sm text-blue-700 dark:text-blue-300">
                        Consider automating your savings or setting up recurring transfers to stay consistent with your
                        goals.
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
