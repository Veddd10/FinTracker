"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { Download, Printer, FileText, Share2 } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { useCurrency } from "@/lib/currency-context"

export default function TaxReportPage() {
  const { formatCurrency } = useCurrency()

  const handleGenerateReport = () => {
    toast({
      title: "Report Generated",
      description: "Your tax report has been generated successfully.",
    })
  }

  const handleDownloadPDF = () => {
    toast({
      title: "Download Started",
      description: "Your tax report PDF is being downloaded.",
    })
  }

  const handlePrint = () => {
    toast({
      title: "Printing",
      description: "Sending tax report to printer.",
    })
  }

  const handleShare = () => {
    toast({
      title: "Share Options",
      description: "Choose how you want to share your tax report.",
    })
  }

  // Sample data for the tax breakdown chart
  const taxBreakdownData = [
    { name: "Income Tax", value: 95000 },
    { name: "Surcharge", value: 0 },
    { name: "Education Cess", value: 3800 },
    { name: "Interest", value: 0 },
  ]

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"]

  return (
    <DashboardShell>
      <DashboardHeader heading="Tax Report" text="View and download your comprehensive tax reports" />

      <div className="flex justify-end mb-4 gap-2">
        <Button variant="outline" size="sm" onClick={handlePrint}>
          <Printer className="mr-2 h-4 w-4" />
          Print
        </Button>
        <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
          <Download className="mr-2 h-4 w-4" />
          Download PDF
        </Button>
        <Button variant="outline" size="sm" onClick={handleShare}>
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>

      <Tabs defaultValue="summary" className="space-y-4">
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="detailed">Detailed Report</TabsTrigger>
          <TabsTrigger value="history">Tax History</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <Card>
            <CardHeader>
              <CardTitle>Tax Summary Report</CardTitle>
              <CardDescription>Financial Year 2023-24 (Assessment Year 2024-25)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-medium mb-2">Income Details</h3>
                  <Table>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Salary Income</TableCell>
                        <TableCell className="text-right">{formatCurrency(1200000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Interest Income</TableCell>
                        <TableCell className="text-right">{formatCurrency(50000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Rental Income</TableCell>
                        <TableCell className="text-right">{formatCurrency(180000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Capital Gains</TableCell>
                        <TableCell className="text-right">{formatCurrency(75000)}</TableCell>
                      </TableRow>
                      <TableRow className="font-bold">
                        <TableCell>Gross Total Income</TableCell>
                        <TableCell className="text-right">{formatCurrency(1505000)}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Deductions</h3>
                  <Table>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Section 80C</TableCell>
                        <TableCell className="text-right">{formatCurrency(150000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Section 80D</TableCell>
                        <TableCell className="text-right">{formatCurrency(25000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Section 80G</TableCell>
                        <TableCell className="text-right">{formatCurrency(10000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Home Loan Interest</TableCell>
                        <TableCell className="text-right">{formatCurrency(200000)}</TableCell>
                      </TableRow>
                      <TableRow className="font-bold">
                        <TableCell>Total Deductions</TableCell>
                        <TableCell className="text-right">{formatCurrency(385000)}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-medium mb-2">Tax Calculation</h3>
                  <Table>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Taxable Income</TableCell>
                        <TableCell className="text-right">{formatCurrency(1120000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Income Tax</TableCell>
                        <TableCell className="text-right">{formatCurrency(95000)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Surcharge</TableCell>
                        <TableCell className="text-right">{formatCurrency(0)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Education Cess (4%)</TableCell>
                        <TableCell className="text-right">{formatCurrency(3800)}</TableCell>
                      </TableRow>
                      <TableRow className="font-bold">
                        <TableCell>Total Tax Liability</TableCell>
                        <TableCell className="text-right">{formatCurrency(98800)}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Tax Breakdown</h3>
                  <div className="h-[200px]">
                    <ChartContainer
                      config={{
                        value: {
                          label: "Amount",
                          color: "hsl(var(--chart-1))",
                        },
                      }}
                      className="h-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={taxBreakdownData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {taxBreakdownData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => formatCurrency(value as number)} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Tax Payment Status</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Payment Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>TDS (Salary)</TableCell>
                      <TableCell>Various</TableCell>
                      <TableCell className="text-right">{formatCurrency(85000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>TDS (Interest)</TableCell>
                      <TableCell>Various</TableCell>
                      <TableCell className="text-right">{formatCurrency(5000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Advance Tax</TableCell>
                      <TableCell>15/03/2023</TableCell>
                      <TableCell className="text-right">{formatCurrency(8800)}</TableCell>
                    </TableRow>
                    <TableRow className="font-bold">
                      <TableCell>Total Tax Paid</TableCell>
                      <TableCell></TableCell>
                      <TableCell className="text-right">{formatCurrency(98800)}</TableCell>
                    </TableRow>
                    <TableRow className="font-bold">
                      <TableCell>Remaining Tax to Pay</TableCell>
                      <TableCell></TableCell>
                      <TableCell className="text-right">{formatCurrency(0)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <p className="text-xs text-muted-foreground">
                This report is for estimation purposes only. Please consult with a tax professional for accurate tax
                preparation.
              </p>
              <p className="text-xs text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="detailed">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Tax Report</CardTitle>
              <CardDescription>Comprehensive breakdown of your tax calculation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Income Details (Breakup)</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Income Source</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Salary</TableCell>
                      <TableCell>Basic Salary</TableCell>
                      <TableCell className="text-right">{formatCurrency(600000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell>HRA</TableCell>
                      <TableCell className="text-right">{formatCurrency(240000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell>Special Allowance</TableCell>
                      <TableCell className="text-right">{formatCurrency(300000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell>Transport Allowance</TableCell>
                      <TableCell className="text-right">{formatCurrency(60000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Interest</TableCell>
                      <TableCell>Savings Account</TableCell>
                      <TableCell className="text-right">{formatCurrency(15000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell>Fixed Deposits</TableCell>
                      <TableCell className="text-right">{formatCurrency(35000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Rental</TableCell>
                      <TableCell>Residential Property</TableCell>
                      <TableCell className="text-right">{formatCurrency(180000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Capital Gains</TableCell>
                      <TableCell>Short Term (Equity)</TableCell>
                      <TableCell className="text-right">{formatCurrency(75000)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Deductions (Breakup)</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Section</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">80C</TableCell>
                      <TableCell>EPF Contribution</TableCell>
                      <TableCell className="text-right">{formatCurrency(72000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell>ELSS Investment</TableCell>
                      <TableCell className="text-right">{formatCurrency(50000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell>Life Insurance Premium</TableCell>
                      <TableCell className="text-right">{formatCurrency(28000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">80D</TableCell>
                      <TableCell>Health Insurance Premium (Self)</TableCell>
                      <TableCell className="text-right">{formatCurrency(15000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell>Health Insurance Premium (Parents)</TableCell>
                      <TableCell className="text-right">{formatCurrency(10000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">80G</TableCell>
                      <TableCell>Charitable Donations</TableCell>
                      <TableCell className="text-right">{formatCurrency(10000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">24(b)</TableCell>
                      <TableCell>Home Loan Interest</TableCell>
                      <TableCell className="text-right">{formatCurrency(200000)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Tax Calculation (Slab-wise)</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Income Slab</TableHead>
                      <TableHead>Rate</TableHead>
                      <TableHead className="text-right">Tax Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Up to ₹2,50,000</TableCell>
                      <TableCell>0%</TableCell>
                      <TableCell className="text-right">{formatCurrency(0)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>₹2,50,001 to ₹5,00,000</TableCell>
                      <TableCell>5%</TableCell>
                      <TableCell className="text-right">{formatCurrency(12500)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>₹5,00,001 to ₹10,00,000</TableCell>
                      <TableCell>20%</TableCell>
                      <TableCell className="text-right">{formatCurrency(100000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Above ₹10,00,000</TableCell>
                      <TableCell>30%</TableCell>
                      <TableCell className="text-right">{formatCurrency(36000)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Education Cess (4%)</TableCell>
                      <TableCell>4%</TableCell>
                      <TableCell className="text-right">{formatCurrency(5940)}</TableCell>
                    </TableRow>
                    <TableRow className="font-bold">
                      <TableCell>Total Tax</TableCell>
                      <TableCell></TableCell>
                      <TableCell className="text-right">{formatCurrency(154440)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline" onClick={handleGenerateReport}>
                <FileText className="mr-2 h-4 w-4" />
                Generate Full Report
              </Button>
              <Button variant="outline" onClick={handleDownloadPDF}>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Tax History</CardTitle>
              <CardDescription>Your tax payment history over the years</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Financial Year</TableHead>
                    <TableHead>Assessment Year</TableHead>
                    <TableHead>Gross Income</TableHead>
                    <TableHead>Taxable Income</TableHead>
                    <TableHead>Tax Paid</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>2023-24</TableCell>
                    <TableCell>2024-25</TableCell>
                    <TableCell>{formatCurrency(1505000)}</TableCell>
                    <TableCell>{formatCurrency(1120000)}</TableCell>
                    <TableCell>{formatCurrency(98800)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2022-23</TableCell>
                    <TableCell>2023-24</TableCell>
                    <TableCell>{formatCurrency(1350000)}</TableCell>
                    <TableCell>{formatCurrency(980000)}</TableCell>
                    <TableCell>{formatCurrency(78000)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2021-22</TableCell>
                    <TableCell>2022-23</TableCell>
                    <TableCell>{formatCurrency(1200000)}</TableCell>
                    <TableCell>{formatCurrency(850000)}</TableCell>
                    <TableCell>{formatCurrency(62000)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2020-21</TableCell>
                    <TableCell>2021-22</TableCell>
                    <TableCell>{formatCurrency(1050000)}</TableCell>
                    <TableCell>{formatCurrency(720000)}</TableCell>
                    <TableCell>{formatCurrency(48000)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
