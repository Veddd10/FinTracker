"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function SecurityPage() {
  // Sample security events
  const securityEvents = [
    {
      id: 1,
      type: "Login Attempt",
      status: "Success",
      user: "admin@example.com",
      ip: "192.168.1.1",
      timestamp: "2023-04-15 09:32:45",
    },
    {
      id: 2,
      type: "Login Attempt",
      status: "Failed",
      user: "unknown@example.com",
      ip: "203.0.113.42",
      timestamp: "2023-04-15 08:17:22",
    },
    {
      id: 3,
      type: "Permission Change",
      status: "Success",
      user: "admin@example.com",
      ip: "192.168.1.1",
      timestamp: "2023-04-14 16:45:12",
    },
    {
      id: 4,
      type: "API Access",
      status: "Success",
      user: "api_user",
      ip: "198.51.100.73",
      timestamp: "2023-04-14 14:22:36",
    },
    {
      id: 5,
      type: "Login Attempt",
      status: "Failed",
      user: "admin@example.com",
      ip: "203.0.113.17",
      timestamp: "2023-04-14 11:05:51",
    },
    {
      id: 6,
      type: "Data Export",
      status: "Success",
      user: "analyst@example.com",
      ip: "192.168.1.5",
      timestamp: "2023-04-13 17:12:09",
    },
    {
      id: 7,
      type: "Configuration Change",
      status: "Success",
      user: "admin@example.com",
      ip: "192.168.1.1",
      timestamp: "2023-04-13 15:37:28",
    },
    {
      id: 8,
      type: "Login Attempt",
      status: "Failed",
      user: "unknown@example.com",
      ip: "203.0.113.42",
      timestamp: "2023-04-13 09:54:17",
    },
  ]

  return (
    <DashboardShell>
      <DashboardHeader heading="Security" text="Monitor and manage system security" />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="access">Access Control</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Security Status</CardTitle>
                <CardDescription>Overall security posture</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-500">Secure</div>
                <p className="text-xs text-muted-foreground">No critical issues detected</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Failed Logins</CardTitle>
                <CardDescription>Last 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">-2 from previous period</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Active Sessions</CardTitle>
                <CardDescription>Currently logged in</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">+2 from previous hour</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Security Alerts</CardTitle>
                <CardDescription>Pending investigation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2</div>
                <p className="text-xs text-muted-foreground">+1 from yesterday</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Security Events</CardTitle>
              <CardDescription>Latest security-related activities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">User</TableHead>
                    <TableHead className="hidden lg:table-cell">IP Address</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {securityEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>{event.type}</TableCell>
                      <TableCell>
                        <Badge variant={event.status === "Success" ? "default" : "destructive"}>{event.status}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{event.user}</TableCell>
                      <TableCell className="hidden lg:table-cell">{event.ip}</TableCell>
                      <TableCell>{event.timestamp}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="access">
          <Card>
            <CardHeader>
              <CardTitle>Access Control</CardTitle>
              <CardDescription>User permissions and role management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Access control management will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle>Audit Log</CardTitle>
              <CardDescription>Comprehensive audit trail of system activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Detailed audit log will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle>Compliance</CardTitle>
              <CardDescription>Regulatory compliance status and reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Compliance reporting will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
