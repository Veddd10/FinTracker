"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Bell, Info, AlertTriangle, CheckCircle2, AlertCircle, Trash2 } from "lucide-react"
import { useNotifications, type Notification } from "@/lib/notifications"

export default function NotificationsPage() {
  const { notifications, clearAllNotifications, deleteNotification } = useNotifications()
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: true,
    transactions: true,
    budgetAlerts: true,
    goalUpdates: true,
    securityAlerts: true,
    marketUpdates: false,
    newsDigest: false,
  })

  const getNotificationIcon = (type: Notification["type"]) => {
    switch (type) {
      case "info":
        return <Info className="h-5 w-5 text-blue-500" />
      case "success":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return <Info className="h-5 w-5 text-blue-500" />
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  const handleToggle = (setting: string) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [setting]: !prev[setting],
    }))
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Notifications" text="Manage your notifications and preferences" />

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Notifications</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
          <TabsTrigger value="settings">Notification Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">All Notifications</h2>
            {notifications.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => clearAllNotifications()}>
                <Trash2 className="mr-2 h-4 w-4" />
                Clear All
              </Button>
            )}
          </div>

          {notifications.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center h-40 p-6">
                <Bell className="h-10 w-10 text-muted-foreground mb-4" />
                <p className="text-muted-foreground text-center">You don't have any notifications yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <Card key={notification.id} className={notification.read ? "bg-background" : "bg-muted"}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold">{notification.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {formatDate(notification.date)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteNotification(notification.id)}
                              className="h-8 w-8"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Unread Notifications</h2>
          </div>

          {notifications.filter((n) => !n.read).length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center h-40 p-6">
                <CheckCircle2 className="h-10 w-10 text-muted-foreground mb-4" />
                <p className="text-muted-foreground text-center">You've read all your notifications.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {notifications
                .filter((notification) => !notification.read)
                .map((notification) => (
                  <Card key={notification.id} className="bg-muted">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold">{notification.title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {formatDate(notification.date)}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => deleteNotification(notification.id)}
                                className="h-8 w-8"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how and when you want to be notified</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium">Delivery Methods</h3>
                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={notificationSettings.email}
                      onCheckedChange={() => handleToggle("email")}
                      aria-label="Toggle email notifications"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Push Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive notifications in-app</p>
                    </div>
                    <Switch
                      checked={notificationSettings.push}
                      onCheckedChange={() => handleToggle("push")}
                      aria-label="Toggle push notifications"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Notification Types</h3>
                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Transaction Alerts</p>
                      <p className="text-sm text-muted-foreground">New transactions and updates</p>
                    </div>
                    <Switch
                      checked={notificationSettings.transactions}
                      onCheckedChange={() => handleToggle("transactions")}
                      aria-label="Toggle transaction alerts"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Budget Alerts</p>
                      <p className="text-sm text-muted-foreground">Budget thresholds and warnings</p>
                    </div>
                    <Switch
                      checked={notificationSettings.budgetAlerts}
                      onCheckedChange={() => handleToggle("budgetAlerts")}
                      aria-label="Toggle budget alerts"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Goal Updates</p>
                      <p className="text-sm text-muted-foreground">Progress on financial goals</p>
                    </div>
                    <Switch
                      checked={notificationSettings.goalUpdates}
                      onCheckedChange={() => handleToggle("goalUpdates")}
                      aria-label="Toggle goal updates"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Security Alerts</p>
                      <p className="text-sm text-muted-foreground">Login attempts and security issues</p>
                    </div>
                    <Switch
                      checked={notificationSettings.securityAlerts}
                      onCheckedChange={() => handleToggle("securityAlerts")}
                      aria-label="Toggle security alerts"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Market Updates</p>
                      <p className="text-sm text-muted-foreground">Stock market and investment updates</p>
                    </div>
                    <Switch
                      checked={notificationSettings.marketUpdates}
                      onCheckedChange={() => handleToggle("marketUpdates")}
                      aria-label="Toggle market updates"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">News Digest</p>
                      <p className="text-sm text-muted-foreground">Weekly financial news summary</p>
                    </div>
                    <Switch
                      checked={notificationSettings.newsDigest}
                      onCheckedChange={() => handleToggle("newsDigest")}
                      aria-label="Toggle news digest"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button>Save Preferences</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
