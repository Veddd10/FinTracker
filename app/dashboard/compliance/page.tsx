"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/use-toast"
import { Download, FileText, CheckCircle, AlertTriangle, Clock, Shield, Lock, FileCheck } from "lucide-react"

export default function CompliancePage() {
  const handleGenerateReport = () => {
    toast({
      title: "Report Generated",
      description: "Compliance report has been generated successfully.",
    })
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Compliance" text="Monitor and manage regulatory compliance" />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overall Compliance Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">92%</div>
            <Progress value={92} className="h-2 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">3</div>
            <p className="text-xs text-muted-foreground">Tasks requiring attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Next Audit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15 Jan 2024</div>
            <p className="text-xs text-muted-foreground">21 days remaining</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview" className="cursor-pointer">
            <Shield className="mr-2 h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="requirements" className="cursor-pointer">
            <FileCheck className="mr-2 h-4 w-4" />
            Requirements
          </TabsTrigger>
          <TabsTrigger value="reports" className="cursor-pointer">
            <FileText className="mr-2 h-4 w-4" />
            Reports
          </TabsTrigger>
          <TabsTrigger value="audits" className="cursor-pointer">
            <Lock className="mr-2 h-4 w-4" />
            Audits
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Compliance Overview</CardTitle>
                  <CardDescription>Summary of your compliance status</CardDescription>
                </div>
                <Button variant="outline" onClick={handleGenerateReport}>
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      <h3 className="font-medium">Data Privacy</h3>
                    </div>
                    <div className="mt-2">
                      <div className="text-2xl font-bold">100%</div>
                      <Progress value={100} className="h-2 mt-1" />
                    </div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      <h3 className="font-medium">Security</h3>
                    </div>
                    <div className="mt-2">
                      <div className="text-2xl font-bold">95%</div>
                      <Progress value={95} className="h-2 mt-1" />
                    </div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      <h3 className="font-medium">Documentation</h3>
                    </div>
                    <div className="mt-2">
                      <div className="text-2xl font-bold">85%</div>
                      <Progress value={85} className="h-2 mt-1" />
                    </div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      <h3 className="font-medium">Reporting</h3>
                    </div>
                    <div className="mt-2">
                      <div className="text-2xl font-bold">88%</div>
                      <Progress value={88} className="h-2 mt-1" />
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border p-4">
                  <h3 className="font-medium mb-2">Compliance Summary</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <div className="text-sm font-medium">GDPR Compliance</div>
                        <div className="text-sm text-emerald-500">Compliant</div>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <div className="text-sm font-medium">PCI DSS</div>
                        <div className="text-sm text-emerald-500">Compliant</div>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <div className="text-sm font-medium">ISO 27001</div>
                        <div className="text-sm text-amber-500">Partial</div>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <div className="text-sm font-medium">SOC 2</div>
                        <div className="text-sm text-amber-500">In Progress</div>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requirements">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Requirements</CardTitle>
              <CardDescription>Track and manage regulatory requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Assigned To</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Update Privacy Policy</TableCell>
                    <TableCell>Data Privacy</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <CheckCircle className="mr-2 h-4 w-4 text-emerald-500" />
                        <span>Completed</span>
                      </div>
                    </TableCell>
                    <TableCell>10 Dec 2023</TableCell>
                    <TableCell>John Doe</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Security Assessment</TableCell>
                    <TableCell>Security</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <CheckCircle className="mr-2 h-4 w-4 text-emerald-500" />
                        <span>Completed</span>
                      </div>
                    </TableCell>
                    <TableCell>15 Dec 2023</TableCell>
                    <TableCell>Jane Smith</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Data Processing Documentation</TableCell>
                    <TableCell>Documentation</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Clock className="mr-2 h-4 w-4 text-amber-500" />
                        <span>In Progress</span>
                      </div>
                    </TableCell>
                    <TableCell>20 Dec 2023</TableCell>
                    <TableCell>Mike Johnson</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Vendor Risk Assessment</TableCell>
                    <TableCell>Security</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <AlertTriangle className="mr-2 h-4 w-4 text-amber-500" />
                        <span>Pending</span>
                      </div>
                    </TableCell>
                    <TableCell>05 Jan 2024</TableCell>
                    <TableCell>Sarah Williams</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Quarterly Compliance Report</TableCell>
                    <TableCell>Reporting</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <AlertTriangle className="mr-2 h-4 w-4 text-amber-500" />
                        <span>Pending</span>
                      </div>
                    </TableCell>
                    <TableCell>15 Jan 2024</TableCell>
                    <TableCell>John Doe</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Compliance Reports</CardTitle>
                  <CardDescription>Generated compliance documentation</CardDescription>
                </div>
                <Button onClick={handleGenerateReport}>
                  <FileText className="mr-2 h-4 w-4" />
                  Generate New Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Generated Date</TableHead>
                    <TableHead>Generated By</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Q4 2023 Compliance Report</TableCell>
                    <TableCell>Quarterly Report</TableCell>
                    <TableCell>15 Dec 2023</TableCell>
                    <TableCell>John Doe</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">GDPR Compliance Assessment</TableCell>
                    <TableCell>Assessment</TableCell>
                    <TableCell>10 Dec 2023</TableCell>
                    <TableCell>Jane Smith</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Security Controls Report</TableCell>
                    <TableCell>Security</TableCell>
                    <TableCell>05 Dec 2023</TableCell>
                    <TableCell>Mike Johnson</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Data Processing Inventory</TableCell>
                    <TableCell>Documentation</TableCell>
                    <TableCell>01 Dec 2023</TableCell>
                    <TableCell>Sarah Williams</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Q3 2023 Compliance Report</TableCell>
                    <TableCell>Quarterly Report</TableCell>
                    <TableCell>15 Sep 2023</TableCell>
                    <TableCell>John Doe</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audits">
          <Card>
            <CardHeader>
              <CardTitle>Audit History</CardTitle>
              <CardDescription>Record of compliance audits and assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Conducted By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Annual Security Audit</TableCell>
                    <TableCell>Internal</TableCell>
                    <TableCell>10 Nov 2023</TableCell>
                    <TableCell>Security Team</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <CheckCircle className="mr-2 h-4 w-4 text-emerald-500" />
                        <span>Passed</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <FileText className="mr-2 h-4 w-4" />
                        View Report
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">GDPR Compliance Check</TableCell>
                    <TableCell>External</TableCell>
                    <TableCell>15 Oct 2023</TableCell>
                    <TableCell>ABC Consultants</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <CheckCircle className="mr-2 h-4 w-4 text-emerald-500" />
                        <span>Passed</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <FileText className="mr-2 h-4 w-4" />
                        View Report
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Data Processing Audit</TableCell>
                    <TableCell>Internal</TableCell>
                    <TableCell>05 Sep 2023</TableCell>
                    <TableCell>Compliance Team</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <AlertTriangle className="mr-2 h-4 w-4 text-amber-500" />
                        <span>Remediation Required</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <FileText className="mr-2 h-4 w-4" />
                        View Report
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Vendor Security Assessment</TableCell>
                    <TableCell>External</TableCell>
                    <TableCell>20 Aug 2023</TableCell>
                    <TableCell>XYZ Security</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <CheckCircle className="mr-2 h-4 w-4 text-emerald-500" />
                        <span>Passed</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <FileText className="mr-2 h-4 w-4" />
                        View Report
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Quarterly Security Review</TableCell>
                    <TableCell>Internal</TableCell>
                    <TableCell>15 Jul 2023</TableCell>
                    <TableCell>Security Team</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <CheckCircle className="mr-2 h-4 w-4 text-emerald-500" />
                        <span>Passed</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <FileText className="mr-2 h-4 w-4" />
                        View Report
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
