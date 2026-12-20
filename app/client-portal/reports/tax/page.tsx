"use client"

import { useState } from "react"
import { ClientAuthGuard } from "@/components/client-portal/client-auth-guard"
import { ClientPortalShell } from "@/components/client-portal/client-portal-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download, Filter, Eye, Printer } from "lucide-react"

export default function TaxReportingPage() {
  return (
    <ClientAuthGuard>
      <ClientPortalShell>
        <TaxReporting />
      </ClientPortalShell>
    </ClientAuthGuard>
  )
}

function TaxReporting() {
  const [taxYear, setTaxYear] = useState("2023")

  // Mock data
  const taxDocuments = [
    {
      id: "1099-div-2023",
      name: "Form 1099-DIV",
      description: "Dividends and Distributions",
      year: "2023",
      dateAvailable: "January 31, 2024",
      status: "available",
      size: "245 KB",
    },
    {
      id: "1099-b-2023",
      name: "Form 1099-B",
      description: "Proceeds from Broker Transactions",
      year: "2023",
      dateAvailable: "February 15, 2024",
      status: "available",
      size: "312 KB",
    },
    {
      id: "1099-int-2023",
      name: "Form 1099-INT",
      description: "Interest Income",
      year: "2023",
      dateAvailable: "January 31, 2024",
      status: "available",
      size: "198 KB",
    },
    {
      id: "1099-r-2023",
      name: "Form 1099-R",
      description: "Distributions From Retirement Plans",
      year: "2023",
      dateAvailable: "January 31, 2024",
      status: "available",
      size: "210 KB",
    },
    {
      id: "5498-2023",
      name: "Form 5498",
      description: "IRA Contribution Information",
      year: "2023",
      dateAvailable: "May 31, 2024",
      status: "pending",
      size: "-",
    },
  ]

  const taxLotSales = [
    {
      id: "sale-1",
      security: "Apple Inc.",
      ticker: "AAPL",
      saleDate: "2023-03-15",
      proceeds: 15420.75,
      costBasis: 12500.0,
      gainLoss: 2920.75,
      term: "Long-term",
    },
    {
      id: "sale-2",
      security: "Microsoft Corp.",
      ticker: "MSFT",
      saleDate: "2023-06-22",
      proceeds: 8750.5,
      costBasis: 7200.0,
      gainLoss: 1550.5,
      term: "Long-term",
    },
    {
      id: "sale-3",
      security: "Tesla Inc.",
      ticker: "TSLA",
      saleDate: "2023-09-05",
      proceeds: 6300.25,
      costBasis: 7100.0,
      gainLoss: -799.75,
      term: "Short-term",
    },
    {
      id: "sale-4",
      security: "Vanguard Total Stock Market ETF",
      ticker: "VTI",
      saleDate: "2023-11-18",
      proceeds: 22450.0,
      costBasis: 19800.0,
      gainLoss: 2650.0,
      term: "Long-term",
    },
  ]

  const dividendIncome = [
    {
      id: "div-1",
      security: "Vanguard High Dividend Yield ETF",
      ticker: "VYM",
      paymentDate: "2023-03-25",
      amount: 875.5,
      type: "Qualified",
    },
    {
      id: "div-2",
      security: "Johnson & Johnson",
      ticker: "JNJ",
      paymentDate: "2023-06-06",
      amount: 320.25,
      type: "Qualified",
    },
    {
      id: "div-3",
      security: "Vanguard Total Bond Market ETF",
      ticker: "BND",
      paymentDate: "2023-09-12",
      amount: 650.75,
      type: "Non-qualified",
    },
    {
      id: "div-4",
      security: "Procter & Gamble Co.",
      ticker: "PG",
      paymentDate: "2023-11-15",
      amount: 245.0,
      type: "Qualified",
    },
  ]

  const taxYears = ["2023", "2022", "2021", "2020", "2019"]

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tax Center</h1>
          <p className="text-muted-foreground">Access and download your tax documents and reports</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={taxYear} onValueChange={setTaxYear}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              {taxYears.map((year) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="documents" className="space-y-4">
        <TabsList>
          <TabsTrigger value="documents">Tax Documents</TabsTrigger>
          <TabsTrigger value="realized">Realized Gains/Losses</TabsTrigger>
          <TabsTrigger value="income">Dividend Income</TabsTrigger>
          <TabsTrigger value="summary">Tax Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tax Documents for {taxYear}</CardTitle>
              <CardDescription>Official tax forms and statements for your tax filing</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Date Available</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {taxDocuments.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium">{doc.name}</TableCell>
                      <TableCell>{doc.description}</TableCell>
                      <TableCell>{doc.dateAvailable}</TableCell>
                      <TableCell>
                        {doc.status === "available" ? (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Available
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                            Pending
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{doc.size}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {doc.status === "available" ? (
                            <>
                              <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Printer className="h-4 w-4" />
                              </Button>
                            </>
                          ) : (
                            <span className="text-sm text-muted-foreground">Not yet available</span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="ml-auto">
                <Download className="mr-2 h-4 w-4" />
                Download All Available Documents
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="realized" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <CardTitle>Realized Gains & Losses ({taxYear})</CardTitle>
                  <CardDescription>Securities sold during the tax year</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Security</TableHead>
                    <TableHead>Sale Date</TableHead>
                    <TableHead>Proceeds</TableHead>
                    <TableHead>Cost Basis</TableHead>
                    <TableHead>Gain/Loss</TableHead>
                    <TableHead>Term</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {taxLotSales.map((sale) => (
                    <TableRow key={sale.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{sale.security}</div>
                          <div className="text-sm text-muted-foreground">{sale.ticker}</div>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(sale.saleDate)}</TableCell>
                      <TableCell>{formatCurrency(sale.proceeds)}</TableCell>
                      <TableCell>{formatCurrency(sale.costBasis)}</TableCell>
                      <TableCell className={sale.gainLoss >= 0 ? "text-green-500" : "text-red-500"}>
                        {formatCurrency(sale.gainLoss)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            sale.term === "Long-term"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-purple-50 text-purple-700 border-purple-200"
                          }
                        >
                          {sale.term}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div>
                <div className="text-sm font-medium">
                  Total Gain/Loss: <span className="text-green-500">{formatCurrency(6321.5)}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Long-term: <span className="text-green-500">{formatCurrency(7121.25)}</span> | Short-term:{" "}
                  <span className="text-red-500">{formatCurrency(-799.75)}</span>
                </div>
              </div>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="income" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <CardTitle>Dividend Income ({taxYear})</CardTitle>
                  <CardDescription>Dividends and distributions received</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Security</TableHead>
                    <TableHead>Payment Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Type</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dividendIncome.map((dividend) => (
                    <TableRow key={dividend.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{dividend.security}</div>
                          <div className="text-sm text-muted-foreground">{dividend.ticker}</div>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(dividend.paymentDate)}</TableCell>
                      <TableCell>{formatCurrency(dividend.amount)}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            dividend.type === "Qualified"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : "bg-blue-50 text-blue-700 border-blue-200"
                          }
                        >
                          {dividend.type}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div>
                <div className="text-sm font-medium">Total Dividends: {formatCurrency(2091.5)}</div>
                <div className="text-sm text-muted-foreground">
                  Qualified: {formatCurrency(1440.75)} | Non-qualified: {formatCurrency(650.75)}
                </div>
              </div>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tax Summary for {taxYear}</CardTitle>
              <CardDescription>Overview of taxable events and implications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Capital Gains</h3>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span>Short-term:</span>
                      <span className="text-red-500">{formatCurrency(-799.75)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Long-term:</span>
                      <span className="text-green-500">{formatCurrency(7121.25)}</span>
                    </div>
                    <div className="flex justify-between font-medium pt-2 border-t">
                      <span>Net Capital Gain:</span>
                      <span className="text-green-500">{formatCurrency(6321.5)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Dividend Income</h3>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span>Qualified:</span>
                      <span>{formatCurrency(1440.75)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Non-qualified:</span>
                      <span>{formatCurrency(650.75)}</span>
                    </div>
                    <div className="flex justify-between font-medium pt-2 border-t">
                      <span>Total Dividends:</span>
                      <span>{formatCurrency(2091.5)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Interest Income</h3>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span>Taxable Interest:</span>
                      <span>{formatCurrency(325.42)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Tax-exempt Interest:</span>
                      <span>{formatCurrency(150.0)}</span>
                    </div>
                    <div className="flex justify-between font-medium pt-2 border-t">
                      <span>Total Interest:</span>
                      <span>{formatCurrency(475.42)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-muted rounded-lg">
                <h3 className="text-lg font-medium mb-4">Estimated Tax Impact</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Short-term Capital Gains (Ordinary Income):</span>
                    <span className="text-red-500">{formatCurrency(-799.75)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Long-term Capital Gains (15% rate):</span>
                    <span className="text-green-500">{formatCurrency(7121.25)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Qualified Dividends (15% rate):</span>
                    <span>{formatCurrency(1440.75)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Non-qualified Dividends (Ordinary Income):</span>
                    <span>{formatCurrency(650.75)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxable Interest (Ordinary Income):</span>
                    <span>{formatCurrency(325.42)}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 border-t">
                    <span>Estimated Tax Liability:</span>
                    <span>{formatCurrency(1436.85)}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Note: This is an estimate only. Please consult with a tax professional for accurate tax advice.
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="ml-auto">
                <Download className="mr-2 h-4 w-4" />
                Download Tax Summary
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
