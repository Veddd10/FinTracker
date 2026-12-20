import { PageLoading } from "@/components/ui/page-loading"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function TaxDeductionsLoading() {
  return (
    <DashboardShell>
      <DashboardHeader
        heading="Tax Deductions & Comparison"
        text="Analyze your tax deductions and compare tax regimes"
      />
      <PageLoading />
    </DashboardShell>
  )
}
