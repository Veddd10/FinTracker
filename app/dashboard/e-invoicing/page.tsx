"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EInvoiceGenerator } from "@/components/e-invoice-generator"
import { EInvoiceDashboard } from "@/components/e-invoice-dashboard"

export default function EInvoicingPage() {
  const [activeTab, setActiveTab] = useState("dashboard")

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">E-Invoicing</h1>
        <p className="text-muted-foreground">
          Generate and manage GST e-invoices for businesses with turnover above ₹5 crore
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-2">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="generate">Generate E-Invoice</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <EInvoiceDashboard />
        </TabsContent>

        <TabsContent value="generate">
          <EInvoiceGenerator />
        </TabsContent>
      </Tabs>
    </div>
  )
}
