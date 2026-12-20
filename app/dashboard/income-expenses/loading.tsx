import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function IncomeExpensesLoading() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Income vs Expenses" text="Compare your income and expenses" />
      <PageLoading />
    </DashboardShell>
  )
}
