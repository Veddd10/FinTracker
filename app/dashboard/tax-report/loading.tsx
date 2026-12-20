import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function TaxReportLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Tax Report" text="View and download your comprehensive tax reports" />
      <PageLoading />
    </DashboardShell>
  )
}
