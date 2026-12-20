"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  TrendingDown,
  Calculator,
  AlertTriangle,
  DollarSign,
  Wallet,
  PieChart as PieChartIcon,
  Table as TableIcon,
  BarChart3,
} from "lucide-react"

interface YearlyRow {
  year: number
  startingBalance: number
  totalWithdrawn: number
  endingBalance: number
  returns: number
}

interface SWPResult {
  initialInvestment: number
  monthlyWithdrawal: number
  expectedReturn: number
  withdrawalPeriod: number
  totalWithdrawal: number
  remainingAmount: number
  yearlyBreakdown: YearlyRow[]
}

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

const tooltipStyle = {
  borderRadius: "12px",
  backgroundColor: "rgba(15,23,42,0.9)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
}

// Fallback values, used only when a field is left empty
const DEFAULTS = {
  initialInvestment: 1000000,
  monthlyWithdrawal: 8000,
  expectedReturn: 12,
  withdrawalPeriod: 15,
}

// Returns the fallback when the input is empty, so a typed 0 is still respected
const valueOrDefault = (input: string, fallback: number) => (input.trim() === "" ? fallback : Number(input))

export function SWPCalculator() {
  // Inputs start empty so the placeholder text shows
  const [initialInvestment, setInitialInvestment] = useState<string>("")
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState<string>("")
  const [expectedReturn, setExpectedReturn] = useState<string>("")
  const [withdrawalPeriod, setWithdrawalPeriod] = useState<string>("")
  const [showBreakdown, setShowBreakdown] = useState<boolean>(true)
  const [result, setResult] = useState<SWPResult | null>(null)
  const [error, setError] = useState<string>("")

  // Runs only when the user presses "Calculate SWP"
  const calculateSWP = () => {
    const P = valueOrDefault(initialInvestment, DEFAULTS.initialInvestment)
    const W = valueOrDefault(monthlyWithdrawal, DEFAULTS.monthlyWithdrawal)
    const annualReturn = valueOrDefault(expectedReturn, DEFAULTS.expectedReturn)
    const years = valueOrDefault(withdrawalPeriod, DEFAULTS.withdrawalPeriod)
    const r = annualReturn / 100 / 12

    if (P <= 0 || W <= 0 || years <= 0 || annualReturn < 0) {
      setResult(null)
      setError("Please enter valid positive numbers (the return can be 0 or more).")
      return
    }

    setError("")

    let balance = P
    let totalWithdrawal = 0
    const yearlyBreakdown: YearlyRow[] = []

    for (let year = 1; year <= years; year++) {
      const startingBalance = balance
      let yearlyWithdrawal = 0
      let yearlyReturns = 0

      for (let month = 1; month <= 12; month++) {
        if (balance <= 0) break

        // Calculate monthly return
        const monthlyReturn = balance * r
        yearlyReturns += monthlyReturn

        // Add return to balance
        balance += monthlyReturn

        // Withdraw monthly amount
        const withdrawal = Math.min(W, balance)
        balance -= withdrawal
        yearlyWithdrawal += withdrawal
        totalWithdrawal += withdrawal
      }

      yearlyBreakdown.push({
        year,
        startingBalance,
        totalWithdrawn: yearlyWithdrawal,
        endingBalance: Math.max(0, balance),
        returns: yearlyReturns,
      })

      if (balance <= 0) break
    }

    setResult({
      initialInvestment: P,
      monthlyWithdrawal: W,
      expectedReturn: annualReturn,
      withdrawalPeriod: years,
      totalWithdrawal,
      remainingAmount: Math.max(0, balance),
      yearlyBreakdown,
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const chartData = result
    ? result.yearlyBreakdown.map((item) => ({
        year: `Year ${item.year}`,
        balance: item.endingBalance,
        cumulativeWithdrawn: result.yearlyBreakdown
          .slice(0, item.year)
          .reduce((sum, y) => sum + y.totalWithdrawn, 0),
      }))
    : []

  const pieData = result
    ? [
        { name: "Total Withdrawn", value: result.totalWithdrawal, color: "#f43f5e" },
        { name: "Remaining Corpus", value: result.remainingAmount, color: "#10b981" },
      ].filter((item) => item.value > 0)
    : []

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <TrendingDown className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-black tracking-tight">
          SWP{" "}
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">Calculator</span>
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Input Section */}
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-xl font-black">Withdrawal Details</CardTitle>
            <CardDescription>Calculate your retirement withdrawal strategy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="initialInvestment">Initial Investment (₹)</Label>
              <Input
                id="initialInvestment"
                type="number"
                className="rounded-xl"
                placeholder="Enter initial investment"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthlyWithdrawal">Monthly Withdrawal (₹)</Label>
              <Input
                id="monthlyWithdrawal"
                type="number"
                className="rounded-xl"
                placeholder="Enter monthly withdrawal"
                value={monthlyWithdrawal}
                onChange={(e) => setMonthlyWithdrawal(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectedReturn">Expected Annual Return (%)</Label>
              <Input
                id="expectedReturn"
                type="number"
                step="0.1"
                className="rounded-xl"
                placeholder="Enter expected return rate"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="withdrawalPeriod">Withdrawal Period (Years)</Label>
              <Input
                id="withdrawalPeriod"
                type="number"
                className="rounded-xl"
                placeholder="Enter number of years"
                value={withdrawalPeriod}
                onChange={(e) => setWithdrawalPeriod(e.target.value)}
              />
            </div>

            {/* Yearly breakdown option */}
            <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/50 p-3">
              <div>
                <Label htmlFor="showBreakdown">Show Yearly Breakdown</Label>
                <p className="text-xs text-muted-foreground">Year-by-year table of your withdrawal plan</p>
              </div>
              <Switch id="showBreakdown" checked={showBreakdown} onCheckedChange={setShowBreakdown} />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-500">
                {error}
              </div>
            )}

            <Button
              onClick={calculateSWP}
              className="w-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              <Calculator className="mr-2 h-4 w-4" />
              Calculate SWP
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        {result && (
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-black">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                  <Wallet className="h-4 w-4 text-white" />
                </div>
                SWP Results
              </CardTitle>
              <CardDescription>Your withdrawal plan summary</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                      <DollarSign className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">Monthly Withdrawal</span>
                  </div>
                  <span className="text-lg font-black text-violet-600 dark:text-violet-300">
                    {formatCurrency(result.monthlyWithdrawal)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                      <TrendingDown className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">Total Withdrawal</span>
                  </div>
                  <span className="text-lg font-black text-rose-600 dark:text-rose-300">
                    {formatCurrency(result.totalWithdrawal)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                      <Wallet className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">Remaining Amount</span>
                  </div>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-300">
                    {formatCurrency(result.remainingAmount)}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
                <h4 className="mb-2 font-semibold">Plan Summary</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Initial Investment:</span>
                    <span>{formatCurrency(result.initialInvestment)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Expected Return:</span>
                    <span>{result.expectedReturn}% per annum</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Withdrawal Period:</span>
                    <span>{result.withdrawalPeriod} years</span>
                  </div>
                </div>
              </div>

              {result.remainingAmount <= 0 && (
                <div className="flex items-center gap-2 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-3">
                  <AlertTriangle className="h-4 w-4 text-rose-500" />
                  <span className="text-sm font-medium text-rose-500">
                    Warning: Your corpus may get exhausted before the planned period
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Charts and Analysis */}
      {result && (
        <>
          {/* Balance chart */}
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-violet-500" />
                Portfolio Balance Over Time
              </CardTitle>
              <CardDescription>Track how your balance changes with withdrawals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="swpBalanceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.6} />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`} />
                    <Tooltip
                      formatter={(value) => [formatCurrency(Number(value)), ""]}
                      labelFormatter={(label) => String(label)}
                      contentStyle={tooltipStyle}
                    />
                    <Area
                      type="monotone"
                      dataKey="balance"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      fill="url(#swpBalanceGradient)"
                      name="Remaining Balance"
                    />
                    <Line
                      type="monotone"
                      dataKey="cumulativeWithdrawn"
                      stroke="#10b981"
                      strokeWidth={3}
                      name="Cumulative Withdrawn"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Withdrawal allocation and (optional) yearly breakdown */}
          <div className={`grid gap-6 ${showBreakdown ? "lg:grid-cols-2" : ""}`}>
            <Card className={glassCard}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-cyan-500" />
                  Withdrawal Allocation
                </CardTitle>
                <CardDescription>Total withdrawn vs remaining corpus</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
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
                        label={({ percent }) => `${((percent ?? 0) * 100).toFixed(0)}%`}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {showBreakdown && (
              <Card className={glassCard}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TableIcon className="h-5 w-5 text-violet-500" />
                    Year-wise Breakdown
                  </CardTitle>
                  <CardDescription>How your corpus moves each year</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="max-h-80 overflow-auto rounded-2xl border border-border/60">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="font-bold">Year</TableHead>
                          <TableHead className="whitespace-nowrap font-bold">Starting Balance</TableHead>
                          <TableHead className="font-bold">Withdrawn</TableHead>
                          <TableHead className="font-bold">Returns</TableHead>
                          <TableHead className="whitespace-nowrap font-bold">Ending Balance</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {result.yearlyBreakdown.map((item) => (
                          <TableRow key={item.year} className="transition-colors hover:bg-violet-500/5">
                            <TableCell>
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-500/10 text-xs font-bold text-violet-600 dark:text-violet-300">
                                {item.year}
                              </span>
                            </TableCell>
                            <TableCell className="whitespace-nowrap">{formatCurrency(item.startingBalance)}</TableCell>
                            <TableCell className="whitespace-nowrap font-bold text-rose-500">
                              {formatCurrency(item.totalWithdrawn)}
                            </TableCell>
                            <TableCell className="whitespace-nowrap font-bold text-emerald-600 dark:text-emerald-300">
                              {formatCurrency(item.returns)}
                            </TableCell>
                            <TableCell className="whitespace-nowrap font-medium">
                              {item.endingBalance > 0 ? (
                                formatCurrency(item.endingBalance)
                              ) : (
                                <Badge className="rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white">
                                  Exhausted
                                </Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </>
      )}
    </div>
  )
}