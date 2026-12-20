"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Calculator, Download, FileText, Printer, Calendar } from "lucide-react"
import { Chart } from "@/components/ui/chart"

// Tax brackets for 2023 (simplified)
const TAX_BRACKETS = {
  single: [
    { min: 0, max: 11000, rate: 0.1 },
    { min: 11001, max: 44725, rate: 0.12 },
    { min: 44726, max: 95375, rate: 0.22 },
    { min: 95376, max: 182100, rate: 0.24 },
    { min: 182101, max: 231250, rate: 0.32 },
    { min: 231251, max: 578125, rate: 0.35 },
    { min: 578126, max: Number.POSITIVE_INFINITY, rate: 0.37 },
  ],
  married: [
    { min: 0, max: 22000, rate: 0.1 },
    { min: 22001, max: 89450, rate: 0.12 },
    { min: 89451, max: 190750, rate: 0.22 },
    { min: 190751, max: 364200, rate: 0.24 },
    { min: 364201, max: 462500, rate: 0.32 },
    { min: 462501, max: 693750, rate: 0.35 },
    { min: 693751, max: Number.POSITIVE_INFINITY, rate: 0.37 },
  ],
  head: [
    { min: 0, max: 15700, rate: 0.1 },
    { min: 15701, max: 59850, rate: 0.12 },
    { min: 59851, max: 95350, rate: 0.22 },
    { min: 95351, max: 182100, rate: 0.24 },
    { min: 182101, max: 231250, rate: 0.32 },
    { min: 231251, max: 578100, rate: 0.35 },
    { min: 578101, max: Number.POSITIVE_INFINITY, rate: 0.37 },
  ],
}

// Standard deductions for 2023
const STANDARD_DEDUCTIONS = {
  single: 13850,
  married: 27700,
  head: 20800,
}

