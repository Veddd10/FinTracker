"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Calculator, Download, FileText, Printer, Calendar, Check, X, HelpCircle, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts"

// Define constants and utility functions since we don't have the actual indian-tax-utils.ts file
// In a real implementation, these would be imported from that file

// Tax slabs for old regime
const OLD_TAX_SLABS = [
  { min: 0, max: 250000, rate: 0 },
  { min: 250000, max: 500000, rate: 0.05 },
  { min: 500000, max: 1000000, rate: 0.2 },
  { min: 1000000, max: Number.POSITIVE_INFINITY, rate: 0.3 },
]

// Tax slabs for new regime
const NEW_TAX_SLABS = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300000, max: 600000, rate: 0.05 },
  { min: 600000, max: 900000, rate: 0.1 },
  { min: 900000, max: 1200000, rate: 0.15 },
  { min: 1200000, max: 1500000, rate: 0.2 },
  { min: 1500000, max: Number.POSITIVE_INFINITY, rate: 0.3 },
]

// Standard deduction amount
const STANDARD_DEDUCTION = 50000

// Section 80C limit
const SECTION_80C_LIMIT = 150000

// Income sources
const INCOME_SOURCES = [
  { id: "salary", name: "Salary Income" },
  { id: "house_property", name: "House Property" },
  { id: "business", name: "Business & Profession" },
  { id: "capital_gains", name: "Capital Gains" },
  { id: "other_sources", name: "Other Sources" },
]

// Deduction categories
const DEDUCTION_CATEGORIES = [
  { id: "80c", name: "Section 80C Investments", limit: 150000 },
  { id: "80d_self", name: "Health Insurance - Self & Family", limit: 25000 },
  { id: "80d_parents", name: "Health Insurance - Parents", limit: 50000 },
  { id: "24b", name: "Home Loan Interest", limit: 200000 },
  { id: "80e", name: "Education Loan Interest", limit: Number.POSITIVE_INFINITY },
  { id: "80g", name: "Donations", limit: Number.POSITIVE_INFINITY },
  { id: "nps", name: "NPS Additional Deduction", limit: 50000 },
]

// Capital gains types
const CAPITAL_GAINS_TYPES = [
  { id: "stcg_15", name: "STCG on Equity (15%)", rate: 0.15 },
  { id: "ltcg_10", name: "LTCG on Equity (10%)", rate: 0.1 },
  { id: "ltcg_20", name: "LTCG with Indexation (20%)", rate: 0.2 },
]

// ITR forms
const ITR_FORMS = [
  {
    id: "itr1",
    name: "ITR-1 (Sahaj)",
    applicability: "For individuals with income from salary, one house property, and other sources",
  },
  {
    id: "itr2",
    name: "ITR-2",
    applicability: "For individuals with income from salary, house property, capital gains, and other sources",
  },
  { id: "itr3", name: "ITR-3", applicability: "For individuals and HUFs with income from business or profession" },
  { id: "itr4", name: "ITR-4 (Sugam)", applicability: "For presumptive income from business or profession" },
]

// Financial years
const FINANCIAL_YEARS = [
  { id: "2023-24", name: "2023-24 (AY 2024-25)" },
  { id: "2022-23", name: "2022-23 (AY 2023-24)" },
  { id: "2021-22", name: "2021-22 (AY 2022-23)" },
]

// Function to calculate tax based on slabs
const calculateTaxBySlabs = (income, slabs) => {
  let tax = 0
  let remainingIncome = income

  for (const slab of slabs) {
    if (remainingIncome <= 0) break

    const taxableInThisSlab = Math.min(remainingIncome, slab.max - slab.min)
    if (taxableInThisSlab > 0) {
      tax += taxableInThisSlab * slab.rate
      remainingIncome -= taxableInThisSlab
    }
  }

  return tax
}

