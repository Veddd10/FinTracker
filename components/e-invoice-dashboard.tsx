"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  type EInvoice,
  type EInvoiceStatus,
  calculateEInvoiceSummary,
  generateMockEInvoices,
  getStateName,
} from "@/lib/e-invoice-utils"
import { BarChart3, CheckCircle2, Download, FileText, Filter, QrCode, RefreshCcw, Search } from "lucide-react"
import { formatIndianCurrency as formatCurrency } from "@/lib/gst-utils"

export function EInvoiceDashboard() {
  // Generate mock data
  const [invoices, setInvoices] = useState<EInvoice[]>(generateMockEInvoices(20))
  const [filteredInvoices, setFilteredInvoices] = useState<EInvoice[]>(invoices)
  const [activeTab, setActiveTab] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [dateRange, setDateRange] = useState<{ from: string; to: string }>({
    from: "",
    to: "",
  })

  const summary = calculateEInvoiceSummary(invoices)

  // Filter invoices based on tab, search term, and date range
  const filterInvoices = () => {
    let filtered = [...invoices]

    // Filter by status (tab)
    if (activeTab !== "all") {
      filtered = filtered.filter((invoice) => invoice.status === activeTab)
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (invoice) =>
          invoice.invoiceNumber.toLowerCase().includes(term) ||
          invoice.supplierLegalName.toLowerCase().includes(term) ||
          invoice.recipientLegalName.toLowerCase().includes(term) ||
          (invoice.irn && invoice.irn.toLowerCase().includes(term)),
      )
    }

    // Filter by date range
    if (dateRange.from) {
      filtered = filtered.filter((invoice) => new Date(invoice.invoiceDate) >= new Date(dateRange.from))
    }

    if (dateRange.to) {
      filtered = filtered.filter((invoice) => new Date(invoice.invoiceDate) <= new Date(dateRange.to))
    }

    setFilteredInvoices(filtered)
  }

  // Handle tab change
  const handleTabChange = (value: string) => {
    setActiveTab(value)
    setTimeout(filterInvoices, 0)
  }

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    filterInvoices()
  }

  // Reset filters
  const resetFilters = () => {
    setSearchTerm("")
    setDateRange({ from: "", to: "" })
    setActiveTab("all")
    setFilteredInvoices(invoices)
  }

  // Refresh data
  const refreshData = () => {
    const newInvoices = generateMockEInvoices(20)
    setInvoices(newInvoices)
    setFilteredInvoices(newInvoices)
  }

  // Get status badge
  const getStatusBadge = (status: EInvoiceStatus) => {
    switch (status) {
      case "generated":
        return <Badge className="bg-green-500">Generated</Badge>
      case "pending":
        return <Badge className="bg-yellow-500">Pending</Badge>
      case "cancelled":
        return <Badge className="bg-red-500">Cancelled</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total E-Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalInvoices}</div>
            <p className="text-xs text-muted-foreground mt-1">Value: {formatCurrency(summary.totalValue)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Generated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.generatedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {((summary.generatedCount / summary.totalInvoices) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-yellow-600">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.pendingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {((summary.pendingCount / summary.totalInvoices) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.cancelledCount + summary.failedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {(((summary.cancelledCount + summary.failedCount) / summary.totalInvoices) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <CardTitle>E-Invoice Management</CardTitle>
              <CardDescription>
                Manage and track your e-invoices generated through the Invoice Registration Portal
              </CardDescription>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={refreshData}>
                <RefreshCcw className="h-4 w-4 mr-2" /> Refresh
              </Button>
              <Button variant="outline" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" /> Reports
              </Button>
              <Button size="sm">
                <FileText className="h-4 w-4 mr-2" /> New E-Invoice
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search invoices..."
                  className="pl-8 w-full md:w-[300px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button type="submit" variant="outline" size="icon">
                <Search className="h-4 w-4" />
              </Button>
            </form>

            <div className="flex flex-wrap gap-2 items-end">
              <div className="space-y-1">
                <Label htmlFor="dateFrom" className="text-xs">
                  From
                </Label>
                <Input
                  id="dateFrom"
                  type="date"
                  className="w-[140px]"
                  value={dateRange.from}
                  onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="dateTo" className="text-xs">
                  To
                </Label>
                <Input
                  id="dateTo"
                  type="date"
                  className="w-[140px]"
                  value={dateRange.to}
                  onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                />
              </div>

              <Button variant="outline" size="sm" onClick={filterInvoices}>
                <Filter className="h-4 w-4 mr-2" /> Filter
              </Button>

              <Button variant="ghost" size="sm" onClick={resetFilters}>
                Reset
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="generated">Generated</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
              <TabsTrigger value="failed">Failed</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice No.</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>IRN</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-4">
                        No e-invoices found matching your filters
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredInvoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell>{invoice.invoiceNumber}</TableCell>
                        <TableCell>{invoice.invoiceDate}</TableCell>
                        <TableCell>
                          <div className="font-medium">{invoice.recipientLegalName}</div>
                          <div className="text-xs text-muted-foreground">
                            {getStateName(invoice.recipientStateCode)}
                          </div>
                        </TableCell>
                        <TableCell>{formatCurrency(invoice.totalInvoiceValue)}</TableCell>
                        <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                        <TableCell>
                          {invoice.irn ? (
                            <span className="font-mono text-xs">{invoice.irn.substring(0, 8)}...</span>
                          ) : (
                            <span className="text-xs text-muted-foreground">Not generated</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon" disabled={!invoice.irn}>
                              <QrCode className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <FileText className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" disabled={!invoice.irn}>
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>E-Invoicing Eligibility</CardTitle>
          <CardDescription>Check if your business is required to implement e-invoicing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Current Eligibility Criteria</h3>
              <p>
                As per the current GST regulations, e-invoicing is mandatory for businesses with aggregate turnover:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Above ₹5 crore from 1st August 2023</li>
                <li>Above ₹10 crore from 1st October 2022</li>
                <li>Above ₹20 crore from 1st April 2022</li>
                <li>Above ₹50 crore from 1st April 2021</li>
                <li>Above ₹100 crore from 1st January 2021</li>
                <li>Above ₹500 crore from 1st October 2020</li>
              </ul>
              <p className="text-sm text-muted-foreground">
                Note: The government may revise these thresholds. Please check the latest notifications.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Check Your Eligibility</h3>
              <div className="space-y-2">
                <Label htmlFor="annualTurnover">Annual Turnover (₹)</Label>
                <div className="flex gap-2">
                  <Input id="annualTurnover" type="number" placeholder="Enter your annual turnover" />
                  <Button>Check</Button>
                </div>
              </div>

              <div className="p-4 border rounded-md bg-green-50 border-green-200">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-800">Your business is eligible for e-invoicing</h4>
                    <p className="text-sm text-green-700 mt-1">
                      With an annual turnover above ₹5 crore, you are required to implement e-invoicing for all B2B
                      invoices.
                    </p>
                  </div>
                </div>
              </div>

              {/* Alternative message for non-eligible businesses
              <div className="p-4 border rounded-md bg-gray-50 border-gray-200">
                <div className="flex items-start gap-2">
                  <XCircle className="h-5 w-5 text-gray-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-800">Your business is not required to implement e-invoicing yet</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      With an annual turnover below ₹5 crore, e-invoicing is not mandatory for your business at this time.
                    </p>
                  </div>
                </div>
              </div>
              */}

              <div className="space-y-2">
                <h4 className="font-medium">Benefits of E-Invoicing</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Reduction in invoice reconciliation issues</li>
                  <li>Real-time tracking of invoices</li>
                  <li>Reduction in tax evasion</li>
                  <li>Improved efficiency in GST return filing</li>
                  <li>Auto-population of invoices in GST returns</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
