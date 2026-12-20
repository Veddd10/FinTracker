"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  Filter,
  Loader2,
  RefreshCw,
  Search,
  Shield,
  XCircle,
} from "lucide-react"

// Sample compliance rules
const COMPLIANCE_RULES = [
  {
    id: "rule_1",
    name: "Position Limits",
    description: "Maximum position size relative to market capitalization",
    category: "Trading Limits",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "compliant",
  },
  {
    id: "rule_2",
    name: "Order Size Limits",
    description: "Maximum order size relative to average daily volume",
    category: "Trading Limits",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "compliant",
  },
  {
    id: "rule_3",
    name: "Restricted Securities",
    description: "Prevent trading in restricted securities",
    category: "Trading Restrictions",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "compliant",
  },
  {
    id: "rule_4",
    name: "Wash Trade Prevention",
    description: "Prevent trading that could result in wash trades",
    category: "Market Manipulation",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "compliant",
  },
  {
    id: "rule_5",
    name: "Spoofing Detection",
    description: "Detect and prevent spoofing patterns",
    category: "Market Manipulation",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "warning",
  },
  {
    id: "rule_6",
    name: "Layering Prevention",
    description: "Prevent layering strategies",
    category: "Market Manipulation",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "compliant",
  },
  {
    id: "rule_7",
    name: "Insider Trading Detection",
    description: "Monitor for potential insider trading patterns",
    category: "Market Abuse",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "compliant",
  },
  {
    id: "rule_8",
    name: "Front-Running Prevention",
    description: "Prevent front-running of client orders",
    category: "Market Abuse",
    status: "active",
    lastChecked: "2023-05-15T10:23:45.123Z",
    compliance: "violation",
  },
]

// Sample compliance alerts
const COMPLIANCE_ALERTS = [
  {
    id: "alert_1",
    rule: "Front-Running Prevention",
    severity: "high",
    description: "Potential front-running detected in AAPL orders",
    timestamp: "2023-05-15T09:45:22.987Z",
    status: "open",
    details: {
      symbol: "AAPL",
      clientOrderTime: "2023-05-15T09:44:30.123Z",
      proprietaryOrderTime: "2023-05-15T09:44:45.456Z",
      timeDifference: "15.333 seconds",
      pattern: "Proprietary order placed shortly before client order execution",
    },
  },
  {
    id: "alert_2",
    rule: "Spoofing Detection",
    severity: "medium",
    description: "Possible spoofing pattern in MSFT orders",
    timestamp: "2023-05-15T08:32:15.456Z",
    status: "investigating",
    details: {
      symbol: "MSFT",
      pattern: "Multiple large orders placed and canceled within short time window",
      orderCount: 12,
      timeWindow: "45 seconds",
      cancelRate: "92%",
    },
  },
  {
    id: "alert_3",
    rule: "Position Limits",
    severity: "low",
    description: "Approaching position limit for AMZN",
    timestamp: "2023-05-15T07:15:33.789Z",
    status: "resolved",
    details: {
      symbol: "AMZN",
      currentPosition: "4.8% of ADV",
      limit: "5% of ADV",
      resolution: "Position reduced to comply with limits",
    },
  },
]

// Sample regulatory reports
const REGULATORY_REPORTS = [
  {
    id: "report_1",
    name: "SEC Rule 605 - Order Execution",
    frequency: "Monthly",
    lastFiled: "2023-04-30T23:59:59.999Z",
    nextDue: "2023-05-31T23:59:59.999Z",
    status: "filed",
  },
  {
    id: "report_2",
    name: "SEC Rule 606 - Order Routing",
    frequency: "Quarterly",
    lastFiled: "2023-03-31T23:59:59.999Z",
    nextDue: "2023-06-30T23:59:59.999Z",
    status: "pending",
  },
  {
    id: "report_3",
    name: "FINRA OATS Reporting",
    frequency: "Daily",
    lastFiled: "2023-05-14T23:59:59.999Z",
    nextDue: "2023-05-15T23:59:59.999Z",
    status: "due_today",
  },
  {
    id: "report_4",
    name: "CAT Reporting",
    frequency: "Daily",
    lastFiled: "2023-05-14T23:59:59.999Z",
    nextDue: "2023-05-15T23:59:59.999Z",
    status: "due_today",
  },
  {
    id: "report_5",
    name: "Form 13F",
    frequency: "Quarterly",
    lastFiled: "2023-03-31T23:59:59.999Z",
    nextDue: "2023-06-30T23:59:59.999Z",
    status: "pending",
  },
]

