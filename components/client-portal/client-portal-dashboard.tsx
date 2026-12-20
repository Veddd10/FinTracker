"use client"

import { useEffect, useState } from "react"
import { useClientAuth } from "@/lib/client-auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PortfolioSummary } from "./portfolio-summary"
import { PerformanceChart } from "./performance-chart"
import { AssetAllocation } from "./asset-allocation"
import { RecentTransactions } from "./recent-transactions"
import { DocumentCenter } from "./document-center"

type PortfolioData = {
  totalValue: number
  initialInvestment: number
  startDate: string
  returns: {
    ytd: number
    oneYear: number
    threeYear: number
    fiveYear: number
    sinceInception: number
  }
  allocation: Array<{
    name: string
    value: number
    color: string
  }>
  monthlyPerformance: Array<{
    month: string
    value: number
  }>
  transactions: Array<{
    id: string
    date: string
    type: string
    description: string
    amount: number
  }>
  documents: Array<{
    id: string
    name: string
    date: string
    type: string
    size: string
  }>
}

export function ClientPortalDashboard() {
  const { user } = useClientAuth()
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user) {
      // In a real app, this would be an API call
      const data = localStorage.getItem(`portfolio_${user.portfolioId}`)
      if (data) {
        setPortfolioData(JSON.parse(data))
      }
      setIsLoading(false)
    }
  }, [user])

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-primary"></div>
      </div>
    )
  }

  if (!portfolioData) {
    return (
      <div className="flex h-full flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">No portfolio data available</h2>
        <p className="text-muted-foreground">Please contact your advisor for assistance.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name}</h1>
        <p className="text-muted-foreground">
          Account: {user?.accountNumber} | Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="allocation">Allocation</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <PortfolioSummary data={portfolioData} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Performance</CardTitle>
                <CardDescription>Monthly portfolio value (USD)</CardDescription>
              </CardHeader>
              <CardContent>
                <PerformanceChart data={portfolioData.monthlyPerformance} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
                <CardDescription>Current portfolio allocation</CardDescription>
              </CardHeader>
              <CardContent>
                <AssetAllocation data={portfolioData.allocation} />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your most recent account activity</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentTransactions data={portfolioData.transactions} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Performance Analysis</CardTitle>
              <CardDescription>Historical performance and benchmarks</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              <PerformanceChart data={portfolioData.monthlyPerformance} showBenchmark={true} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="allocation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Asset Allocation</CardTitle>
              <CardDescription>Current allocation with detailed breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <AssetAllocation data={portfolioData.allocation} detailed={true} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>Complete transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentTransactions data={portfolioData.transactions} showAll={true} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Document Center</CardTitle>
              <CardDescription>Access your statements and reports</CardDescription>
            </CardHeader>
            <CardContent>
              <DocumentCenter data={portfolioData.documents} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
