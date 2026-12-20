import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function SocialLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Social Impact" text="Track and analyze your social impact" />
      <PageLoading />
    </DashboardShell>
  )
}
