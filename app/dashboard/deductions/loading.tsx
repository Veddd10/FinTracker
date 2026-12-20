import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function DeductionsLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Deductions" text="Track and manage your regular deductions" />
      <PageLoading />
    </DashboardShell>
  )
}
