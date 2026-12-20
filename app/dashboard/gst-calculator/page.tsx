"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GSTCalculator } from "@/components/gst-calculator"
import { GSTInvoiceGenerator } from "@/components/gst-invoice-generator"
import { GSTReturnsAssistant } from "@/components/gst-returns-assistant"

export default function GSTCalculatorPage() {
  const [activeTab, setActiveTab] = useState("calculator")

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">GST Tools</h1>
        <p className="text-muted-foreground">Comprehensive GST tools for Indian businesses</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
          <TabsTrigger value="calculator">GST Calculator</TabsTrigger>
          <TabsTrigger value="invoice">Invoice Generator</TabsTrigger>
          <TabsTrigger value="returns">GST Returns</TabsTrigger>
        </TabsList>

        <TabsContent value="calculator">
          <GSTCalculator />
        </TabsContent>

        <TabsContent value="invoice">
          <GSTInvoiceGenerator />
        </TabsContent>

        <TabsContent value="returns">
          <GSTReturnsAssistant />
        </TabsContent>
      </Tabs>
    </div>
  )
}
