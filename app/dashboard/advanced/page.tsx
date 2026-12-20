"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AIFinancialAssistant } from "@/components/ai-financial-assistant"
import { PortfolioOptimization } from "@/components/portfolio-optimization"
import { RiskAnalysis } from "@/components/risk-analysis"
import { AlgoTrading } from "@/components/algo-trading"
import { PerformanceAttribution } from "@/components/performance-attribution"
import { VoiceCommandGuide } from "@/components/voice-command-guide"

export default function AdvancedPage() {
  return (
    <div className="flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Advanced Financial Tools</h2>
        <VoiceCommandGuide />
      </div>
      <p className="text-muted-foreground">
        Leverage cutting-edge financial technology to optimize your finances and make data-driven decisions.
      </p>

      <Tabs defaultValue="ai-assistant" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="ai-assistant" className="cursor-pointer">
            AI Assistant
          </TabsTrigger>
          <TabsTrigger value="portfolio-optimization" className="cursor-pointer">
            Portfolio Optimization
          </TabsTrigger>
          <TabsTrigger value="risk-analysis" className="cursor-pointer">
            Risk Analysis
          </TabsTrigger>
          <TabsTrigger value="algo-trading" className="cursor-pointer">
            Algo Trading
          </TabsTrigger>
          <TabsTrigger value="performance" className="cursor-pointer">
            Performance Attribution
          </TabsTrigger>
        </TabsList>
        <TabsContent value="ai-assistant" className="mt-6">
          <AIFinancialAssistant />
        </TabsContent>
        <TabsContent value="portfolio-optimization" className="mt-6">
          <PortfolioOptimization />
        </TabsContent>
        <TabsContent value="risk-analysis" className="mt-6">
          <RiskAnalysis />
        </TabsContent>
        <TabsContent value="algo-trading" className="mt-6">
          <AlgoTrading />
        </TabsContent>
        <TabsContent value="performance" className="mt-6">
          <PerformanceAttribution />
        </TabsContent>
      </Tabs>
    </div>
  )
}
