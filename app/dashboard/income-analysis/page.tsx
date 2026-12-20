"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { DashboardShell } from "@/components/dashboard-shell"
import { useAuth } from "@/lib/auth"
import { useTransactions, type Transaction } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { useLanguage } from "@/lib/language-context"
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from "recharts"
import { TrendingUp, DollarSign, Calendar, Target, PieChart as PieChartIcon, Activity, BarChart3 } from "lucide-react"

const COLORS = ["#22c55e", "#3b82f6", "#eab308", "#f97316", "#8b5cf6", "#06b6d4", "#84cc16", "#f59e0b"]

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-emerald-500/5 backdrop-blur-md"

const tooltipStyle = {
  borderRadius: "12px",
  backgroundColor: "rgba(15,23,42,0.9)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
}

// Income = saved as type "income", or a positive amount
const isIncome = (t: Transaction): boolean => {
  if (t.type === "income") return true
  if (t.type === "expense") return false
  return t.amount > 0
}

// Use the transaction's date, then createdAt, and fall back to now so no income is dropped
const getTransactionDate = (t: Transaction): Date => {
  const raw = t.date || t.createdAt
  const parsed = raw ? new Date(raw) : new Date()
  return isNaN(parsed.getTime()) ? new Date() : parsed
}

const DAYS_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

// A simple on/off option row, like the spending page
function OptionToggle({
  id,
  title,
  description,
  checked,
  onChange,
}: {
  id: string
  title: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/70 p-4 backdrop-blur-md">
      <div>
        <Label htmlFor={id} className="font-semibold">
          {title}
        </Label>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  )
}

