import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function TaxCalendarLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Tax Calendar" text="Important tax dates and deadlines" />
      <PageLoading />
    </DashboardShell>
  )
}
