"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatIndianCurrency } from "@/lib/gst-utils"
import { Download, FileText, Upload } from "lucide-react"

// Mock data for demonstration
const mockSalesData = [
  {
    id: "1",
    invoiceNo: "INV/2023/001",
    date: "2023-04-05",
    buyerGSTIN: "27AAPFU0939F1ZV",
    value: 10000,
    taxableValue: 8475,
    igst: 0,
    cgst: 762.75,
    sgst: 762.75,
    total: 10000,
  },
  {
    id: "2",
    invoiceNo: "INV/2023/002",
    date: "2023-04-12",
    buyerGSTIN: "29AADCB2230M1ZP",
    value: 25000,
    taxableValue: 21186,
    igst: 3814,
    cgst: 0,
    sgst: 0,
    total: 25000,
  },
  {
    id: "3",
    invoiceNo: "INV/2023/003",
    date: "2023-04-18",
    buyerGSTIN: "27AAPFU0939F1ZV",
    value: 15000,
    taxableValue: 12712,
    igst: 0,
    cgst: 1144,
    sgst: 1144,
    total: 15000,
  },
]

const mockPurchaseData = [
  {
    id: "1",
    invoiceNo: "S/INV/456",
    date: "2023-04-03",
    sellerGSTIN: "27AADCB2230M1ZP",
    value: 5000,
    taxableValue: 4237,
    igst: 0,
    cgst: 381.5,
    sgst: 381.5,
    total: 5000,
    eligible: true,
  },
  {
    id: "2",
    invoiceNo: "S/INV/789",
    date: "2023-04-10",
    sellerGSTIN: "29AAACC1206D1ZQ",
    value: 12000,
    taxableValue: 10169,
    igst: 1831,
    cgst: 0,
    sgst: 0,
    total: 12000,
    eligible: true,
  },
  {
    id: "3",
    invoiceNo: "S/INV/101",
    date: "2023-04-22",
    sellerGSTIN: "27AADCB2230M1ZP",
    value: 8000,
    taxableValue: 6780,
    igst: 0,
    cgst: 610,
    sgst: 610,
    total: 8000,
    eligible: false,
  },
]

