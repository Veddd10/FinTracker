"use client"

import { AIFinancialAssistant } from "@/components/ai-financial-assistant"

export default function AIAssistantPage() {
  return (
    <div className="flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">AI Financial Assistant</h2>
          <p className="text-muted-foreground">Get personalized financial insights and advice powered by AI</p>
        </div>
      </div>

      <AIFinancialAssistant />
    </div>
  )
}
