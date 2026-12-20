"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { Download, FileText, Printer, Share2 } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export default function PreviewDownloadPage() {
  const [reportType, setReportType] = useState("gst")
  const [format, setFormat] = useState("pdf")
  const [period, setPeriod] = useState("current-quarter")

  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: `Your ${getReportTypeName(reportType)} report is being downloaded in ${format.toUpperCase()} format.`,
    })
  }

  const handlePrint = () => {
    toast({
      title: "Print Initiated",
      description: `Your ${getReportTypeName(reportType)} report is being prepared for printing.`,
    })
  }

  const handleShare = () => {
    toast({
      title: "Share Options",
      description: `Share options for your ${getReportTypeName(reportType)} report are now available.`,
    })
  }

  const getReportTypeName = (type: string) => {
    switch (type) {
      case "gst":
        return "GST"
      case "hsn":
        return "HSN Analysis"
      case "income-tax":
        return "Income Tax"
      case "financial":
        return "Financial"
      default:
        return "Report"
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Preview & Download" text="Preview, download, and share your reports" />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Report Type</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger>
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gst">GST Reports</SelectItem>
                <SelectItem value="hsn">HSN Analysis</SelectItem>
                <SelectItem value="income-tax">Income Tax Reports</SelectItem>
                <SelectItem value="financial">Financial Reports</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Format</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Period</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="current-quarter">Current Quarter</SelectItem>
                <SelectItem value="current-year">Current Year</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="preview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="download">Download Options</TabsTrigger>
        </TabsList>

        <TabsContent value="preview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{getReportTypeName(reportType)} Report Preview</CardTitle>
              <CardDescription>Preview your report before downloading</CardDescription>
            </CardHeader>
            <CardContent className="h-[600px] flex items-center justify-center border-2 border-dashed rounded-lg">
              <div className="text-center">
                <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">Report Preview</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto mt-2">
                  Your {getReportTypeName(reportType)} report for the selected period will be displayed here. You can
                  download it in {format.toUpperCase()} format.
                </p>
                <div className="flex gap-2 justify-center mt-4">
                  <Button onClick={handleDownload}>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                  <Button variant="outline" onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print
                  </Button>
                  <Button variant="outline" onClick={handleShare}>
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="download" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Download Options</CardTitle>
              <CardDescription>Configure your download preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Include in Report</h3>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" defaultChecked />
                        <span>Summary</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" defaultChecked />
                        <span>Detailed Transactions</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" defaultChecked />
                        <span>Charts and Graphs</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" />
                        <span>Appendix</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2">Report Settings</h3>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" defaultChecked />
                        <span>Include Company Logo</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" defaultChecked />
                        <span>Include Signature</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" />
                        <span>Password Protect</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="form-checkbox h-4 w-4" defaultChecked />
                        <span>Include Timestamp</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button onClick={handleDownload} className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
