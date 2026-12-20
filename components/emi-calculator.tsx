"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Calculator, IndianRupee, TrendingUp, Calendar } from "lucide-react"

interface EMIResult {
  emi: number
  totalInterest: number
  totalAmount: number
  monthlyBreakdown: Array<{
    month: number
    emi: number
    principal: number
    interest: number
    balance: number
  }>
}

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

export function EMICalculator() {
  const [principal, setPrincipal] = useState<string>("")
  const [rate, setRate] = useState<string>("")
  const [tenure, setTenure] = useState<string>("")
  const [result, setResult] = useState<EMIResult | null>(null)
  const [error, setError] = useState<string>("")

  const calculateEMI = () => {
    const P = Number.parseFloat(principal)
    const R = Number.parseFloat(rate) / 100 / 12 // Monthly interest rate
    const N = Number.parseFloat(tenure) * 12 // Total number of months

    if (P <= 0 || R <= 0 || N <= 0 || isNaN(P) || isNaN(R) || isNaN(N)) {
      setResult(null)
      setError("Please enter valid positive numbers for all fields.")
      return
    }

    setError("")

    // EMI calculation formula
    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
    const totalAmount = emi * N
    const totalInterest = totalAmount - P

    // Calculate monthly breakdown
    const monthlyBreakdown = []
    let balance = P

    for (let month = 1; month <= N; month++) {
      const interestPayment = balance * R
      const principalPayment = emi - interestPayment
      balance = balance - principalPayment

      monthlyBreakdown.push({
        month,
        emi: Math.round(emi),
        principal: Math.round(principalPayment),
        interest: Math.round(interestPayment),
        balance: Math.round(Math.max(0, balance)),
      })
    }

    setResult({
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalAmount: Math.round(totalAmount),
      monthlyBreakdown,
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <Calculator className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-black tracking-tight">
          EMI{" "}
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">Calculator</span>
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Input Section */}
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-xl font-black">Loan Details</CardTitle>
            <CardDescription>Enter your loan details to calculate EMI</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="principal">Principal Amount (₹)</Label>
              <Input
                id="principal"
                type="number"
                placeholder="Enter principal amount"
                className="rounded-xl"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Interest Rate (% per annum)</Label>
              <Input
                id="rate"
                type="number"
                step="0.1"
                placeholder="Enter interest rate"
                className="rounded-xl"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tenure">Loan Tenure (Years)</Label>
              <Input
                id="tenure"
                type="number"
                placeholder="Enter no. of years"
                className="rounded-xl"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-500">
                {error}
              </div>
            )}

            <Button
              onClick={calculateEMI}
              className="w-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              <Calculator className="mr-2 h-4 w-4" />
              Calculate EMI
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        {result && (
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="text-xl font-black">EMI Calculation Results</CardTitle>
              <CardDescription>Your loan repayment details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between rounded-2xl border border-violet-400/30 bg-gradient-to-r from-violet-500/15 to-cyan-500/15 p-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                      <IndianRupee className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">Monthly EMI</span>
                  </div>
                  <span className="text-lg font-black text-violet-600 dark:text-violet-300">
                    {formatCurrency(result.emi)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30">
                      <TrendingUp className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">Total Interest</span>
                  </div>
                  <span className="text-lg font-black text-amber-600 dark:text-amber-300">
                    {formatCurrency(result.totalInterest)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                      <Calendar className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">Total Amount</span>
                  </div>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-300">
                    {formatCurrency(result.totalAmount)}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="font-semibold">Loan Summary</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Principal Amount:</span>
                    <span>{formatCurrency(Number.parseFloat(principal))}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Interest Rate:</span>
                    <span>{rate}% per annum</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Loan Tenure:</span>
                    <span>
                      {tenure} years ({Number.parseFloat(tenure) * 12} months)
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Monthly Breakdown Table */}
      {result && (
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-xl font-black">Monthly Payment Breakdown</CardTitle>
            <CardDescription>First 12 months payment breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto rounded-2xl border border-border/60">
              <table className="w-full text-sm">
                <thead className="bg-gradient-to-r from-violet-500/10 to-cyan-500/10">
                  <tr className="border-b border-border/60">
                    <th className="p-3 text-left font-bold">Month</th>
                    <th className="p-3 text-right font-bold">EMI</th>
                    <th className="p-3 text-right font-bold">Principal</th>
                    <th className="p-3 text-right font-bold">Interest</th>
                    <th className="p-3 text-right font-bold">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.monthlyBreakdown.slice(0, 12).map((month) => (
                    <tr key={month.month} className="border-b border-border/40 transition-colors hover:bg-violet-500/5">
                      <td className="p-3">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-500/10 text-xs font-bold text-violet-600 dark:text-violet-300">
                          {month.month}
                        </span>
                      </td>
                      <td className="p-3 text-right font-medium">{formatCurrency(month.emi)}</td>
                      <td className="p-3 text-right text-emerald-600 dark:text-emerald-300">
                        {formatCurrency(month.principal)}
                      </td>
                      <td className="p-3 text-right text-amber-600 dark:text-amber-300">
                        {formatCurrency(month.interest)}
                      </td>
                      <td className="p-3 text-right">{formatCurrency(month.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {result.monthlyBreakdown.length > 12 && (
              <p className="mt-2 text-sm text-muted-foreground">
                Showing first 12 months. Total tenure: {result.monthlyBreakdown.length} months
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}