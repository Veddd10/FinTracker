import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function MonthlyTrendsLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Monthly Trends" text="Analyze your income and expenses over time" />
      <PageLoading />
    </DashboardShell>
  )
}
