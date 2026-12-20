import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function EnvironmentalLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Environmental Impact" text="Track and analyze your environmental impact" />
      <PageLoading />
    </DashboardShell>
  )
}
