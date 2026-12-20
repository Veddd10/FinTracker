import type { Metadata } from "next"
import { ClientPortalShell } from "@/components/client-portal/client-portal-shell"

export const metadata: Metadata = {
  title: "Client Portal | FinTrack",
  description: "View your investment portfolio performance and analytics",
}

export default function ClientPortalPage() {
  return <ClientPortalShell />
}
