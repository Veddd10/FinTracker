"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PerformanceAttribution } from "@/components/performance-attribution"

export default function AttributionPage() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Performance Attribution" text="Analyze sources of portfolio performance" />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sector">Sector</TabsTrigger>
          <TabsTrigger value="factor">Factor</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <PerformanceAttribution />
        </TabsContent>

        <TabsContent value="sector">
          <Card>
            <CardHeader>
              <CardTitle>Sector Attribution</CardTitle>
              <CardDescription>Performance attribution by sector</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Sector attribution analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="factor">
          <Card>
            <CardHeader>
              <CardTitle>Factor Attribution</CardTitle>
              <CardDescription>Performance attribution by factor exposure</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Factor attribution analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Attribution</CardTitle>
              <CardDescription>Performance attribution by individual security</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Security attribution analysis will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
