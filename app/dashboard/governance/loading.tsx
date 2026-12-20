import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function GovernanceLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Governance" text="Track and analyze your governance practices" />
      <PageLoading />
    </DashboardShell>
  )
}
