"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FinancialInsights } from "@/components/financial-insights"
import { InvestmentPortfolio } from "@/components/investment-portfolio"
import { ESGImpactTracker } from "@/components/esg-impact-tracker"
import { BillReminders } from "@/components/bill-reminders"
import { DebtPayoffPlanner } from "@/components/debt-payoff-planner"
import { CryptoTracker } from "@/components/crypto-tracker"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { useAuth } from "@/lib/auth"

export function AssetManagementDashboard() {
  const { user, isLoading: authLoading } = useAuth()

  if (authLoading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>
  }

  if (!user) {
    return null
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Asset Management" text="Manage your investments and track performance" />
      <Tabs defaultValue="overview" className="space-y-4" storageKey="asset-management-tabs">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="esg">ESG & Impact</TabsTrigger>
          <TabsTrigger value="bills">Bill Reminders</TabsTrigger>
          <TabsTrigger value="debt">Debt Payoff</TabsTrigger>
          <TabsTrigger value="crypto">Crypto Tracker</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <FinancialInsights />
        </TabsContent>
        <TabsContent value="portfolio" className="space-y-4">
          <InvestmentPortfolio />
        </TabsContent>
        <TabsContent value="esg" className="space-y-4">
          <ESGImpactTracker />
        </TabsContent>
        <TabsContent value="bills" className="space-y-4">
          <BillReminders />
        </TabsContent>
        <TabsContent value="debt" className="space-y-4">
          <DebtPayoffPlanner />
        </TabsContent>
        <TabsContent value="crypto" className="space-y-4">
          <CryptoTracker />
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
