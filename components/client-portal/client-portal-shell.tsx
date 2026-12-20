"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useClientAuth } from "@/lib/client-auth"
import { ClientPortalHeader } from "./client-portal-header"
import { ClientPortalNav } from "./client-portal-nav"
import { ClientPortalDashboard } from "./client-portal-dashboard"

export function ClientPortalShell() {
  const { user, isLoading } = useClientAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && !user && pathname !== "/client-portal/login") {
      router.push("/client-portal/login")
    }
  }, [user, isLoading, router, pathname])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex min-h-screen flex-col">
      <ClientPortalHeader />
      <div className="flex flex-1">
        <ClientPortalNav />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <ClientPortalDashboard />
        </main>
      </div>
    </div>
  )
}
