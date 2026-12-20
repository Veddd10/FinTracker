"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useState } from "react"
import { toast } from "@/components/ui/use-toast"
import { Download, Search, Calendar, User, FileText, AlertTriangle, CheckCircle, Info, RefreshCw } from "lucide-react"

export default function AuditLogPage() {
  const [dateRange, setDateRange] = useState("7d")
  const [eventType, setEventType] = useState("all")
  const [user, setUser] = useState("all")

  // Sample audit log data
  const auditLogs = [
    {
      id: 1,
      timestamp: "2023-12-15 09:30:45",
      user: "John Doe",
      action: "Login",
      details: "Successful login from 192.168.1.1",
      status: "success",
    },
    {
      id: 2,
      timestamp: "2023-12-15 09:35:22",
      user: "John Doe",
      action: "Data Access",
      details: "Viewed financial reports",
      status: "info",
    },
    {
      id: 3,
      timestamp: "2023-12-15 10:12:18",
      user: "Jane Smith",
      action: "Data Modification",
      details: "Updated transaction #12345",
      status: "info",
    },
    {
      id: 4,
      timestamp: "2023-12-15 11:05:33",
      user: "Mike Johnson",
      action: "Failed Login",
      details: "Failed login attempt from 203.0.113.1",
      status: "warning",
    },
    {
      id: 5,
      timestamp: "2023-12-15 11:30:45",
      user: "Jane Smith",
      action: "Export",
      details: "Exported financial data to CSV",
      status: "info",
    },
    {
      id: 6,
      timestamp: "2023-12-15 12:15:10",
      user: "John Doe",
      action: "User Management",
      details: "Added new user: Sarah Williams",
      status: "info",
    },
    {
      id: 7,
      timestamp: "2023-12-15 13:22:05",
      user: "System",
      action: "Backup",
      details: "Automated system backup completed",
      status: "success",
    },
    {
      id: 8,
      timestamp: "2023-12-15 14:05:19",
      user: "Sarah Williams",
      action: "Login",
      details: "Successful login from 198.51.100.1",
      status: "success",
    },
    {
      id: 9,
      timestamp: "2023-12-15 14:30:22",
      user: "Sarah Williams",
      action: "Data Access",
      details: "Viewed transaction history",
      status: "info",
    },
    {
      id: 10,
      timestamp: "2023-12-15 15:45:33",
      user: "System",
      action: "Error",
      details: "Database connection timeout",
      status: "error",
    },
  ]

  const handleExportLogs = () => {
    toast({
      title: "Logs Exported",
      description: "Audit logs have been exported successfully.",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-emerald-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-amber-500" />
      case "error":
        return <AlertTriangle className="h-4 w-4 text-rose-500" />
      case "info":
      default:
        return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Audit Log" text="Track and monitor system activities" />

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Activity Log</CardTitle>
                <CardDescription>Comprehensive record of all system activities</CardDescription>
              </div>
              <Button variant="outline" onClick={handleExportLogs}>
                <Download className="mr-2 h-4 w-4" />
                Export Logs
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Search logs..." className="pl-8" />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-[140px]">
                    <Calendar className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1d">Last 24 hours</SelectItem>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={eventType} onValueChange={setEventType}>
                  <SelectTrigger className="w-[140px]">
                    <FileText className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Event type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Events</SelectItem>
                    <SelectItem value="login">Login Events</SelectItem>
                    <SelectItem value="data">Data Access/Modification</SelectItem>
                    <SelectItem value="user">User Management</SelectItem>
                    <SelectItem value="system">System Events</SelectItem>
                    <SelectItem value="error">Errors & Warnings</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={user} onValueChange={setUser}>
                  <SelectTrigger className="w-[140px]">
                    <User className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="User" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="john">John Doe</SelectItem>
                    <SelectItem value="jane">Jane Smith</SelectItem>
                    <SelectItem value="mike">Mike Johnson</SelectItem>
                    <SelectItem value="sarah">Sarah Williams</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-xs">{log.timestamp}</TableCell>
                      <TableCell>{log.user}</TableCell>
                      <TableCell>{log.action}</TableCell>
                      <TableCell className="max-w-md truncate">{log.details}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {getStatusIcon(log.status)}
                          <span className="ml-2 capitalize">{log.status}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="text-sm text-muted-foreground">Showing 10 of 1,293 entries</div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Audit Log Settings</CardTitle>
            <CardDescription>Configure audit logging preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Log Retention Period</label>
                <Select defaultValue="90">
                  <SelectTrigger>
                    <SelectValue placeholder="Select retention period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 days</SelectItem>
                    <SelectItem value="60">60 days</SelectItem>
                    <SelectItem value="90">90 days</SelectItem>
                    <SelectItem value="180">180 days</SelectItem>
                    <SelectItem value="365">1 year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Log Level</label>
                <Select defaultValue="info">
                  <SelectTrigger>
                    <SelectValue placeholder="Select log level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="debug">Debug (All Events)</SelectItem>
                    <SelectItem value="info">Info (Standard)</SelectItem>
                    <SelectItem value="warning">Warning (Issues Only)</SelectItem>
                    <SelectItem value="error">Error (Critical Only)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="ml-auto">Save Settings</Button>
          </CardFooter>
        </Card>
      </div>
    </DashboardShell>
  )
}
