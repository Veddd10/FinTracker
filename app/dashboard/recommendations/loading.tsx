import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function RecommendationsLoading() {
  return (
    <DashboardShell>
      <DashboardHeader
        heading="Financial Recommendations"
        text="Personalized suggestions to improve your financial health"
      />
      <PageLoading />
    </DashboardShell>
  )
}