export function GSTReturnsAssistant() {
  const [activeTab, setActiveTab] = useState("gstr1")
  const [selectedMonth, setSelectedMonth] = useState("04")
  const [selectedYear, setSelectedYear] = useState("2023")

  const months = [
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ]

  const years = ["2023", "2022", "2021", "2020"]

  // Calculate summary for GSTR-1
  const gstr1Summary = {
    totalInvoices: mockSalesData.length,
    totalValue: mockSalesData.reduce((sum, item) => sum + item.value, 0),
    totalTaxableValue: mockSalesData.reduce((sum, item) => sum + item.taxableValue, 0),
    totalIGST: mockSalesData.reduce((sum, item) => sum + item.igst, 0),
    totalCGST: mockSalesData.reduce((sum, item) => sum + item.cgst, 0),
    totalSGST: mockSalesData.reduce((sum, item) => sum + item.sgst, 0),
  }

  // Calculate summary for GSTR-3B
  const eligiblePurchases = mockPurchaseData.filter((item) => item.eligible)
  const gstr3bSummary = {
    // Outward supplies
    outwardSupplies: gstr1Summary.totalValue,
    outwardIGST: gstr1Summary.totalIGST,
    outwardCGST: gstr1Summary.totalCGST,
    outwardSGST: gstr1Summary.totalSGST,

    // Inward supplies
    totalPurchases: mockPurchaseData.reduce((sum, item) => sum + item.value, 0),
    eligibleITC: eligiblePurchases.reduce((sum, item) => sum + item.value, 0),
    itcIGST: eligiblePurchases.reduce((sum, item) => sum + item.igst, 0),
    itcCGST: eligiblePurchases.reduce((sum, item) => sum + item.cgst, 0),
    itcSGST: eligiblePurchases.reduce((sum, item) => sum + item.sgst, 0),

    // Tax payable
    payableIGST: Math.max(0, gstr1Summary.totalIGST - eligiblePurchases.reduce((sum, item) => sum + item.igst, 0)),
    payableCGST: Math.max(0, gstr1Summary.totalCGST - eligiblePurchases.reduce((sum, item) => sum + item.cgst, 0)),
    payableSGST: Math.max(0, gstr1Summary.totalSGST - eligiblePurchases.reduce((sum, item) => sum + item.sgst, 0)),
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>GST Returns Assistant</CardTitle>
        <CardDescription>Prepare data for your GSTR-1 and GSTR-3B filings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Select Period</h3>
            <div className="flex gap-2">
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" /> Import Transactions
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="gstr1">GSTR-1 (Outward Supplies)</TabsTrigger>
            <TabsTrigger value="gstr3b">GSTR-3B (Return)</TabsTrigger>
          </TabsList>

          <TabsContent value="gstr1" className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="py-4">
                  <CardTitle className="text-base">Total Invoices</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{gstr1Summary.totalInvoices}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-4">
                  <CardTitle className="text-base">Total Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{formatIndianCurrency(gstr1Summary.totalValue)}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-4">
                  <CardTitle className="text-base">Total Tax</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">
                    {formatIndianCurrency(gstr1Summary.totalIGST + gstr1Summary.totalCGST + gstr1Summary.totalSGST)}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice No.</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Buyer GSTIN</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Taxable Value</TableHead>
                  <TableHead>IGST</TableHead>
                  <TableHead>CGST</TableHead>
                  <TableHead>SGST</TableHead>
                  <TableHead>Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSalesData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.invoiceNo}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.buyerGSTIN}</TableCell>
                    <TableCell>{formatIndianCurrency(item.value)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.taxableValue)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.igst)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.cgst)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.sgst)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.total)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex justify-end gap-2">
              <Button variant="outline">
                <FileText className="h-4 w-4 mr-2" /> Preview GSTR-1
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" /> Export JSON
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="gstr3b" className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Outward Supplies (Sales)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Total Value:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.outwardSupplies)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>IGST:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.outwardIGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CGST:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.outwardCGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SGST:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.outwardSGST)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Input Tax Credit (Purchases)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Total Purchases:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.totalPurchases)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Eligible ITC:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.eligibleITC)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>IGST Credit:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.itcIGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CGST Credit:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.itcCGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SGST Credit:</span>
                      <span>{formatIndianCurrency(gstr3bSummary.itcSGST)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">Tax Payable</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>IGST Payable:</span>
                      <span className="font-bold">{formatIndianCurrency(gstr3bSummary.payableIGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CGST Payable:</span>
                      <span className="font-bold">{formatIndianCurrency(gstr3bSummary.payableCGST)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SGST Payable:</span>
                      <span className="font-bold">{formatIndianCurrency(gstr3bSummary.payableSGST)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span>Total Tax Payable:</span>
                      <span className="font-bold">
                        {formatIndianCurrency(
                          gstr3bSummary.payableIGST + gstr3bSummary.payableCGST + gstr3bSummary.payableSGST,
                        )}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice No.</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Seller GSTIN</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Taxable Value</TableHead>
                  <TableHead>IGST</TableHead>
                  <TableHead>CGST</TableHead>
                  <TableHead>SGST</TableHead>
                  <TableHead>ITC Eligible</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPurchaseData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.invoiceNo}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.sellerGSTIN}</TableCell>
                    <TableCell>{formatIndianCurrency(item.value)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.taxableValue)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.igst)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.cgst)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.sgst)}</TableCell>
                    <TableCell>{item.eligible ? "Yes" : "No"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex justify-end gap-2">
              <Button variant="outline">
                <FileText className="h-4 w-4 mr-2" /> Preview GSTR-3B
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" /> Export JSON
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground">
          Note: This is a simplified GST returns assistant. For complex scenarios, please consult with a tax
          professional.
        </p>
      </CardFooter>
    </Card>
  )
}
