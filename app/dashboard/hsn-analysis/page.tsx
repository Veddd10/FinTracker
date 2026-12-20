"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download, Search, FileText } from "lucide-react"
import { useState } from "react"
import { toast } from "@/components/ui/use-toast"

// Sample HSN data
const HSN_DATA = [
  { code: "8471", description: "Computers and peripherals", gstRate: 18, transactions: 12, totalValue: 245000 },
  {
    code: "8517",
    description: "Telephones and communication devices",
    gstRate: 18,
    transactions: 8,
    totalValue: 180000,
  },
  { code: "8528", description: "Monitors and projectors", gstRate: 28, transactions: 5, totalValue: 120000 },
  { code: "4901", description: "Books and printed matter", gstRate: 5, transactions: 15, totalValue: 45000 },
  { code: "8504", description: "Transformers and converters", gstRate: 18, transactions: 3, totalValue: 75000 },
  { code: "9403", description: "Furniture", gstRate: 18, transactions: 7, totalValue: 135000 },
  { code: "8443", description: "Printers and copiers", gstRate: 28, transactions: 4, totalValue: 95000 },
  { code: "8473", description: "Parts for computers", gstRate: 18, transactions: 9, totalValue: 110000 },
  { code: "8544", description: "Insulated wire and cables", gstRate: 18, transactions: 6, totalValue: 65000 },
  { code: "8523", description: "Storage devices", gstRate: 18, transactions: 10, totalValue: 85000 },
]

export default function HSNAnalysisPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredData, setFilteredData] = useState(HSN_DATA)

  const handleSearch = () => {
    if (!searchTerm) {
      setFilteredData(HSN_DATA)
      return
    }

    const filtered = HSN_DATA.filter(
      (item) => item.code.includes(searchTerm) || item.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredData(filtered)
  }

  const handleDownload = () => {
    toast({
      title: "HSN Report Downloaded",
      description: "Your HSN analysis report has been downloaded successfully.",
    })
  }

  const handlePreview = () => {
    toast({
      title: "HSN Report Preview",
      description: "Generating preview of your HSN analysis report.",
    })
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="HSN Code Analysis" text="Analyze your transactions by HSN/SAC codes" />

      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <div className="flex gap-2 w-full md:w-1/2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by HSN code or description..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <Button onClick={handleSearch}>Search</Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePreview}>
            <FileText className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>HSN Code Analysis</CardTitle>
          <CardDescription>Breakdown of transactions by HSN/SAC codes</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>HSN Code</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">GST Rate</TableHead>
                <TableHead className="text-right">Transactions</TableHead>
                <TableHead className="text-right">Total Value</TableHead>
                <TableHead className="text-right">GST Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.code} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{item.description}</TableCell>
                  <TableCell className="text-right">{item.gstRate}%</TableCell>
                  <TableCell className="text-right">{item.transactions}</TableCell>
                  <TableCell className="text-right">₹{item.totalValue.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    ₹{Math.round(item.totalValue * (item.gstRate / 100)).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredData.reduce((sum, item) => sum + item.transactions, 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{filteredData.reduce((sum, item) => sum + item.totalValue, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total GST</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹
              {filteredData
                .reduce((sum, item) => sum + Math.round(item.totalValue * (item.gstRate / 100)), 0)
                .toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