export function TaxCalculator() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [filingStatus, setFilingStatus] = useState<"single" | "married" | "head">("single")
  const [year, setYear] = useState<string>(new Date().getFullYear().toString())
  const [income, setIncome] = useState<number>(0)
  const [deductions, setDeductions] = useState<number>(STANDARD_DEDUCTIONS.single)
  const [isUsingStandardDeduction, setIsUsingStandardDeduction] = useState<boolean>(true)
  const [taxableIncome, setTaxableIncome] = useState<number>(0)
  const [taxOwed, setTaxOwed] = useState<number>(0)
  const [effectiveRate, setEffectiveRate] = useState<number>(0)
  const [marginalRate, setMarginalRate] = useState<number>(0)
  const [taxByBracket, setTaxByBracket] = useState<Array<{ bracket: string; amount: number; rate: number }>>([])
  const [deductionItems, setDeductionItems] = useState<Array<{ name: string; amount: number }>>([
    { name: "Mortgage Interest", amount: 0 },
    { name: "Charitable Donations", amount: 0 },
    { name: "Medical Expenses", amount: 0 },
    { name: "State & Local Taxes", amount: 0 },
    { name: "Other Deductions", amount: 0 },
  ])

  // Calculate income from transactions
  useEffect(() => {
    const incomeTransactions = transactions.filter((t) => t.amount > 0)
    const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0)
    setIncome(totalIncome)
  }, [transactions])

  // Update standard deduction when filing status changes
  useEffect(() => {
    if (isUsingStandardDeduction) {
      setDeductions(STANDARD_DEDUCTIONS[filingStatus])
    }
  }, [filingStatus, isUsingStandardDeduction])

  // Calculate itemized deductions
  useEffect(() => {
    if (!isUsingStandardDeduction) {
      const totalItemized = deductionItems.reduce((sum, item) => sum + item.amount, 0)
      setDeductions(totalItemized)
    }
  }, [deductionItems, isUsingStandardDeduction])

  // Calculate tax
  useEffect(() => {
    // Calculate taxable income
    const calculatedTaxableIncome = Math.max(income - deductions, 0)
    setTaxableIncome(calculatedTaxableIncome)

    // Calculate tax by bracket
    const brackets = TAX_BRACKETS[filingStatus]
    let remainingIncome = calculatedTaxableIncome
    let totalTax = 0
    const taxBreakdown = []

    for (const bracket of brackets) {
      const { min, max, rate } = bracket
      const bracketWidth = max - min
      const incomeInBracket = Math.min(Math.max(remainingIncome, 0), bracketWidth)

      if (incomeInBracket <= 0) break

      const taxInBracket = incomeInBracket * rate
      totalTax += taxInBracket

      taxBreakdown.push({
        bracket: `${formatCurrency(min)} - ${max === Number.POSITIVE_INFINITY ? "∞" : formatCurrency(max)}`,
        amount: taxInBracket,
        rate: rate * 100,
      })

      remainingIncome -= bracketWidth
    }

    setTaxByBracket(taxBreakdown)
    setTaxOwed(totalTax)

    // Calculate rates
    if (calculatedTaxableIncome > 0) {
      setEffectiveRate((totalTax / calculatedTaxableIncome) * 100)

      // Find marginal rate (highest bracket used)
      const highestBracketUsed = brackets.find(
        (bracket) => calculatedTaxableIncome > bracket.min && calculatedTaxableIncome <= bracket.max,
      )

      setMarginalRate(highestBracketUsed ? highestBracketUsed.rate * 100 : 0)
    } else {
      setEffectiveRate(0)
      setMarginalRate(0)
    }
  }, [income, deductions, filingStatus, formatCurrency])

  // Handle itemized deduction change
  const handleDeductionChange = (index: number, amount: number) => {
    const newDeductions = [...deductionItems]
    newDeductions[index].amount = amount
    setDeductionItems(newDeductions)
  }

  // Generate tax report
  const generateTaxReport = () => {
    // In a real app, this would generate a PDF or printable report
    window.print()
  }

  // Prepare chart data
  const taxBreakdownData = taxByBracket.map((bracket) => ({
    name: `${bracket.rate}% Bracket`,
    value: bracket.amount,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calculator className="mr-2 h-5 w-5" />
          Tax Calculator
        </CardTitle>
        <CardDescription>Estimate your income tax based on your earnings and deductions</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="calculator">
          <TabsList className="mb-4">
            <TabsTrigger value="calculator">Calculator</TabsTrigger>
            <TabsTrigger value="breakdown">Tax Breakdown</TabsTrigger>
            <TabsTrigger value="report">Tax Report</TabsTrigger>
          </TabsList>

          <TabsContent value="calculator" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="year">Tax Year</Label>
                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger id="year">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                      <SelectItem value="2021">2021</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="filing-status">Filing Status</Label>
                  <Select
                    value={filingStatus}
                    onValueChange={(value: "single" | "married" | "head") => setFilingStatus(value)}
                  >
                    <SelectTrigger id="filing-status">
                      <SelectValue placeholder="Select filing status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married">Married Filing Jointly</SelectItem>
                      <SelectItem value="head">Head of Household</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="income">Annual Income</Label>
                  <div className="flex items-center">
                    <span className="mr-2">$</span>
                    <Input
                      id="income"
                      type="number"
                      value={income}
                      onChange={(e) => setIncome(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="deduction-type">Deduction Type</Label>
                    <span className="text-sm text-muted-foreground">
                      Standard: {formatCurrency(STANDARD_DEDUCTIONS[filingStatus])}
                    </span>
                  </div>
                  <Select
                    value={isUsingStandardDeduction ? "standard" : "itemized"}
                    onValueChange={(value) => setIsUsingStandardDeduction(value === "standard")}
                  >
                    <SelectTrigger id="deduction-type">
                      <SelectValue placeholder="Select deduction type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Deduction</SelectItem>
                      <SelectItem value="itemized">Itemized Deductions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {!isUsingStandardDeduction && (
                  <div className="space-y-3 border rounded-md p-3">
                    <h4 className="font-medium">Itemized Deductions</h4>
                    {deductionItems.map((item, index) => (
                      <div key={index} className="grid grid-cols-2 gap-2 items-center">
                        <Label htmlFor={`deduction-${index}`}>{item.name}</Label>
                        <div className="flex items-center">
                          <span className="mr-2">$</span>
                          <Input
                            id={`deduction-${index}`}
                            type="number"
                            value={item.amount}
                            onChange={(e) => handleDeductionChange(index, Number(e.target.value))}
                          />
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-between pt-2 border-t">
                      <span className="font-medium">Total Itemized:</span>
                      <span>{formatCurrency(deductions)}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Tax Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-sm text-muted-foreground">Gross Income:</div>
                      <div className="text-right font-medium">{formatCurrency(income)}</div>

                      <div className="text-sm text-muted-foreground">Deductions:</div>
                      <div className="text-right font-medium">{formatCurrency(deductions)}</div>

                      <div className="text-sm text-muted-foreground">Taxable Income:</div>
                      <div className="text-right font-medium">{formatCurrency(taxableIncome)}</div>

                      <div className="text-sm font-medium pt-2 border-t">Total Tax:</div>
                      <div className="text-right font-bold pt-2 border-t">{formatCurrency(taxOwed)}</div>

                      <div className="text-sm text-muted-foreground">Effective Tax Rate:</div>
                      <div className="text-right font-medium">{effectiveRate.toFixed(2)}%</div>

                      <div className="text-sm text-muted-foreground">Marginal Tax Rate:</div>
                      <div className="text-right font-medium">{marginalRate.toFixed(2)}%</div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Tax Burden</span>
                        <span>{((taxOwed / income) * 100).toFixed(1)}% of income</span>
                      </div>
                      <Progress value={(taxOwed / income) * 100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <div className="text-sm text-muted-foreground">
                  <p className="mb-2">
                    <strong>Note:</strong> This is an estimate based on simplified tax calculations.
                  </p>
                  <p>For accurate tax advice, please consult with a tax professional. Tax laws and rates may change.</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="breakdown">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-medium mb-4">Tax Bracket Breakdown</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Bracket</TableHead>
                      <TableHead>Rate</TableHead>
                      <TableHead className="text-right">Tax Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {taxByBracket.map((bracket, index) => (
                      <TableRow key={index}>
                        <TableCell>{bracket.bracket}</TableCell>
                        <TableCell>{bracket.rate.toFixed(1)}%</TableCell>
                        <TableCell className="text-right">{formatCurrency(bracket.amount)}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell colSpan={2} className="font-bold">
                        Total Tax
                      </TableCell>
                      <TableCell className="text-right font-bold">{formatCurrency(taxOwed)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="h-80">
                {taxBreakdownData.length > 0 ? (
                  <Chart
                    type="pie"
                    data={taxBreakdownData}
                    index="name"
                    categories={["value"]}
                    valueFormatter={(value) => formatCurrency(value)}
                    colors={["blue", "cyan", "teal", "green", "yellow", "orange", "red"]}
                    className="h-80"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-muted-foreground">No tax data to display</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="report">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Tax Report for {year}</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={generateTaxReport}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              </div>

              <div className="border rounded-md p-6 space-y-6">
                <div className="text-center border-b pb-4">
                  <h2 className="text-2xl font-bold">Tax Summary Report</h2>
                  <p className="text-muted-foreground">Tax Year {year}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="font-medium mb-2">Personal Information</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Filing Status:</span>
                        <span className="font-medium">
                          {filingStatus === "single"
                            ? "Single"
                            : filingStatus === "married"
                              ? "Married Filing Jointly"
                              : "Head of Household"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax Year:</span>
                        <span className="font-medium">{year}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Summary</h3>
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
                        <span className="font-medium">{formatCurrency(taxableIncome)}</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>Total Tax:</span>
                        <span>{formatCurrency(taxOwed)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Tax Breakdown by Bracket</h3>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Income Bracket</TableHead>
                        <TableHead>Tax Rate</TableHead>
                        <TableHead className="text-right">Tax Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {taxByBracket.map((bracket, index) => (
                        <TableRow key={index}>
                          <TableCell>{bracket.bracket}</TableCell>
                          <TableCell>{bracket.rate.toFixed(1)}%</TableCell>
                          <TableCell className="text-right">{formatCurrency(bracket.amount)}</TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell colSpan={2} className="font-bold">
                          Total Tax
                        </TableCell>
                        <TableCell className="text-right font-bold">{formatCurrency(taxOwed)}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="font-medium mb-2">Tax Rates</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Effective Tax Rate:</span>
                        <span className="font-medium">{effectiveRate.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Marginal Tax Rate:</span>
                        <span className="font-medium">{marginalRate.toFixed(2)}%</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Deduction Method</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Method Used:</span>
                        <span className="font-medium">{isUsingStandardDeduction ? "Standard" : "Itemized"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Deductions:</span>
                        <span className="font-medium">{formatCurrency(deductions)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground border-t pt-4">
                  <p>
                    This report is for estimation purposes only and does not constitute tax advice. Please consult with
                    a tax professional for accurate tax preparation.
                  </p>
                  <p className="mt-1">Generated on {new Date().toLocaleDateString()} by FinTrack Tax Calculator</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="mr-2 h-4 w-4" />
          <span>Tax rates based on {year} IRS tax brackets</span>
        </div>
        <Button variant="outline" size="sm">
          <FileText className="mr-2 h-4 w-4" />
          Tax Guide
        </Button>
      </CardFooter>
    </Card>
  )
}
