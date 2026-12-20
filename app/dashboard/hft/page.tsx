import type { Metadata } from "next"
import { HFTDashboard } from "@/components/hft-dashboard"
import { AdvancedOrderTypes } from "@/components/advanced-order-types"
import { MarketMicrostructure } from "@/components/market-microstructure"
import { RegulatoryCompliance } from "@/components/regulatory-compliance"
import { AdvancedAITrading } from "@/components/advanced-ai-trading"

export const metadata: Metadata = {
  title: "HFT Dashboard | QuantEdge",
  description: "High-Frequency Trading Dashboard with real-time market data and strategy monitoring",
}

export default function HFTPage() {
  return (
    <div className="space-y-8">
      <HFTDashboard />
      <AdvancedOrderTypes />
      <MarketMicrostructure />
      <AdvancedAITrading />
      <RegulatoryCompliance />
    </div>
  )
}
