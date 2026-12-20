import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function TaxGuideLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Tax Guide" text="Essential information about Indian tax regulations" />
      <PageLoading />
    </DashboardShell>
  )
}
