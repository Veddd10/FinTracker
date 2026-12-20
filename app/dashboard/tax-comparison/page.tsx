"use client"

import type React from "react"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { useState } from "react"
import { useCurrency } from "@/lib/currency-context"

export default function TaxComparisonPage() {
  const { formatCurrency } = useCurrency()
  const [income, setIncome] = useState(1200000) // 12 lakhs
  const [deductions, setDeductions] = useState(250000) // 2.5 lakhs

  // Old regime tax calculation
  const calculateOldRegimeTax = (income: number, deductions: number) => {
    const taxableIncome = Math.max(0, income - deductions)
    let tax = 0

    if (taxableIncome > 1000000) {
      tax += (taxableIncome - 1000000) * 0.3
      tax += 500000 * 0.2
      tax += 250000 * 0.05
    } else if (taxableIncome > 500000) {
      tax += (taxableIncome - 500000) * 0.2
      tax += 250000 * 0.05
    } else if (taxableIncome > 250000) {
      tax += (taxableIncome - 250000) * 0.05
    }

    // Add 4% cess
    tax += tax * 0.04

    return tax
  }

  // New regime tax calculation
  const calculateNewRegimeTax = (income: number) => {
    let tax = 0

    if (income > 1500000) {
      tax += (income - 1500000) * 0.3
      tax += 300000 * 0.2
      tax += 300000 * 0.15
      tax += 300000 * 0.1
      tax += 300000 * 0.05
    } else if (income > 1200000) {
      tax += (income - 1200000) * 0.2
      tax += 300000 * 0.15
      tax += 300000 * 0.1
      tax += 300000 * 0.05
    } else if (income > 900000) {
      tax += (income - 900000) * 0.15
      tax += 300000 * 0.1
      tax += 300000 * 0.05
    } else if (income > 600000) {
      tax += (income - 600000) * 0.1
      tax += 300000 * 0.05
    } else if (income > 300000) {
      tax += (income - 300000) * 0.05
    }

    // Add 4% cess
    tax += tax * 0.04

    return tax
  }

  const oldRegimeTax = calculateOldRegimeTax(income, deductions)
  const newRegimeTax = calculateNewRegimeTax(income)
  const savings = Math.max(0, oldRegimeTax - newRegimeTax)
  const betterRegime = oldRegimeTax < newRegimeTax ? "Old Regime" : "New Regime"

  const comparisonData = [
    { name: "Old Regime", tax: oldRegimeTax },
    { name: "New Regime", tax: newRegimeTax },
  ]

  const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    if (!isNaN(value)) {
      setIncome(value)
    }
  }

  const handleDeductionsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    if (!isNaN(value)) {
      setDeductions(value)
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Tax Regime Comparison" text="Compare old and new tax regimes to find the best option" />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Input Your Details</CardTitle>
          <CardDescription>Enter your income and deductions to compare tax regimes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="income"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Annual Income (₹)
              </label>
              <input
                id="income"
                type="number"
                value={income}
                onChange={handleIncomeChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="deductions"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Total Deductions (₹)
              </label>
              <input
                id="deductions"
                type="number"
                value={deductions}
                onChange={handleDeductionsChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tax Comparison</CardTitle>
            <CardDescription>Visual comparison of tax under both regimes</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                tax: {
                  label: "Tax Amount",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  <Legend />
                  <Bar dataKey="tax" fill="var(--color-tax)" name="Tax Amount" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tax Calculation Summary</CardTitle>
            <CardDescription>Detailed breakdown of your tax calculation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Old Tax Regime</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Income:</span>
                    <span className="font-medium">{formatCurrency(income)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Deductions:</span>
                    <span className="font-medium">{formatCurrency(deductions)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxable Income:</span>
                    <span className="font-medium">{formatCurrency(income - deductions)}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Tax Amount:</span>
                    <span>{formatCurrency(oldRegimeTax)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-2">New Tax Regime</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Income:</span>
                    <span className="font-medium">{formatCurrency(income)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxable Income:</span>
                    <span className="font-medium">{formatCurrency(income)}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Tax Amount:</span>
                    <span>{formatCurrency(newRegimeTax)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex justify-between font-medium">
                  <span>Potential Savings:</span>
                  <span className="text-emerald-600">{formatCurrency(savings)}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="font-medium">Better Option:</span>
                  <span className="font-bold text-emerald-600">{betterRegime}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Tax Slabs Comparison</CardTitle>
          <CardDescription>Compare tax slabs between old and new regimes</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="old-regime">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="old-regime">Old Regime</TabsTrigger>
              <TabsTrigger value="new-regime">New Regime</TabsTrigger>
            </TabsList>
            <TabsContent value="old-regime" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Income Range</TableHead>
                    <TableHead className="text-right">Tax Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Up to ₹2,50,000</TableCell>
                    <TableCell className="text-right">Nil</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>₹2,50,001 to ₹5,00,000</TableCell>
                    <TableCell className="text-right">5%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>₹5,00,001 to ₹10,00,000</TableCell>
                    <TableCell className="text-right">20%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Above ₹10,00,000</TableCell>
                    <TableCell className="text-right">30%</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <p className="text-sm text-muted-foreground mt-4">
                * Plus 4% Health and Education Cess on the amount of tax
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                * Various deductions available under sections 80C, 80D, 24(b), etc.
              </p>
            </TabsContent>
            <TabsContent value="new-regime" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Income Range</TableHead>
                    <TableHead className="text-right">Tax Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Up to ₹3,00,000</TableCell>
                    <TableCell className="text-right">Nil</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>₹3,00,001 to ₹6,00,000</TableCell>
                    <TableCell className="text-right">5%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>₹6,00,001 to ₹9,00,000</TableCell>
                    <TableCell className="text-right">10%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>₹9,00,001 to ₹12,00,000</TableCell>
                    <TableCell className="text-right">15%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>₹12,00,001 to ₹15,00,000</TableCell>
                    <TableCell className="text-right">20%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Above ₹15,00,000</TableCell>
                    <TableCell className="text-right">30%</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <p className="text-sm text-muted-foreground mt-4">
                * Plus 4% Health and Education Cess on the amount of tax
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                * Most deductions and exemptions are not available under the new regime
              </p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
