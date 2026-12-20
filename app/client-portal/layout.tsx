import type React from "react"
import type { Metadata } from "next"
import { ClientAuthProvider } from "@/lib/client-auth"
import { Toaster } from "@/components/toaster"

export const metadata: Metadata = {
  title: "Client Portal | FinTrack",
  description: "Access your investment portfolio and financial information",
}

export default function ClientPortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClientAuthProvider>
      <div className="min-h-screen bg-gray-50">
        {children}
        <Toaster />
      </div>
    </ClientAuthProvider>
  )
}