export function RegulatoryCompliance() {
  const { toast } = useToast()
  const [isRunningCheck, setIsRunningCheck] = useState(false)
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)
  const [complianceRules, setComplianceRules] = useState(COMPLIANCE_RULES)
  const [complianceAlerts, setComplianceAlerts] = useState(COMPLIANCE_ALERTS)
  const [regulatoryReports, setRegulatoryReports] = useState(REGULATORY_REPORTS)

  // Run compliance check
  const handleRunComplianceCheck = () => {
    setIsRunningCheck(true)
    toast({
      title: "Compliance Check Started",
      description: "Running comprehensive compliance check across all rules...",
    })

    // Simulate API call delay
    setTimeout(() => {
      setIsRunningCheck(false)
      toast({
        title: "Compliance Check Complete",
        description: "All rules have been checked. 1 violation and 1 warning detected.",
      })

      // Update last checked timestamp
      const updatedRules = complianceRules.map((rule) => ({
        ...rule,
        lastChecked: new Date().toISOString(),
      }))
      setComplianceRules(updatedRules)
    }, 2500)
  }

  // Generate regulatory report
  const handleGenerateReport = (reportId: string) => {
    setIsGeneratingReport(true)
    const report = regulatoryReports.find((r) => r.id === reportId)

    toast({
      title: "Generating Report",
      description: `Preparing ${report?.name} report...`,
    })

    // Simulate API call delay
    setTimeout(() => {
      setIsGeneratingReport(false)
      toast({
        title: "Report Generated",
        description: `${report?.name} has been generated and is ready for review.`,
      })

      // Update report status
      const updatedReports = regulatoryReports.map((r) =>
        r.id === reportId ? { ...r, status: "ready_for_review" } : r,
      )
      setRegulatoryReports(updatedReports)
    }, 3000)
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  // Format time
  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  // Get compliance status badge
  const getComplianceStatusBadge = (status: string) => {
    switch (status) {
      case "compliant":
        return <Badge className="bg-green-500">Compliant</Badge>
      case "warning":
        return <Badge className="bg-yellow-500">Warning</Badge>
      case "violation":
        return <Badge className="bg-red-500">Violation</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  // Get alert severity badge
  const getAlertSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge className="bg-red-500">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-500">Medium</Badge>
      case "low":
        return <Badge className="bg-blue-500">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  // Get alert status badge
  const getAlertStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return (
          <Badge variant="outline" className="border-red-500 text-red-500">
            Open
          </Badge>
        )
      case "investigating":
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-500">
            Investigating
          </Badge>
        )
      case "resolved":
        return (
          <Badge variant="outline" className="border-green-500 text-green-500">
            Resolved
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  // Get report status badge
  const getReportStatusBadge = (status: string) => {
    switch (status) {
      case "filed":
        return <Badge className="bg-green-500">Filed</Badge>
      case "ready_for_review":
        return <Badge className="bg-blue-500">Ready for Review</Badge>
      case "pending":
        return <Badge variant="outline">Pending</Badge>
      case "due_today":
        return <Badge className="bg-yellow-500">Due Today</Badge>
      case "overdue":
        return <Badge className="bg-red-500">Overdue</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Regulatory Compliance</CardTitle>
          <CardDescription>
            Comprehensive compliance monitoring, reporting, and regulatory filing management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="rules" className="space-y-4" storageKey="compliance-tabs">
            <TabsList>
              <TabsTrigger value="rules">Compliance Rules</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="reports">Regulatory Reports</TabsTrigger>
              <TabsTrigger value="dashboard">Compliance Dashboard</TabsTrigger>
            </TabsList>

            <TabsContent value="rules" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input type="search" placeholder="Search rules..." className="pl-8" />
                  </div>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="trading_limits">Trading Limits</SelectItem>
                      <SelectItem value="trading_restrictions">Trading Restrictions</SelectItem>
                      <SelectItem value="market_manipulation">Market Manipulation</SelectItem>
                      <SelectItem value="market_abuse">Market Abuse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={handleRunComplianceCheck} disabled={isRunningCheck}>
                    {isRunningCheck ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Running...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Run Compliance Check
                      </>
                    )}
                  </Button>
                  <Button size="sm">
                    <Shield className="mr-2 h-4 w-4" />
                    Add Rule
                  </Button>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rule</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Checked</TableHead>
                      <TableHead>Compliance</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {complianceRules.map((rule) => (
                      <TableRow key={rule.id}>
                        <TableCell>
                          <div className="font-medium">{rule.name}</div>
                          <div className="text-sm text-muted-foreground">{rule.description}</div>
                        </TableCell>
                        <TableCell>{rule.category}</TableCell>
                        <TableCell>
                          <Badge variant={rule.status === "active" ? "default" : "secondary"}>
                            {rule.status === "active" ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div>{formatDate(rule.lastChecked)}</div>
                          <div className="text-sm text-muted-foreground">{formatTime(rule.lastChecked)}</div>
                        </TableCell>
                        <TableCell>{getComplianceStatusBadge(rule.compliance)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-md">
                <div className="flex items-center space-x-8">
                  <div>
                    <span className="text-sm text-muted-foreground">Total Rules</span>
                    <div className="text-lg font-bold">{complianceRules.length}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Compliant</span>
                    <div className="text-lg font-bold text-green-500">
                      {complianceRules.filter((rule) => rule.compliance === "compliant").length}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Warnings</span>
                    <div className="text-lg font-bold text-yellow-500">
                      {complianceRules.filter((rule) => rule.compliance === "warning").length}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Violations</span>
                    <div className="text-lg font-bold text-red-500">
                      {complianceRules.filter((rule) => rule.compliance === "violation").length}
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Alerts</SelectItem>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="investigating">Investigating</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Advanced Filters
                </Button>
              </div>

              <div className="space-y-4">
                {complianceAlerts.map((alert) => (
                  <Card key={alert.id}>
                    <CardHeader className="pb-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-base">{alert.rule}</CardTitle>
                            {getAlertSeverityBadge(alert.severity)}
                            {getAlertStatusBadge(alert.status)}
                          </div>
                          <CardDescription>{alert.description}</CardDescription>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(alert.timestamp)} at {formatTime(alert.timestamp)}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="font-medium">Symbol:</span> {alert.details.symbol}
                        </div>
                        {alert.details.pattern && (
                          <div className="text-sm">
                            <span className="font-medium">Pattern:</span> {alert.details.pattern}
                          </div>
                        )}
                        {alert.details.clientOrderTime && (
                          <div className="text-sm">
                            <span className="font-medium">Client Order Time:</span>{" "}
                            {formatTime(alert.details.clientOrderTime)}
                          </div>
                        )}
                        {alert.details.proprietaryOrderTime && (
                          <div className="text-sm">
                            <span className="font-medium">Proprietary Order Time:</span>{" "}
                            {formatTime(alert.details.proprietaryOrderTime)}
                          </div>
                        )}
                        {alert.details.timeDifference && (
                          <div className="text-sm">
                            <span className="font-medium">Time Difference:</span> {alert.details.timeDifference}
                          </div>
                        )}
                        {alert.details.orderCount && (
                          <div className="text-sm">
                            <span className="font-medium">Order Count:</span> {alert.details.orderCount}
                          </div>
                        )}
                        {alert.details.timeWindow && (
                          <div className="text-sm">
                            <span className="font-medium">Time Window:</span> {alert.details.timeWindow}
                          </div>
                        )}
                        {alert.details.cancelRate && (
                          <div className="text-sm">
                            <span className="font-medium">Cancel Rate:</span> {alert.details.cancelRate}
                          </div>
                        )}
                        {alert.details.currentPosition && (
                          <div className="text-sm">
                            <span className="font-medium">Current Position:</span> {alert.details.currentPosition}
                          </div>
                        )}
                        {alert.details.limit && (
                          <div className="text-sm">
                            <span className="font-medium">Limit:</span> {alert.details.limit}
                          </div>
                        )}
                        {alert.details.resolution && (
                          <div className="text-sm">
                            <span className="font-medium">Resolution:</span> {alert.details.resolution}
                          </div>
                        )}
                      </div>
                    </CardContent>
                    <div className="px-6 py-2 bg-muted/50 flex justify-end space-x-2">
                      {alert.status === "open" && (
                        <>
                          <Button variant="outline" size="sm">
                            Investigate
                          </Button>
                          <Button variant="outline" size="sm">
                            Dismiss
                          </Button>
                        </>
                      )}
                      {alert.status === "investigating" && (
                        <>
                          <Button variant="outline" size="sm">
                            Mark as Resolved
                          </Button>
                          <Button variant="outline" size="sm">
                            Escalate
                          </Button>
                        </>
                      )}
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reports" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Reports</SelectItem>
                      <SelectItem value="filed">Filed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="due_today">Due Today</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Frequencies</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button size="sm">
                  <FileText className="mr-2 h-4 w-4" />
                  Create Custom Report
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead>Last Filed</TableHead>
                      <TableHead>Next Due</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {regulatoryReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.name}</TableCell>
                        <TableCell>{report.frequency}</TableCell>
                        <TableCell>{formatDate(report.lastFiled)}</TableCell>
                        <TableCell>{formatDate(report.nextDue)}</TableCell>
                        <TableCell>{getReportStatusBadge(report.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            {(report.status === "pending" || report.status === "due_today") && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleGenerateReport(report.id)}
                                disabled={isGeneratingReport}
                              >
                                {isGeneratingReport ? <Loader2 className="h-4 w-4 animate-spin" /> : "Generate"}
                              </Button>
                            )}
                            {report.status === "ready_for_review" && (
                              <Button variant="outline" size="sm">
                                Review
                              </Button>
                            )}
                            {report.status === "filed" && (
                              <Button variant="outline" size="sm">
                                View
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Regulatory Calendar</CardTitle>
                  <CardDescription>Upcoming regulatory filing deadlines</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full rounded-md border p-4">
                    <div className="text-sm font-semibold mb-4">May 2023</div>
                    <div className="flex h-[240px] items-center justify-center">
                      <div className="text-center text-sm text-muted-foreground">
                        <p>Regulatory Calendar Visualization</p>
                        <p className="text-xs">(Calendar component would render here)</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="dashboard" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Compliance Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-center py-4">
                      <div className="relative h-40 w-40">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-3xl font-bold">87.5%</div>
                            <div className="text-sm text-muted-foreground">Compliant</div>
                          </div>
                        </div>
                        <svg className="h-40 w-40" viewBox="0 0 100 100">
                          <circle className="stroke-muted fill-none" cx="50" cy="50" r="40" strokeWidth="10" />
                          <circle
                            className="stroke-green-500 fill-none"
                            cx="50"
                            cy="50"
                            r="40"
                            strokeWidth="10"
                            strokeDasharray="251.2"
                            strokeDashoffset="31.4"
                            transform="rotate(-90 50 50)"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-xs text-muted-foreground">Compliant</div>
                        <div className="text-lg font-bold text-green-500">7</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Warnings</div>
                        <div className="text-lg font-bold text-yellow-500">1</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Violations</div>
                        <div className="text-lg font-bold text-red-500">0</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Alert Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">High Severity</span>
                          <span className="text-sm font-medium">1</span>
                        </div>
                        <Progress value={33.3} className="h-2 bg-muted" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Medium Severity</span>
                          <span className="text-sm font-medium">1</span>
                        </div>
                        <Progress value={33.3} className="h-2 bg-muted" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Low Severity</span>
                          <span className="text-sm font-medium">1</span>
                        </div>
                        <Progress value={33.3} className="h-2 bg-muted" />
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t flex items-center justify-between">
                      <span className="text-sm font-medium">Total Alerts</span>
                      <span className="text-lg font-bold">3</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Regulatory Filings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                        <div className="flex-1">
                          <div className="text-sm font-medium">Filed</div>
                          <div className="text-xs text-muted-foreground">All requirements met</div>
                        </div>
                        <div className="text-lg font-bold">1</div>
                      </div>
                      <div className="flex items-center">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
                        <div className="flex-1">
                          <div className="text-sm font-medium">Due Today</div>
                          <div className="text-xs text-muted-foreground">Requires immediate attention</div>
                        </div>
                        <div className="text-lg font-bold">2</div>
                      </div>
                      <div className="flex items-center">
                        <ClipboardCheck className="h-5 w-5 text-blue-500 mr-2" />
                        <div className="flex-1">
                          <div className="text-sm font-medium">Pending</div>
                          <div className="text-xs text-muted-foreground">Upcoming requirements</div>
                        </div>
                        <div className="text-lg font-bold">2</div>
                      </div>
                      <div className="flex items-center">
                        <XCircle className="h-5 w-5 text-red-500 mr-2" />
                        <div className="flex-1">
                          <div className="text-sm font-medium">Overdue</div>
                          <div className="text-xs text-muted-foreground">Past deadline</div>
                        </div>
                        <div className="text-lg font-bold">0</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Compliance Monitoring</CardTitle>
                  <CardDescription>Real-time compliance status across trading activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h3 className="text-sm font-medium">Trading Limits</h3>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Position Limits</span>
                            <Badge className="bg-green-500">Compliant</Badge>
                          </div>
                          <Progress value={80} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Current: 4.0%</span>
                            <span>Limit: 5.0%</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Order Size Limits</span>
                            <Badge className="bg-green-500">Compliant</Badge>
                          </div>
                          <Progress value={60} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Current: 1.8%</span>
                            <span>Limit: 3.0%</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-sm font-medium">Market Manipulation</h3>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Spoofing Detection</span>
                            <Badge className="bg-yellow-500">Warning</Badge>
                          </div>
                          <Progress value={90} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Cancel Rate: 92%</span>
                            <span>Threshold: 95%</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Front-Running Prevention</span>
                            <Badge className="bg-red-500">Violation</Badge>
                          </div>
                          <Progress value={100} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Time Gap: 15.3s</span>
                            <span>Minimum: 30s</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="h-[300px] w-full rounded-md border p-4">
                      <div className="text-sm font-semibold mb-4">Compliance Trend</div>
                      <div className="flex h-[240px] items-center justify-center">
                        <div className="text-center text-sm text-muted-foreground">
                          <p>Compliance Trend Visualization</p>
                          <p className="text-xs">(Chart component would render here)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Compliance Settings</CardTitle>
                    <CardDescription>Configure compliance monitoring parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Real-time Monitoring</Label>
                        <p className="text-xs text-muted-foreground">
                          Monitor compliance in real-time for all trading activities
                        </p>
                      </div>
                      <Switch defaultChecked={true} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Automated Alerts</Label>
                        <p className="text-xs text-muted-foreground">Send automated alerts for compliance violations</p>
                      </div>
                      <Switch defaultChecked={true} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Pre-trade Compliance</Label>
                        <p className="text-xs text-muted-foreground">Check compliance before executing trades</p>
                      </div>
                      <Switch defaultChecked={true} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Daily Compliance Report</Label>
                        <p className="text-xs text-muted-foreground">Generate daily compliance reports</p>
                      </div>
                      <Switch defaultChecked={true} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Recent Activity</CardTitle>
                    <CardDescription>Recent compliance-related activities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start gap-2">
                        <div className="h-2 w-2 mt-2 rounded-full bg-green-500" />
                        <div className="flex-1">
                          <div className="text-sm">FINRA OATS Report filed successfully</div>
                          <div className="text-xs text-muted-foreground">Today, 09:15 AM</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="h-2 w-2 mt-2 rounded-full bg-yellow-500" />
                        <div className="flex-1">
                          <div className="text-sm">Spoofing detection warning triggered for MSFT</div>
                          <div className="text-xs text-muted-foreground">Today, 08:32 AM</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="h-2 w-2 mt-2 rounded-full bg-red-500" />
                        <div className="flex-1">
                          <div className="text-sm">Front-running violation detected for AAPL</div>
                          <div className="text-xs text-muted-foreground">Today, 08:15 AM</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="h-2 w-2 mt-2 rounded-full bg-blue-500" />
                        <div className="flex-1">
                          <div className="text-sm">Compliance check completed for all rules</div>
                          <div className="text-xs text-muted-foreground">Yesterday, 05:30 PM</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="h-2 w-2 mt-2 rounded-full bg-green-500" />
                        <div className="flex-1">
                          <div className="text-sm">CAT Report filed successfully</div>
                          <div className="text-xs text-muted-foreground">Yesterday, 04:45 PM</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
