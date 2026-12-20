"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Book, Download, Clock } from "lucide-react"
import { useState } from "react"

export default function DocumentationPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
        <p className="text-muted-foreground">Comprehensive guides and documentation for FinTrack</p>
      </div>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search documentation..."
          className="pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Tabs defaultValue="getting-started" className="space-y-4">
        <TabsList>
          <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
          <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
        </TabsList>

        <TabsContent value="getting-started" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">Essential</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />5 min
                  </div>
                </div>
                <CardTitle className="text-lg">Account Setup</CardTitle>
                <CardDescription>Set up your FinTrack account and profile</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Learn how to create your account, verify your email, and set up your profile with currency
                  preferences.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">Essential</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />8 min
                  </div>
                </div>
                <CardTitle className="text-lg">Dashboard Overview</CardTitle>
                <CardDescription>Navigate and understand your dashboard</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Get familiar with the dashboard layout, widgets, and how to customize your view for optimal
                  productivity.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">Essential</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    10 min
                  </div>
                </div>
                <CardTitle className="text-lg">Adding Your First Transaction</CardTitle>
                <CardDescription>Learn to add and categorize transactions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Step-by-step guide to adding your first income and expense transactions with proper categorization.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Feature</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    12 min
                  </div>
                </div>
                <CardTitle className="text-lg">Budget Management</CardTitle>
                <CardDescription>Create and manage budgets effectively</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Learn how to create budgets, set limits, track spending, and receive notifications when approaching
                  limits.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Feature</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    15 min
                  </div>
                </div>
                <CardTitle className="text-lg">Payment Tracking</CardTitle>
                <CardDescription>Track recurring payments and bills</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Set up recurring payment reminders, track due dates, and manage your bill payment schedule.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Feature</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    10 min
                  </div>
                </div>
                <CardTitle className="text-lg">Financial Calculators</CardTitle>
                <CardDescription>Use EMI, SIP, and SWP calculators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Master the built-in calculators for loan EMIs, SIP planning, and systematic withdrawal planning.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="destructive">Advanced</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    20 min
                  </div>
                </div>
                <CardTitle className="text-lg">Data Export & Import</CardTitle>
                <CardDescription>Export and import financial data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Learn how to export your data for analysis, backup, or migration, and import data from other
                  platforms.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="destructive">Advanced</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    25 min
                  </div>
                </div>
                <CardTitle className="text-lg">API Integration</CardTitle>
                <CardDescription>Integrate with third-party services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Connect FinTrack with your bank accounts, investment platforms, and other financial services.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant="destructive">Advanced</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    18 min
                  </div>
                </div>
                <CardTitle className="text-lg">Custom Reports</CardTitle>
                <CardDescription>Create custom financial reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Build custom reports and dashboards to analyze your financial data in ways that matter to you.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Book className="mr-2 h-4 w-4" />
                    Read Guide
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="troubleshooting" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Common Issues</CardTitle>
              <CardDescription>Solutions to frequently encountered problems</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Transactions not syncing</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    If your transactions are not syncing properly, try these steps:
                  </p>
                  <ul className="text-sm space-y-1 ml-4 list-disc">
                    <li>Check your internet connection</li>
                    <li>Refresh the page or restart the app</li>
                    <li>Clear browser cache and cookies</li>
                    <li>Contact support if the issue persists</li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Budget calculations seem incorrect</h3>
                  <p className="text-sm text-muted-foreground mb-3">Budget calculations may appear incorrect due to:</p>
                  <ul className="text-sm space-y-1 ml-4 list-disc">
                    <li>Transactions in different currencies</li>
                    <li>Pending transactions not yet processed</li>
                    <li>Date range filters affecting calculations</li>
                    <li>Category assignments need review</li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Unable to access certain features</h3>
                  <p className="text-sm text-muted-foreground mb-3">Feature access issues can be resolved by:</p>
                  <ul className="text-sm space-y-1 ml-4 list-disc">
                    <li>Checking your subscription plan</li>
                    <li>Verifying account permissions</li>
                    <li>Updating to the latest version</li>
                    <li>Contacting support for account verification</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
