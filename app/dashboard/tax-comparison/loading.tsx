import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function TaxComparisonLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Tax Regime Comparison" text="Compare old and new tax regimes to find the best option" />
      <PageLoading />
    </DashboardShell>
  )
}
