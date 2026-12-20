"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Download, Printer } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

// Sample tax slabs for old regime
const OLD_TAX_SLABS = [
  { min: 0, max: 250000, rate: 0 },
  { min: 250000, max: 500000, rate: 0.05 },
  { min: 500000, max: 1000000, rate: 0.2 },
  { min: 1000000, max: Number.POSITIVE_INFINITY, rate: 0.3 },
]

// Sample tax slabs for new regime
const NEW_TAX_SLABS = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300000, max: 600000, rate: 0.05 },
  { min: 600000, max: 900000, rate: 0.1 },
  { min: 900000, max: 1200000, rate: 0.15 },
  { min: 1200000, max: 1500000, rate: 0.2 },
  { min: 1500000, max: Number.POSITIVE_INFINITY, rate: 0.3 },
]

// Format currency in Indian format
const formatIndianCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function TaxDeductionsPage() {
  const handleGenerateTaxReport = () => {
    toast({
      title: "Tax Report Generated",
      description: "Your tax report has been generated and is ready for download.",
    })
  }

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Tax Deductions & Comparison"
        text="Analyze your tax deductions and compare tax regimes"
      />

      <Tabs defaultValue="deductions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="deductions" className="cursor-pointer">
            Deductions
          </TabsTrigger>
          <TabsTrigger value="comparison" className="cursor-pointer">
            Tax Comparison
          </TabsTrigger>
          <TabsTrigger value="report" className="cursor-pointer">
            Tax Report
          </TabsTrigger>
        </TabsList>

        <TabsContent value="deductions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Available Tax Deductions</CardTitle>
              <CardDescription>Common deductions available under the old tax regime</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Deduction</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>Maximum Limit</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Section 80C Investments</TableCell>
                    <TableCell>80C</TableCell>
                    <TableCell>₹1,50,000</TableCell>
                    <TableCell>EPF, PPF, ELSS, Life Insurance, etc.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Health Insurance Premium</TableCell>
                    <TableCell>80D</TableCell>
                    <TableCell>₹25,000 (Self) + ₹50,000 (Parents)</TableCell>
                    <TableCell>Premium paid for health insurance</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Home Loan Interest</TableCell>
                    <TableCell>24(b)</TableCell>
                    <TableCell>₹2,00,000</TableCell>
                    <TableCell>Interest paid on housing loan</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Education Loan Interest</TableCell>
                    <TableCell>80E</TableCell>
                    <TableCell>No Limit</TableCell>
                    <TableCell>Interest paid on education loan</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">NPS Contribution</TableCell>
                    <TableCell>80CCD(1B)</TableCell>
                    <TableCell>₹50,000</TableCell>
                    <TableCell>Additional deduction for NPS contribution</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Donations</TableCell>
                    <TableCell>80G</TableCell>
                    <TableCell>Varies</TableCell>
                    <TableCell>Donations to approved institutions</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tax Regime Comparison</CardTitle>
              <CardDescription>Compare old and new tax regimes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-medium mb-2">Old Regime</h3>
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
                  <div className="mt-4 text-sm">
                    <p className="font-medium">Advantages:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li>Allows for various deductions and exemptions</li>
                      <li>Better for those with significant tax-saving investments</li>
                      <li>Beneficial for home loan borrowers</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">New Regime</h3>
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
                  <div className="mt-4 text-sm">
                    <p className="font-medium">Advantages:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li>Lower tax rates for certain income brackets</li>
                      <li>Simpler tax calculation with fewer deductions</li>
                      <li>Better for those with limited tax-saving investments</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="report" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Tax Report</CardTitle>
                  <CardDescription>Generate and download your tax report</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleGenerateTaxReport}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateTaxReport}>
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-md p-6 space-y-6">
                <div className="text-center border-b pb-4">
                  <h2 className="text-2xl font-bold">Income Tax Summary Report</h2>
                  <p className="text-muted-foreground">Financial Year 2023-24</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="font-medium mb-2">Tax Regime Information</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Selected Regime:</span>
                        <span className="font-medium">Old Tax Regime</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Financial Year:</span>
                        <span className="font-medium">2023-24</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Assessment Year:</span>
                        <span className="font-medium">2024-25</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Summary</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Income:</span>
                        <span className="font-medium">₹12,00,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Deductions:</span>
                        <span className="font-medium">₹2,50,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Taxable Income:</span>
                        <span className="font-medium">₹9,50,000</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>Total Tax:</span>
                        <span>₹1,12,500</span>
                      </div>
                    </div>
                  </div>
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
                        <TableCell className="text-right">₹1,05,000</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Health & Education Cess (4%)</TableCell>
                        <TableCell className="text-right">₹4,200</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold">Total Tax</TableCell>
                        <TableCell className="text-right font-bold">₹1,09,200</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>TDS Already Paid</TableCell>
                        <TableCell className="text-right">₹90,000</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold">Remaining Tax to Pay</TableCell>
                        <TableCell className="text-right font-bold">₹19,200</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                <div className="text-xs text-muted-foreground border-t pt-4">
                  <p>
                    This report is for estimation purposes only and does not constitute tax advice. Please consult with
                    a tax professional for accurate tax preparation.
                  </p>
                  <p className="mt-1">Generated on {new Date().toLocaleDateString()} by FinTrack Tax Calculator</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
