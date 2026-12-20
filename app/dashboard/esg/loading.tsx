import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function ESGLoading() {
  return (
    <DashboardShell>
      <DashboardHeader
        heading="ESG Impact"
        text="Track and analyze your Environmental, Social, and Governance impact"
      />
      <PageLoading />
    </DashboardShell>
  )
}
