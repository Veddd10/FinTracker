"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink } from "lucide-react"

export default function ApiReferencePage() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Reference</h1>
        <p className="text-muted-foreground">Complete reference for the FinTrack API</p>
      </div>

      <Tabs defaultValue="authentication" className="space-y-4">
        <TabsList>
          <TabsTrigger value="authentication">Authentication</TabsTrigger>
          <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
          <TabsTrigger value="sdks">SDKs</TabsTrigger>
        </TabsList>

        <TabsContent value="authentication" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API Authentication</CardTitle>
              <CardDescription>Learn how to authenticate with the FinTrack API</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">API Key Authentication</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Include your API key in the Authorization header of your requests.
                  </p>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-mono">Authorization Header</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard("Authorization: Bearer YOUR_API_KEY")}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                    <code className="text-sm">Authorization: Bearer YOUR_API_KEY</code>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">OAuth 2.0</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    For applications that need to access user data, use OAuth 2.0 flow.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="bg-muted p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Authorization URL</h4>
                      <code className="text-xs break-all">https://api.fintrack.com/oauth/authorize</code>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Token URL</h4>
                      <code className="text-xs break-all">https://api.fintrack.com/oauth/token</code>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="endpoints" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API Endpoints</CardTitle>
              <CardDescription>Complete list of available API endpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Transactions</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">GET</Badge>
                      <code className="text-sm">/api/v1/transactions</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Get all transactions</p>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="default">POST</Badge>
                      <code className="text-sm">/api/v1/transactions</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Create new transaction</p>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">PUT</Badge>
                      <code className="text-sm">/api/v1/transactions/:id</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Update transaction</p>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="destructive">DELETE</Badge>
                      <code className="text-sm">/api/v1/transactions/:id</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Delete transaction</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Budgets</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">GET</Badge>
                      <code className="text-sm">/api/v1/budgets</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Get all budgets</p>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="default">POST</Badge>
                      <code className="text-sm">/api/v1/budgets</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Create new budget</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Accounts</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">GET</Badge>
                      <code className="text-sm">/api/v1/accounts</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Get all accounts</p>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="default">POST</Badge>
                      <code className="text-sm">/api/v1/accounts</code>
                    </div>
                    <p className="text-sm text-muted-foreground">Create new account</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Webhooks</CardTitle>
              <CardDescription>Set up real-time notifications for your application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Event Types</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="p-3 border rounded-lg">
                    <h4 className="font-medium">transaction.created</h4>
                    <p className="text-sm text-muted-foreground">Triggered when a new transaction is created</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <h4 className="font-medium">transaction.updated</h4>
                    <p className="text-sm text-muted-foreground">Triggered when a transaction is updated</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <h4 className="font-medium">budget.exceeded</h4>
                    <p className="text-sm text-muted-foreground">Triggered when a budget limit is exceeded</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <h4 className="font-medium">payment.due</h4>
                    <p className="text-sm text-muted-foreground">Triggered when a payment is due</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Webhook Configuration</h3>
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Endpoint URL</h4>
                  <p className="text-sm text-muted-foreground mb-2">Configure your webhook endpoint in the dashboard</p>
                  <code className="text-sm">POST https://your-app.com/webhooks/fintrack</code>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sdks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Official SDKs</CardTitle>
              <CardDescription>Use our official SDKs to integrate with FinTrack</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">JavaScript/TypeScript</CardTitle>
                    <CardDescription>For web and Node.js applications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="bg-muted p-3 rounded">
                      <code className="text-sm">npm install @fintrack/sdk</code>
                    </div>
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View on GitHub
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Python</CardTitle>
                    <CardDescription>For Python applications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="bg-muted p-3 rounded">
                      <code className="text-sm">pip install fintrack-sdk</code>
                    </div>
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View on GitHub
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Java</CardTitle>
                    <CardDescription>For Java applications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="bg-muted p-3 rounded">
                      <code className="text-sm">com.fintrack:sdk:1.0.0</code>
                    </div>
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View on GitHub
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
