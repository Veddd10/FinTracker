"use client"

import { useState } from "react"
import { ClientAuthGuard } from "@/components/client-portal/client-auth-guard"
import { ClientPortalShell } from "@/components/client-portal/client-portal-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Bell,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  CheckCircle,
  Info,
  Settings,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Filter,
  TrendingUp,
} from "lucide-react"

export default function AlertsPage() {
  return (
    <ClientAuthGuard>
      <ClientPortalShell>
        <AlertsAndNotifications />
      </ClientPortalShell>
    </ClientAuthGuard>
  )
}

function AlertsAndNotifications() {
  const [newAlertOpen, setNewAlertOpen] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null)

  // Mock data
  const activeAlerts = [
    {
      id: "alert-1",
      type: "Price",
      security: "Apple Inc.",
      ticker: "AAPL",
      condition: "Above",
      threshold: 190.0,
      currentValue: 178.42,
      status: "Pending",
      createdAt: "2023-11-15",
    },
    {
      id: "alert-2",
      type: "Portfolio",
      security: "Total Portfolio",
      ticker: "",
      condition: "Below",
      threshold: 1200000.0,
      currentValue: 1287650.42,
      status: "Pending",
      createdAt: "2023-12-01",
    },
    {
      id: "alert-3",
      type: "Allocation",
      security: "US Stocks",
      ticker: "",
      condition: "Above",
      threshold: 50.0,
      currentValue: 52.0,
      status: "Triggered",
      createdAt: "2023-12-10",
    },
  ]

  const recentNotifications = [
    {
      id: "notif-1",
      title: "Portfolio Rebalance Recommended",
      message: "Your portfolio has drifted from its target allocation. Consider rebalancing.",
      type: "recommendation",
      date: "2023-12-15T10:30:00",
      read: false,
    },
    {
      id: "notif-2",
      title: "Dividend Received",
      message: "You received a dividend payment of $325.75 from Vanguard High Dividend Yield ETF (VYM).",
      type: "transaction",
      date: "2023-12-12T14:45:00",
      read: true,
    },
    {
      id: "notif-3",
      title: "Allocation Alert Triggered",
      message: "US Stocks allocation has exceeded your threshold of 50%.",
      type: "alert",
      date: "2023-12-10T09:15:00",
      read: true,
    },
    {
      id: "notif-4",
      title: "New Tax Document Available",
      message: "Your 2023 1099-DIV form is now available for download.",
      type: "document",
      date: "2023-12-05T16:20:00",
      read: false,
    },
    {
      id: "notif-5",
      title: "Market Update",
      message: "S&P 500 closed up 1.2% today, reaching a new all-time high.",
      type: "market",
      date: "2023-12-01T17:30:00",
      read: true,
    },
  ]

  const alertSettings = [
    {
      id: "setting-1",
      category: "Portfolio",
      name: "Portfolio Value Changes",
      description: "Notify when portfolio value changes significantly",
      enabled: true,
    },
    {
      id: "setting-2",
      category: "Portfolio",
      name: "Allocation Drift",
      description: "Notify when asset allocation drifts from target",
      enabled: true,
    },
    {
      id: "setting-3",
      category: "Securities",
      name: "Price Alerts",
      description: "Notify on significant price movements",
      enabled: true,
    },
    {
      id: "setting-4",
      category: "Securities",
      name: "Dividend Announcements",
      description: "Notify when dividends are announced or paid",
      enabled: true,
    },
    {
      id: "setting-5",
      category: "Market",
      name: "Market Updates",
      description: "Receive daily market summaries",
      enabled: false,
    },
    {
      id: "setting-6",
      category: "Documents",
      name: "New Documents",
      description: "Notify when new documents are available",
      enabled: true,
    },
  ]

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

  const formatDateTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString)
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date)
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-5 w-5 text-amber-500" />
      case "recommendation":
        return <Info className="h-5 w-5 text-blue-500" />
      case "transaction":
        return <ArrowUpRight className="h-5 w-5 text-green-500" />
      case "document":
        return <Info className="h-5 w-5 text-purple-500" />
      case "market":
        return <TrendingUp className="h-5 w-5 text-gray-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Alerts & Notifications</h1>
          <p className="text-muted-foreground">Manage your custom alerts and view notifications</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={newAlertOpen} onOpenChange={setNewAlertOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Alert
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create New Alert</DialogTitle>
                <DialogDescription>Set up a custom alert for your portfolio or specific securities</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="alert-type" className="text-right">
                    Alert Type
                  </Label>
                  <Select defaultValue="price">
                    <SelectTrigger id="alert-type" className="col-span-3">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="price">Price Alert</SelectItem>
                      <SelectItem value="portfolio">Portfolio Value</SelectItem>
                      <SelectItem value="allocation">Asset Allocation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="security" className="text-right">
                    Security
                  </Label>
                  <Select defaultValue="aapl">
                    <SelectTrigger id="security" className="col-span-3">
                      <SelectValue placeholder="Select security" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aapl">Apple Inc. (AAPL)</SelectItem>
                      <SelectItem value="msft">Microsoft Corp. (MSFT)</SelectItem>
                      <SelectItem value="vti">Vanguard Total Stock Market ETF (VTI)</SelectItem>
                      <SelectItem value="portfolio">Total Portfolio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="condition" className="text-right">
                    Condition
                  </Label>
                  <Select defaultValue="above">
                    <SelectTrigger id="condition" className="col-span-3">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="above">Above</SelectItem>
                      <SelectItem value="below">Below</SelectItem>
                      <SelectItem value="percent-increase">% Increase</SelectItem>
                      <SelectItem value="percent-decrease">% Decrease</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="threshold" className="text-right">
                    Threshold
                  </Label>
                  <Input id="threshold" placeholder="200.00" type="number" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="notification-method" className="text-right">
                    Notify Via
                  </Label>
                  <div className="flex flex-col gap-2 col-span-3">
                    <div className="flex items-center gap-2">
                      <Switch id="notify-email" defaultChecked />
                      <Label htmlFor="notify-email">Email</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch id="notify-portal" defaultChecked />
                      <Label htmlFor="notify-portal">Portal Notification</Label>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setNewAlertOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setNewAlertOpen(false)}>Create Alert</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alerts">Custom Alerts</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="settings">Notification Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <CardTitle>Active Alerts</CardTitle>
                  <CardDescription>Custom alerts you've set up for your portfolio</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Security</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Current Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeAlerts.map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {alert.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{alert.security}</div>
                          {alert.ticker && <div className="text-sm text-muted-foreground">{alert.ticker}</div>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {alert.condition === "Above" ? (
                            <ArrowUpRight className="h-4 w-4 text-red-500" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4 text-blue-500" />
                          )}
                          <span>
                            {alert.condition}{" "}
                            {alert.type === "Price" || alert.type === "Portfolio"
                              ? formatCurrency(alert.threshold)
                              : `${alert.threshold}%`}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {alert.type === "Price" || alert.type === "Portfolio"
                          ? formatCurrency(alert.currentValue)
                          : `${alert.currentValue}%`}
                      </TableCell>
                      <TableCell>
                        {alert.status === "Triggered" ? (
                          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                            Triggered
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Pending
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{formatDate(alert.createdAt)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="ml-auto" onClick={() => setNewAlertOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add New Alert
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <CardTitle>Recent Notifications</CardTitle>
                  <CardDescription>Updates and alerts about your portfolio</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Mark All Read
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`flex gap-4 p-4 rounded-lg border ${notification.read ? "bg-background" : "bg-muted"}`}
                  >
                    <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className={`font-medium ${notification.read ? "" : "font-semibold"}`}>
                          {notification.title}
                        </h4>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{formatDateTime(notification.date)}</span>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            {notification.read ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="mx-auto">
                View All Notifications
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Customize which notifications you receive</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {["Portfolio", "Securities", "Market", "Documents"].map((category) => (
                  <div key={category} className="space-y-4">
                    <h3 className="font-medium text-lg">{category} Notifications</h3>
                    <div className="space-y-4">
                      {alertSettings
                        .filter((setting) => setting.category === category)
                        .map((setting) => (
                          <div key={setting.id} className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">{setting.name}</div>
                              <div className="text-sm text-muted-foreground">{setting.description}</div>
                            </div>
                            <Switch checked={setting.enabled} />
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="ml-auto">Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