// Function to calculate total tax including surcharge and cess
const calculateTotalTax = (income, deductions, useNewRegime) => {
  const taxableIncome = Math.max(income - deductions, 0)

  // Calculate basic tax based on regime
  const basicTax = calculateTaxBySlabs(taxableIncome, useNewRegime ? NEW_TAX_SLABS : OLD_TAX_SLABS)

  // Calculate surcharge (simplified)
  let surcharge = 0
  if (taxableIncome > 5000000 && taxableIncome <= 10000000) {
    surcharge = basicTax * 0.1
  } else if (taxableIncome > 10000000 && taxableIncome <= 20000000) {
    surcharge = basicTax * 0.15
  } else if (taxableIncome > 20000000 && taxableIncome <= 50000000) {
    surcharge = basicTax * 0.25
  } else if (taxableIncome > 50000000) {
    surcharge = basicTax * 0.37
  }

  // Calculate cess (4% of basic tax + surcharge)
  const cess = (basicTax + surcharge) * 0.04

  // Calculate total tax
  const totalTax = basicTax + surcharge + cess

  return {
    taxableIncome,
    basicTax,
    surcharge,
    cess,
    totalTax,
  }
}

// Function to format currency in Indian format
const formatIndianCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

// Main component
export default function IndianTaxCalculator() {
  // State for financial year
  const [financialYear, setFinancialYear] = useState("2023-24")

  // State for tax regime
  const [useNewRegime, setUseNewRegime] = useState(false)

  // State for income sources
  const [incomeSources, setIncomeSources] = useState({
    salary: 0,
    house_property: 0,
    business: 0,
    capital_gains: 0,
    other_sources: 0,
  })

  // State for deductions
  const [deductions, setDeductions] = useState(
    DEDUCTION_CATEGORIES.reduce((acc, category) => {
      acc[category.id] = 0
      return acc
    }, {}),
  )

  // State for capital gains
  const [capitalGains, setCapitalGains] = useState(
    CAPITAL_GAINS_TYPES.reduce((acc, type) => {
      acc[type.id] = 0
      return acc
    }, {}),
  )

  // State for TDS
  const [tdsAmount, setTdsAmount] = useState(0)

  // Derived state
  const [taxCalculation, setTaxCalculation] = useState({
    totalIncome: 0,
    totalDeductions: 0,
    taxableIncome: 0,
    basicTax: 0,
    surcharge: 0,
    cess: 0,
    totalTax: 0,
    effectiveRate: 0,
    tdsAmount: 0,
    remainingTax: 0,
  })

  // Calculate total income
  const totalIncome = Object.values(incomeSources).reduce((sum, amount) => sum + amount, 0)

  // Calculate total deductions (for old regime)
  const totalDeductions = Object.values(deductions).reduce((sum, amount) => sum + amount, 0)

  // Calculate capital gains tax separately
  const calculateCapitalGainsTax = () => {
    let totalCapitalGainsTax = 0

    // STCG 15%
    if (capitalGains.stcg_15 > 0) {
      totalCapitalGainsTax += capitalGains.stcg_15 * 0.15
    }

    // LTCG 10% (with exemption of 1 lakh)
    if (capitalGains.ltcg_10 > 0) {
      const taxableLTCG = Math.max(capitalGains.ltcg_10 - 100000, 0)
      totalCapitalGainsTax += taxableLTCG * 0.1
    }

    // LTCG 20%
    if (capitalGains.ltcg_20 > 0) {
      totalCapitalGainsTax += capitalGains.ltcg_20 * 0.2
    }

    return totalCapitalGainsTax
  }

  // Update tax calculation
  useEffect(() => {
    // Calculate income excluding capital gains (which are taxed separately)
    const incomeExcludingCapitalGains = totalIncome - incomeSources.capital_gains

    // Calculate tax on regular income
    const regularIncomeTax = calculateTotalTax(
      incomeExcludingCapitalGains,
      useNewRegime ? STANDARD_DEDUCTION : totalDeductions,
      useNewRegime,
    )

    // Calculate capital gains tax
    const capitalGainsTax = calculateCapitalGainsTax()

    // Calculate total tax
    const totalTaxAmount = regularIncomeTax.totalTax + capitalGainsTax

    // Calculate remaining tax after TDS
    const remainingTaxAmount = Math.max(totalTaxAmount - tdsAmount, 0)

    setTaxCalculation({
      totalIncome,
      totalDeductions: useNewRegime ? STANDARD_DEDUCTION : totalDeductions,
      taxableIncome: regularIncomeTax.taxableIncome + incomeSources.capital_gains,
      basicTax: regularIncomeTax.basicTax + capitalGainsTax,
      surcharge: regularIncomeTax.surcharge,
      cess: regularIncomeTax.cess,
      totalTax: totalTaxAmount,
      effectiveRate: totalIncome > 0 ? (totalTaxAmount / totalIncome) * 100 : 0,
      tdsAmount,
      remainingTax: remainingTaxAmount,
    })
  }, [incomeSources, deductions, capitalGains, useNewRegime, tdsAmount, totalIncome, totalDeductions])

  // Handle income source change
  const handleIncomeChange = (source, value) => {
    setIncomeSources((prev) => ({
      ...prev,
      [source]: value,
    }))
  }

  // Handle deduction change
  const handleDeductionChange = (category, value) => {
    // Get the limit for this category
    const categoryInfo = DEDUCTION_CATEGORIES.find((c) => c.id === category)
    const limit = categoryInfo?.limit || Number.POSITIVE_INFINITY

    // Ensure value doesn't exceed limit
    const limitedValue = Math.min(value, limit)

    setDeductions((prev) => ({
      ...prev,
      [category]: limitedValue,
    }))
  }

  // Handle capital gains change
  const handleCapitalGainsChange = (type, value) => {
    setCapitalGains((prev) => ({
      ...prev,
      [type]: value,
    }))

    // Update capital gains in income sources
    const totalCapitalGains = Object.entries(capitalGains).reduce((sum, [key, val]) => {
      return key === type ? sum + value : sum + val
    }, 0)

    setIncomeSources((prev) => ({
      ...prev,
      capital_gains: totalCapitalGains,
    }))
  }

  // Generate tax report
  const generateTaxReport = () => {
    window.print()
  }

  // Determine recommended ITR form
  const getRecommendedITRForm = () => {
    if (incomeSources.business > 0) {
      return "itr3"
    } else if (incomeSources.capital_gains > 0 || incomeSources.house_property !== 0) {
      return "itr2"
    } else {
      return "itr1"
    }
  }

  // Prepare data for tax breakdown chart
  const taxBreakdownData = [
    { name: "Basic Tax", value: taxCalculation.basicTax },
    { name: "Surcharge", value: taxCalculation.surcharge },
    { name: "Cess", value: taxCalculation.cess },
  ].filter((item) => item.value > 0)

  // Prepare data for income sources chart
  const incomeSourcesData = Object.entries(incomeSources)
    .map(([key, value]) => {
      const source = INCOME_SOURCES.find((s) => s.id === key)
      return {
        name: source?.name || key,
        value: value,
      }
    })
    .filter((item) => item.value > 0)

  // Prepare data for tax comparison chart
  const oldRegimeTax =
    calculateTotalTax(totalIncome - incomeSources.capital_gains, totalDeductions, false).totalTax +
    calculateCapitalGainsTax()

  const newRegimeTax =
    calculateTotalTax(totalIncome - incomeSources.capital_gains, STANDARD_DEDUCTION, true).totalTax +
    calculateCapitalGainsTax()

  const taxComparisonData = [
    { name: "Old Regime", tax: oldRegimeTax },
    { name: "New Regime", tax: newRegimeTax },
  ]

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calculator className="mr-2 h-5 w-5" />
          Indian Income Tax Calculator
        </CardTitle>
        <CardDescription>Calculate your income tax liability as per Indian tax regulations</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="calculator" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="calculator">Calculator</TabsTrigger>
            <TabsTrigger value="deductions">Deductions</TabsTrigger>
            <TabsTrigger value="comparison">Tax Comparison</TabsTrigger>
            <TabsTrigger value="report">Tax Report</TabsTrigger>
          </TabsList>

          <TabsContent value="calculator" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Financial Year</Label>
                  </div>
                  <Select value={financialYear} onValueChange={setFinancialYear}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                      {FINANCIAL_YEARS.map((year) => (
                        <SelectItem key={year.id} value={year.id}>
                          {year.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="tax-regime">Tax Regime</Label>
                    <div className="text-sm text-muted-foreground">Choose between old and new tax regime</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={!useNewRegime ? "font-medium" : "text-muted-foreground"}>Old</span>
                    <Switch id="tax-regime" checked={useNewRegime} onCheckedChange={setUseNewRegime} />
                    <span className={useNewRegime ? "font-medium" : "text-muted-foreground"}>New</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Income Sources</h3>

                  {INCOME_SOURCES.map((source) => (
                    <div key={source.id} className="grid grid-cols-2 gap-2 items-center">
                      <div className="flex items-center">
                        <Label htmlFor={`income-${source.id}`}>{source.name}</Label>
                        {source.id === "capital_gains" && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 ml-1 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="w-[200px]">
                                  Capital gains are calculated separately in the Deductions tab
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        )}
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">₹</span>
                        <Input
                          id={`income-${source.id}`}
                          type="number"
                          value={incomeSources[source.id]}
                          onChange={(e) => handleIncomeChange(source.id, Number(e.target.value))}
                          disabled={source.id === "capital_gains"}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">TDS Details</h3>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="w-[200px]">
                            Tax Deducted at Source (TDS) is tax already deducted from your income
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  <div className="grid grid-cols-2 gap-2 items-center">
                    <Label htmlFor="tds-amount">TDS Amount</Label>
                    <div className="flex items-center">
                      <span className="mr-2">₹</span>
                      <Input
                        id="tds-amount"
                        type="number"
                        value={tdsAmount}
                        onChange={(e) => setTdsAmount(Number(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Tax Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-sm text-muted-foreground">Gross Income:</div>
                      <div className="text-right font-medium">{formatIndianCurrency(taxCalculation.totalIncome)}</div>

                      <div className="text-sm text-muted-foreground">Total Deductions:</div>
                      <div className="text-right font-medium">
                        {formatIndianCurrency(taxCalculation.totalDeductions)}
                      </div>

                      <div className="text-sm text-muted-foreground">Taxable Income:</div>
                      <div className="text-right font-medium">{formatIndianCurrency(taxCalculation.taxableIncome)}</div>

                      <div className="text-sm text-muted-foreground">Basic Tax:</div>
                      <div className="text-right font-medium">{formatIndianCurrency(taxCalculation.basicTax)}</div>

                      {taxCalculation.surcharge > 0 && (
                        <>
                          <div className="text-sm text-muted-foreground">Surcharge:</div>
                          <div className="text-right font-medium">{formatIndianCurrency(taxCalculation.surcharge)}</div>
                        </>
                      )}

                      {taxCalculation.cess > 0 && (
                        <>
                          <div className="text-sm text-muted-foreground">Health & Education Cess:</div>
                          <div className="text-right font-medium">{formatIndianCurrency(taxCalculation.cess)}</div>
                        </>
                      )}

                      <div className="text-sm font-medium pt-2 border-t">Total Tax:</div>
                      <div className="text-right font-bold pt-2 border-t">
                        {formatIndianCurrency(taxCalculation.totalTax)}
                      </div>

                      <div className="text-sm text-muted-foreground">TDS Already Paid:</div>
                      <div className="text-right font-medium">{formatIndianCurrency(taxCalculation.tdsAmount)}</div>

                      <div className="text-sm font-medium">Remaining Tax to Pay:</div>
                      <div className="text-right font-bold">{formatIndianCurrency(taxCalculation.remainingTax)}</div>

                      <div className="text-sm text-muted-foreground">Effective Tax Rate:</div>
                      <div className="text-right font-medium">{taxCalculation.effectiveRate.toFixed(2)}%</div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Tax Burden</span>
                        <span>
                          {taxCalculation.totalIncome > 0
                            ? ((taxCalculation.totalTax / taxCalculation.totalIncome) * 100).toFixed(1)
                            : "0"}
                          % of income
                        </span>
                      </div>
                      <Progress
                        value={
                          taxCalculation.totalIncome > 0
                            ? (taxCalculation.totalTax / taxCalculation.totalIncome) * 100
                            : 0
                        }
                        className="h-2"
                      />
                    </div>

                    <div className="pt-2 border-t">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Recommended ITR Form:</span>
                        <span className="font-bold">
                          {ITR_FORMS.find((form) => form.id === getRecommendedITRForm())?.name}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {ITR_FORMS.find((form) => form.id === getRecommendedITRForm())?.applicability}
                      </div>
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

          <TabsContent value="deductions" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Deductions & Exemptions</h3>
                  {useNewRegime && (
                    <div className="text-sm text-amber-500 flex items-center">
                      <Info className="h-4 w-4 mr-1" />
                      Most deductions not available in new tax regime
                    </div>
                  )}
                </div>

                <div className={useNewRegime ? "opacity-50 pointer-events-none" : ""}>
                  <Accordion type="multiple" className="w-full">
                    <AccordionItem value="section-80c">
                      <AccordionTrigger>Section 80C Deductions (Max ₹1,50,000)</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2 items-center">
                            <Label htmlFor="deduction-80c">Total 80C Investments</Label>
                            <div className="flex items-center">
                              <span className="mr-2">₹</span>
                              <Input
                                id="deduction-80c"
                                type="number"
                                value={deductions["80c"]}
                                onChange={(e) => handleDeductionChange("80c", Number(e.target.value))}
                                disabled={useNewRegime}
                              />
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Includes: EPF, PPF, ELSS, Life Insurance Premium, NSC, Tax Saving FD, Sukanya Samriddhi,
                            etc.
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="section-80d">
                      <AccordionTrigger>Section 80D - Health Insurance</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2 items-center">
                            <Label htmlFor="deduction-80d_self">Self & Family (Max ₹25,000)</Label>
                            <div className="flex items-center">
                              <span className="mr-2">₹</span>
                              <Input
                                id="deduction-80d_self"
                                type="number"
                                value={deductions["80d_self"]}
                                onChange={(e) => handleDeductionChange("80d_self", Number(e.target.value))}
                                disabled={useNewRegime}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 items-center">
                            <Label htmlFor="deduction-80d_parents">Parents (Max ₹50,000 for senior citizens)</Label>
                            <div className="flex items-center">
                              <span className="mr-2">₹</span>
                              <Input
                                id="deduction-80d_parents"
                                type="number"
                                value={deductions["80d_parents"]}
                                onChange={(e) => handleDeductionChange("80d_parents", Number(e.target.value))}
                                disabled={useNewRegime}
                              />
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="home-loan">
                      <AccordionTrigger>Home Loan Benefits</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2 items-center">
                            <Label htmlFor="deduction-24b">Home Loan Interest (Max ₹2,00,000)</Label>
                            <div className="flex items-center">
                              <span className="mr-2">₹</span>
                              <Input
                                id="deduction-24b"
                                type="number"
                                value={deductions["24b"]}
                                onChange={(e) => handleDeductionChange("24b", Number(e.target.value))}
                                disabled={useNewRegime}
                              />
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="other-deductions">
                      <AccordionTrigger>Other Common Deductions</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2 items-center">
                            <Label htmlFor="deduction-80e">Education Loan Interest (80E)</Label>
                            <div className="flex items-center">
                              <span className="mr-2">₹</span>
                              <Input
                                id="deduction-80e"
                                type="number"
                                value={deductions["80e"]}
                                onChange={(e) => handleDeductionChange("80e", Number(e.target.value))}
                                disabled={useNewRegime}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 items-center">
                            <Label htmlFor="deduction-80g">Donations (80G)</Label>
                            <div className="flex items-center">
                              <span className="mr-2">₹</span>
                              <Input
                                id="deduction-80g"
                                type="number"
                                value={deductions["80g"]}
                                onChange={(e) => handleDeductionChange("80g", Number(e.target.value))}
                                disabled={useNewRegime}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 items-center">
                            <Label htmlFor="deduction-nps">NPS Additional (Max ₹50,000)</Label>
                            <div className="flex items-center">
                              <span className="mr-2">₹</span>
                              <Input
                                id="deduction-nps"
                                type="number"
                                value={deductions["nps"]}
                                onChange={(e) => handleDeductionChange("nps", Number(e.target.value))}
                                disabled={useNewRegime}
                              />
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-medium mb-4">Capital Gains Details</h3>

                  {CAPITAL_GAINS_TYPES.map((type) => (
                    <div key={type.id} className="grid grid-cols-2 gap-2 items-center mb-3">
                      <div>
                        <Label htmlFor={`capital-${type.id}`}>{type.name}</Label>
                        {type.id === "ltcg_10" && (
                          <div className="text-xs text-muted-foreground">Exemption up to ₹1,00,000</div>
                        )}
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">₹</span>
                        <Input
                          id={`capital-${type.id}`}
                          type="number"
                          value={capitalGains[type.id]}
                          onChange={(e) => handleCapitalGainsChange(type.id, Number(e.target.value))}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Deductions Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Category</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                          <TableHead className="text-right">Available in New Regime</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Object.entries(deductions)
                          .filter(([_, value]) => value > 0)
                          .map(([key, value]) => {
                            const category = DEDUCTION_CATEGORIES.find((c) => c.id === key)
                            return (
                              <TableRow key={key}>
                                <TableCell>{category?.name || key}</TableCell>
                                <TableCell className="text-right">{formatIndianCurrency(value)}</TableCell>
                                <TableCell className="text-right">
                                  {key === "standard_deduction" ? (
                                    <Check className="ml-auto h-4 w-4 text-green-500" />
                                  ) : (
                                    <X className="ml-auto h-4 w-4 text-red-500" />
                                  )}
                                </TableCell>
                              </TableRow>
                            )
                          })}
                        <TableRow>
                          <TableCell className="font-bold">Total Deductions</TableCell>
                          <TableCell className="text-right font-bold">
                            {formatIndianCurrency(totalDeductions)}
                          </TableCell>
                          <TableCell></TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>

                    {Object.values(capitalGains).some((val) => val > 0) && (
                      <>
                        <h4 className="font-medium mt-4 mb-2">Capital Gains Summary</h4>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Type</TableHead>
                              <TableHead className="text-right">Amount</TableHead>
                              <TableHead className="text-right">Tax Rate</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {Object.entries(capitalGains)
                              .filter(([_, value]) => value > 0)
                              .map(([key, value]) => {
                                const type = CAPITAL_GAINS_TYPES.find((t) => t.id === key)
                                return (
                                  <TableRow key={key}>
                                    <TableCell>{type?.name || key}</TableCell>
                                    <TableCell className="text-right">{formatIndianCurrency(value)}</TableCell>
                                    <TableCell className="text-right">
                                      {type?.rate ? `${type.rate * 100}%` : "As per slab"}
                                    </TableCell>
                                  </TableRow>
                                )
                              })}
                            <TableRow>
                              <TableCell className="font-bold">Total Capital Gains</TableCell>
                              <TableCell className="text-right font-bold">
                                {formatIndianCurrency(incomeSources.capital_gains)}
                              </TableCell>
                              <TableCell></TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </>
                    )}
                  </CardContent>
                </Card>

                <div className="text-sm text-muted-foreground">
                  <p className="mb-2">
                    <strong>New Tax Regime:</strong> Under the new tax regime, most deductions and exemptions are not
                    available, but tax rates are lower for certain income slabs.
                  </p>
                  <p>
                    <strong>Old Tax Regime:</strong> Allows for various deductions and exemptions, but generally has
                    higher tax rates.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Tax Regime Comparison</CardTitle>
                    <CardDescription>Compare your tax liability under both regimes</CardDescription>
                  </CardHeader>
                  <CardContent className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={taxComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={(value) => `₹${value.toLocaleString("en-IN")}`} />
                        <RechartsTooltip
                          formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Tax Amount"]}
                        />
                        <Legend />
                        <Bar dataKey="tax" name="Tax Amount" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                  <CardFooter>
                    <div className="w-full">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Recommended Regime:</span>
                        <span className="font-bold">{oldRegimeTax <= newRegimeTax ? "Old Regime" : "New Regime"}</span>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {oldRegimeTax <= newRegimeTax
                          ? `Save ${formatIndianCurrency(newRegimeTax - oldRegimeTax)} with Old Regime`
                          : `Save ${formatIndianCurrency(oldRegimeTax - newRegimeTax)} with New Regime`}
                      </div>
                    </div>
                  </CardFooter>
                </Card>
              </div>

              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Tax Slabs Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Old Regime</h4>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Income Range</TableHead>
                              <TableHead className="text-right">Rate</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {OLD_TAX_SLABS.map((slab, index) => (
                              <TableRow key={index}>
                                <TableCell>
                                  {formatIndianCurrency(slab.min)} -{" "}
                                  {slab.max === Number.POSITIVE_INFINITY ? "∞" : formatIndianCurrency(slab.max)}
                                </TableCell>
                                <TableCell className="text-right">{slab.rate * 100}%</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">New Regime</h4>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Income Range</TableHead>
                              <TableHead className="text-right">Rate</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {NEW_TAX_SLABS.map((slab, index) => (
                              <TableRow key={index}>
                                <TableCell>
                                  {formatIndianCurrency(slab.min)} -{" "}
                                  {slab.max === Number.POSITIVE_INFINITY ? "∞" : formatIndianCurrency(slab.max)}
                                </TableCell>
                                <TableCell className="text-right">{slab.rate * 100}%</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="text-sm text-muted-foreground">
                  <p className="mb-2">
                    <strong>Key Differences:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>New regime has more slabs with lower rates</li>
                    <li>Old regime allows for deductions and exemptions</li>
                    <li>Standard deduction of ₹50,000 is available in both regimes</li>
                    <li>Capital gains are taxed the same way in both regimes</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="report" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Tax Report for FY {financialYear}</h3>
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
                <h2 className="text-2xl font-bold">Income Tax Summary Report</h2>
                <p className="text-muted-foreground">Financial Year {financialYear}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-medium mb-2">Tax Regime Information</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Selected Regime:</span>
                      <span className="font-medium">{useNewRegime ? "New Tax Regime" : "Old Tax Regime"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Financial Year:</span>
                      <span className="font-medium">{financialYear}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Assessment Year:</span>
                      <span className="font-medium">
                        {financialYear.split("-")[0]}-{Number(financialYear.split("-")[1]) + 1}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Summary</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Income:</span>
                      <span className="font-medium">{formatIndianCurrency(taxCalculation.totalIncome)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Deductions:</span>
                      <span className="font-medium">{formatIndianCurrency(taxCalculation.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Taxable Income:</span>
                      <span className="font-medium">{formatIndianCurrency(taxCalculation.taxableIncome)}</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span>Total Tax:</span>
                      <span>{formatIndianCurrency(taxCalculation.totalTax)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-2">Income Sources</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {Object.entries(incomeSources)
                      .filter(([_, value]) => value > 0)
                      .map(([key, value]) => {
                        const source = INCOME_SOURCES.find((s) => s.id === key)
                        return (
                          <TableRow key={key}>
                            <TableCell>{source?.name || key}</TableCell>
                            <TableCell className="text-right">{formatIndianCurrency(value)}</TableCell>
                          </TableRow>
                        )
                      })}
                    <TableRow>
                      <TableCell className="font-bold">Total Income</TableCell>
                      <TableCell className="text-right font-bold">{formatIndianCurrency(totalIncome)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div>
                <h3 className="font-medium mb-2">Tax Calculation</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Component</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Basic Tax</TableCell>
                      <TableCell className="text-right">{formatIndianCurrency(taxCalculation.basicTax)}</TableCell>
                    </TableRow>
                    {taxCalculation.surcharge > 0 && (
                      <TableRow>
                        <TableCell>Surcharge</TableCell>
                        <TableCell className="text-right">{formatIndianCurrency(taxCalculation.surcharge)}</TableCell>
                      </TableRow>
                    )}
                    {taxCalculation.cess > 0 && (
                      <TableRow>
                        <TableCell>Health & Education Cess (4%)</TableCell>
                        <TableCell className="text-right">{formatIndianCurrency(taxCalculation.cess)}</TableCell>
                      </TableRow>
                    )}
                    <TableRow>
                      <TableCell className="font-bold">Total Tax</TableCell>
                      <TableCell className="text-right font-bold">
                        {formatIndianCurrency(taxCalculation.totalTax)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>TDS Already Paid</TableCell>
                      <TableCell className="text-right">{formatIndianCurrency(taxCalculation.tdsAmount)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold">Remaining Tax to Pay</TableCell>
                      <TableCell className="text-right font-bold">
                        {formatIndianCurrency(taxCalculation.remainingTax)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-medium mb-2">Tax Filing Information</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Recommended ITR Form:</span>
                      <span className="font-medium">
                        {ITR_FORMS.find((form) => form.id === getRecommendedITRForm())?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Due Date for Filing:</span>
                      <span className="font-medium">July 31, {financialYear.split("-")[1]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Advance Tax Applicable:</span>
                      <span className="font-medium">{taxCalculation.totalTax > 10000 ? "Yes" : "No"}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Tax Saving Opportunities</h3>
                  <div className="space-y-1 text-sm">
                    {!useNewRegime && deductions["80c"] < SECTION_80C_LIMIT && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Additional 80C Investment:</span>
                        <span className="font-medium">
                          {formatIndianCurrency(SECTION_80C_LIMIT - deductions["80c"])}
                        </span>
                      </div>
                    )}
                    {!useNewRegime && deductions["80d_self"] < 25000 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Additional Health Insurance:</span>
                        <span className="font-medium">{formatIndianCurrency(25000 - deductions["80d_self"])}</span>
                      </div>
                    )}
                    {!useNewRegime && deductions["nps"] < 50000 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Additional NPS Investment:</span>
                        <span className="font-medium">{formatIndianCurrency(50000 - deductions["nps"])}</span>
                      </div>
                    )}
                    {useNewRegime && oldRegimeTax < newRegimeTax && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Switch to Old Regime:</span>
                        <span className="font-medium">Save {formatIndianCurrency(newRegimeTax - oldRegimeTax)}</span>
                      </div>
                    )}
                    {!useNewRegime && newRegimeTax < oldRegimeTax && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Switch to New Regime:</span>
                        <span className="font-medium">Save {formatIndianCurrency(oldRegimeTax - newRegimeTax)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="text-xs text-muted-foreground border-t pt-4">
                <p>
                  This report is for estimation purposes only and does not constitute tax advice. Please consult with a
                  tax professional for accurate tax preparation.
                </p>
                <p className="mt-1">Generated on {new Date().toLocaleDateString()} by FinTrack Indian Tax Calculator</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="mr-2 h-4 w-4" />
          <span>Tax rates based on FY {financialYear} Indian Income Tax Act</span>
        </div>
        <Button variant="outline" size="sm">
          <FileText className="mr-2 h-4 w-4" />
          Tax Guide
        </Button>
      </CardFooter>
    </Card>
  )
}
