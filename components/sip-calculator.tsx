"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Calculator, PieChartIcon, BarChart3, Table as TableIcon } from "lucide-react"

interface SIPResult {
  monthlyInvestment: number
  totalInvestment: number
  maturityValue: number
  wealthGained: number
  wealthGainedPercentage: number
}

interface YearlyBreakdown {
  year: number
  totalInvested: number
  portfolioValue: number
  returns: number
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
  monthlyAmount: 5000,
  annualReturn: 12,
  timePeriod: 10,
  stepUpPercentage: 10,
}

export function SIPCalculator() {
  // Inputs start empty so the placeholder text shows
  const [monthlyAmount, setMonthlyAmount] = useState<string>("")
  const [annualReturn, setAnnualReturn] = useState<string>("")
  const [timePeriod, setTimePeriod] = useState<string>("")
  const [stepUpPercentage, setStepUpPercentage] = useState<string>("")
  const [isStepUp, setIsStepUp] = useState<boolean>(false)
  const [result, setResult] = useState<SIPResult | null>(null)
  const [yearlyData, setYearlyData] = useState<YearlyBreakdown[]>([])

  // Runs only when the user presses "Calculate SIP Returns"
  const calculateSIP = () => {
    // Use the typed value if present, otherwise the default
    const monthly = Number(monthlyAmount) || DEFAULTS.monthlyAmount
    const returnRate = Number(annualReturn) || DEFAULTS.annualReturn
    const years = Number(timePeriod) || DEFAULTS.timePeriod
    const stepUp = Number(stepUpPercentage) || DEFAULTS.stepUpPercentage

    const monthlyRate = returnRate / 100 / 12
    const totalMonths = years * 12
    let totalInvestment = 0
    let maturityValue = 0
    let currentMonthlyAmount = monthly
    const yearlyBreakdown: YearlyBreakdown[] = []

    if (isStepUp) {
      // Step-up SIP calculation
      let currentValue = 0

      for (let year = 1; year <= years; year++) {
        for (let month = 1; month <= 12; month++) {
          totalInvestment += currentMonthlyAmount
          // Calculate compound growth
          currentValue = (currentValue + currentMonthlyAmount) * (1 + monthlyRate)
        }

        yearlyBreakdown.push({
          year,
          totalInvested: totalInvestment,
          portfolioValue: currentValue,
          returns: currentValue - totalInvestment,
        })

        // Increase monthly amount for next year
        if (year < years) {
          currentMonthlyAmount = currentMonthlyAmount * (1 + stepUp / 100)
        }
      }

      maturityValue = currentValue
    } else {
      // Regular SIP calculation
      totalInvestment = monthly * totalMonths
      maturityValue = monthly * (((1 + monthlyRate) ** totalMonths - 1) / monthlyRate) * (1 + monthlyRate)

      // Generate yearly breakdown for regular SIP
      for (let year = 1; year <= years; year++) {
        const monthsCompleted = year * 12
        const investedTillYear = monthly * monthsCompleted
        const valueTillYear = monthly * (((1 + monthlyRate) ** monthsCompleted - 1) / monthlyRate) * (1 + monthlyRate)

        yearlyBreakdown.push({
          year,
          totalInvested: investedTillYear,
          portfolioValue: valueTillYear,
          returns: valueTillYear - investedTillYear,
        })
      }
    }

    const wealthGained = maturityValue - totalInvestment
    const wealthGainedPercentage = (wealthGained / totalInvestment) * 100

    setResult({
      monthlyInvestment: monthly,
      totalInvestment,
      maturityValue,
      wealthGained,
      wealthGainedPercentage,
    })

    setYearlyData(yearlyBreakdown)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const pieData = result
    ? [
        { name: "Total Investment", value: result.totalInvestment, color: "#8b5cf6" },
        { name: "Wealth Gained", value: result.wealthGained, color: "#10b981" },
      ]
    : []

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <Calculator className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-black tracking-tight">
          SIP{" "}
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">Calculator</span>
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Input Form */}
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-xl font-black">Investment Details</CardTitle>
            <CardDescription>Calculate your mutual fund SIP returns with step-up option</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="monthlyAmount">Monthly Investment Amount</Label>
              <Input
                id="monthlyAmount"
                type="number"
                className="rounded-xl"
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(e.target.value)}
                placeholder="Enter monthly SIP amount"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="annualReturn">Expected Annual Return (%)</Label>
              <Input
                id="annualReturn"
                type="number"
                step="0.1"
                className="rounded-xl"
                value={annualReturn}
                onChange={(e) => setAnnualReturn(e.target.value)}
                placeholder="Enter expected annual return"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timePeriod">Investment Period (Years)</Label>
              <Input
                id="timePeriod"
                type="number"
                className="rounded-xl"
                value={timePeriod}
                onChange={(e) => setTimePeriod(e.target.value)}
                placeholder="Enter investment period"
              />
            </div>

            <div className="flex items-center space-x-2 rounded-2xl border border-border/60 bg-background/50 p-3">
              <Switch id="stepUp" checked={isStepUp} onCheckedChange={setIsStepUp} />
              <Label htmlFor="stepUp">Enable Step-up SIP</Label>
            </div>

            {isStepUp && (
              <div className="space-y-2">
                <Label htmlFor="stepUpPercentage">Annual Step-up Percentage (%)</Label>
                <Input
                  id="stepUpPercentage"
                  type="number"
                  className="rounded-xl"
                  value={stepUpPercentage}
                  onChange={(e) => setStepUpPercentage(e.target.value)}
                  placeholder="Enter annual step-up percentage"
                />
              </div>
            )}

            <Button
              onClick={calculateSIP}
              className="w-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              Calculate SIP Returns
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-black">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
                SIP Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 rounded-2xl border border-border/60 bg-background/50 p-3">
                  <p className="text-sm text-muted-foreground">Monthly Investment</p>
                  <p className="text-lg font-bold">{formatCurrency(result.monthlyInvestment)}</p>
                </div>
                <div className="space-y-1 rounded-2xl border border-border/60 bg-background/50 p-3">
                  <p className="text-sm text-muted-foreground">Total Investment</p>
                  <p className="text-lg font-bold">{formatCurrency(result.totalInvestment)}</p>
                </div>
                <div className="space-y-1 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3">
                  <p className="text-sm text-muted-foreground">Maturity Value</p>
                  <p className="text-lg font-black text-emerald-600 dark:text-emerald-300">
                    {formatCurrency(result.maturityValue)}
                  </p>
                </div>
                <div className="space-y-1 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3">
                  <p className="text-sm text-muted-foreground">Wealth Gained</p>
                  <p className="text-lg font-black text-emerald-600 dark:text-emerald-300">
                    {formatCurrency(result.wealthGained)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-violet-500/15 to-cyan-500/15 p-4 text-center">
                <p className="text-sm text-muted-foreground">Total Returns</p>
                <p className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-3xl font-black text-transparent">
                  {result.wealthGainedPercentage.toFixed(1)}%
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Charts and Analysis */}
      {result && yearlyData.length > 0 && (
        <>
          {/* Growth chart */}
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-violet-500" />
                Investment Growth Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`} />
                    <Tooltip
                      formatter={(value) => [formatCurrency(Number(value)), ""]}
                      labelFormatter={(label) => `Year ${label}`}
                      contentStyle={tooltipStyle}
                    />
                    <Line
                      type="monotone"
                      dataKey="totalInvested"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      name="Total Invested"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="portfolioValue"
                      stroke="#10b981"
                      strokeWidth={3}
                      name="Portfolio Value"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Investment allocation and yearly breakdown side by side */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className={glassCard}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-cyan-500" />
                  Investment Allocation
                </CardTitle>
                <CardDescription>Investment vs returns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={110}
                        paddingAngle={4}
                        cornerRadius={10}
                        stroke="none"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(1)}%`}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className={glassCard}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TableIcon className="h-5 w-5 text-violet-500" />
                  Year-wise Breakdown
                </CardTitle>
                <CardDescription>How your money grows each year</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="max-h-80 overflow-auto rounded-2xl border border-border/60">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="font-bold">Year</TableHead>
                        <TableHead className="font-bold">Invested</TableHead>
                        <TableHead className="font-bold">Value</TableHead>
                        <TableHead className="font-bold">Returns</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {yearlyData.map((data) => (
                        <TableRow key={data.year} className="transition-colors hover:bg-violet-500/5">
                          <TableCell>
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-500/10 text-xs font-bold text-violet-600 dark:text-violet-300">
                              {data.year}
                            </span>
                          </TableCell>
                          <TableCell>{formatCurrency(data.totalInvested)}</TableCell>
                          <TableCell>{formatCurrency(data.portfolioValue)}</TableCell>
                          <TableCell className="font-bold text-emerald-600 dark:text-emerald-300">
                            {formatCurrency(data.returns)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {/* Educational Content */}
      <Card className={glassCard}>
        <CardHeader>
          <CardTitle className="text-xl font-black">Benefits of SIP Investment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/5 p-4">
              <h4 className="mb-2 font-bold">Rupee Cost Averaging</h4>
              <p className="text-sm text-muted-foreground">
                SIP helps average out market volatility by investing fixed amounts regularly, buying more units when
                prices are low and fewer when prices are high.
              </p>
            </div>
            <div className="rounded-2xl border border-violet-400/30 bg-violet-500/5 p-4">
              <h4 className="mb-2 font-bold">Power of Compounding</h4>
              <p className="text-sm text-muted-foreground">
                Your returns generate their own returns over time, creating a snowball effect that significantly boosts
                your wealth in the long term.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/5 p-4">
              <h4 className="mb-2 font-bold">Disciplined Investment</h4>
              <p className="text-sm text-muted-foreground">
                SIP instills financial discipline by automating your investments, ensuring you invest regularly
                regardless of market conditions.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/5 p-4">
              <h4 className="mb-2 font-bold">Step-up SIP Advantage</h4>
              <p className="text-sm text-muted-foreground">
                Increase your SIP amount annually to match your income growth and accelerate wealth creation while
                beating inflation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}