export default function IncomeAnalysisPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("6")
  const [showTrends, setShowTrends] = useState(true)
  const [showDaily, setShowDaily] = useState(true)
  const { user, isLoading: authLoading } = useAuth()
  const { transactions, isLoading: transactionsLoading } = useTransactions()
  const { formatCurrency } = useCurrency()
  const { language, t } = useLanguage()
  const router = useRouter()

  // Month names follow the chosen language; English keeps its original format
  const locale = language === "hi" ? "hi-IN" : "en-US"

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  const filteredIncome = useMemo(() => {
    const months = Number.parseInt(selectedPeriod)
    const cutoffDate = new Date()
    cutoffDate.setMonth(cutoffDate.getMonth() - months)

    return transactions
      .filter((t) => isIncome(t))
      .map((t) => ({
        ...t,
        // Use a positive amount for income, even if it was saved as negative
        earned: Math.abs(t.amount),
        parsedDate: getTransactionDate(t),
      }))
      .filter((t) => t.parsedDate >= cutoffDate)
  }, [transactions, selectedPeriod])

  const incomeByCategory = useMemo(() => {
    const categoryData: Record<string, number> = {}

    filteredIncome.forEach((t) => {
      const category = t.category || "Income"
      categoryData[category] = (categoryData[category] || 0) + t.earned
    })

    return Object.entries(categoryData)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [filteredIncome])

  const monthlyIncome = useMemo(() => {
    const monthlyData: Record<string, number> = {}

    filteredIncome.forEach((t) => {
      const date = t.parsedDate
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + t.earned
    })

    return Object.entries(monthlyData)
      .map(([monthKey, amount]) => ({
        month: new Date(monthKey + "-01").toLocaleDateString(locale, {
          month: "short",
          year: "numeric",
        }),
        amount,
        monthKey,
      }))
      .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
  }, [filteredIncome, locale])

  const dailyIncome = useMemo(() => {
    const dailyData: Record<string, number> = {}

    filteredIncome.forEach((t) => {
      const dayName = t.parsedDate.toLocaleDateString("en-US", { weekday: "long" })
      dailyData[dayName] = (dailyData[dayName] || 0) + t.earned
    })

    return DAYS_ORDER.map((day) => ({
      day,
      label: t(`inc.day.${day}`),
      amount: dailyData[day] || 0,
    }))
  }, [filteredIncome, t])

  const summaryStats = useMemo(() => {
    const totalIncome = filteredIncome.reduce((sum, t) => sum + t.earned, 0)
    const averageTransaction = filteredIncome.length > 0 ? totalIncome / filteredIncome.length : 0
    const averageMonthly = monthlyIncome.length > 0 ? totalIncome / monthlyIncome.length : 0
    const largestIncome = Math.max(...filteredIncome.map((t) => t.earned), 0)

    return {
      totalIncome,
      averageTransaction,
      averageMonthly,
      largestIncome,
    }
  }, [filteredIncome, monthlyIncome])

  if (authLoading || transactionsLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-2xl border border-border/60 bg-background/70 px-6 py-4 font-semibold shadow-lg shadow-emerald-500/10 backdrop-blur-md">
          <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
            {t("inc.loading")}
          </span>
        </div>
      </div>
    )
  }

  if (!user) return null

  const emptyText = t("inc.empty")

  const summaryCards = [
    {
      title: t("inc.totalIncome"),
      value: formatCurrency(summaryStats.totalIncome),
      icon: DollarSign,
      gradient: "from-emerald-500 to-green-600",
      glow: "shadow-emerald-500/30",
    },
    {
      title: t("inc.average"),
      value: formatCurrency(summaryStats.averageTransaction),
      icon: TrendingUp,
      gradient: "from-cyan-500 to-blue-600",
      glow: "shadow-cyan-500/30",
    },
    {
      title: t("inc.monthlyAvg"),
      value: formatCurrency(summaryStats.averageMonthly),
      icon: Calendar,
      gradient: "from-violet-500 to-fuchsia-600",
      glow: "shadow-violet-500/30",
    },
    {
      title: t("inc.largest"),
      value: formatCurrency(summaryStats.largestIncome),
      icon: Target,
      gradient: "from-amber-400 to-orange-500",
      glow: "shadow-amber-500/30",
    },
  ]

  return (
    <DashboardShell>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            {t("inc.title")}{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              {t("inc.titleHighlight")}
            </span>
          </h1>
          <p className="text-muted-foreground">{t("inc.desc")}</p>
        </div>

        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-[180px] rounded-full bg-background/70 backdrop-blur-md">
            <SelectValue placeholder={t("inc.selectPeriod")} />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="3">{t("inc.period3")}</SelectItem>
            <SelectItem value="6">{t("inc.period6")}</SelectItem>
            <SelectItem value="12">{t("inc.period12")}</SelectItem>
            <SelectItem value="24">{t("inc.period24")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {summaryCards.map((item) => {
          const Icon = item.icon
          return (
            <Card
              key={item.title}
              className={`${glassCard} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg ${item.glow}`}
                >
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black">{item.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Chart options */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <OptionToggle
          id="showTrends"
          title={t("inc.tabTrends")}
          description={t("inc.trendsDesc")}
          checked={showTrends}
          onChange={setShowTrends}
        />
        <OptionToggle
          id="showDaily"
          title={t("inc.tabPatterns")}
          description={t("inc.patternsDesc")}
          checked={showDaily}
          onChange={setShowDaily}
        />
      </div>

      {/* Category chart (always shown) and daily patterns side by side */}
      <div className={`mt-6 grid gap-6 ${showDaily ? "lg:grid-cols-2" : ""}`}>
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                <PieChartIcon className="h-4 w-4 text-white" />
              </div>
              {t("inc.tabCategory")}
            </CardTitle>
            <CardDescription>{t("inc.categoryDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            {incomeByCategory.length === 0 ? (
              <p className="py-16 text-center text-sm text-muted-foreground">{emptyText}</p>
            ) : (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={incomeByCategory}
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
                      {incomeByCategory.map((_, index) => (
                        <Cell key={`cat-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: "12px" }} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        {showDaily && (
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/30">
                  <BarChart3 className="h-4 w-4 text-white" />
                </div>
                {t("inc.tabPatterns")}
              </CardTitle>
              <CardDescription>{t("inc.patternsChartDesc")}</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredIncome.length === 0 ? (
                <p className="py-16 text-center text-sm text-muted-foreground">{emptyText}</p>
              ) : (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dailyIncome}>
                      <defs>
                        <linearGradient id="incomeBarGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#34d399" />
                          <stop offset="100%" stopColor="#059669" />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                      <XAxis dataKey="label" />
                      <YAxis />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
                      <Bar dataKey="amount" fill="url(#incomeBarGradient)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Monthly trends (optional, full width) */}
      {showTrends && (
        <Card className={`mt-6 ${glassCard}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/30">
                <Activity className="h-4 w-4 text-white" />
              </div>
              {t("inc.tabTrends")}
            </CardTitle>
            <CardDescription>{t("inc.trendsChartDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            {monthlyIncome.length === 0 ? (
              <p className="py-16 text-center text-sm text-muted-foreground">{emptyText}</p>
            ) : (
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyIncome}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#10b981" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </DashboardShell>
  )
}