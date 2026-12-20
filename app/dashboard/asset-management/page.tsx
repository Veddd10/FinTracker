import type { Metadata } from "next"
import { AssetManagementDashboard } from "@/components/asset-management-dashboard"
import { PortfolioOptimization } from "@/components/portfolio-optimization"

export const metadata: Metadata = {
  title: "Asset Management | QuantEdge",
  description: "Comprehensive asset management dashboard for portfolio analysis and optimization",
}

export default function AssetManagementPage() {
  return (
    <div className="space-y-8">
      <AssetManagementDashboard />
      <PortfolioOptimization />
    </div>
  )
}
