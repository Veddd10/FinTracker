"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { LayoutDashboard, MessageSquare, Settings, Briefcase, ChevronDown, Target, FileBarChart } from "lucide-react"

interface NavGroup {
  title: string
  icon: React.ElementType
  items: {
    href: string
    title: string
  }[]
}

export function ClientPortalNav() {
  const pathname = usePathname()
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    portfolio: true,
    planning: true,
    reports: true,
  })

  const toggleGroup = (group: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }))
  }

  const navGroups: NavGroup[] = [
    {
      title: "Overview",
      icon: LayoutDashboard,
      items: [
        {
          href: "/client-portal/dashboard",
          title: "Dashboard",
        },
        {
          href: "/client-portal/alerts",
          title: "Alerts & Notifications",
        },
      ],
    },
    {
      title: "Portfolio",
      icon: Briefcase,
      items: [
        {
          href: "/client-portal/portfolio",
          title: "Portfolio Summary",
        },
        {
          href: "/client-portal/portfolio/holdings",
          title: "Holdings",
        },
        {
          href: "/client-portal/portfolio/comparison",
          title: "Benchmark Comparison",
        },
        {
          href: "/client-portal/portfolio/rebalance",
          title: "Rebalancing",
        },
        {
          href: "/client-portal/portfolio/transactions",
          title: "Transactions",
        },
      ],
    },
    {
      title: "Planning",
      icon: Target,
      items: [
        {
          href: "/client-portal/goals",
          title: "Financial Goals",
        },
        {
          href: "/client-portal/planning/retirement",
          title: "Retirement Planning",
        },
      ],
    },
    {
      title: "Reports & Taxes",
      icon: FileBarChart,
      items: [
        {
          href: "/client-portal/reports/performance",
          title: "Performance Reports",
        },
        {
          href: "/client-portal/reports/tax",
          title: "Tax Documents",
        },
        {
          href: "/client-portal/documents",
          title: "Document Center",
        },
      ],
    },
  ]

  const standaloneLinks = [
    {
      href: "/client-portal/messages",
      icon: MessageSquare,
      title: "Messages",
    },
    {
      href: "/client-portal/settings",
      icon: Settings,
      title: "Settings",
    },
  ]

  return (
    <div className="hidden w-64 flex-col border-r bg-background md:flex">
      <div className="flex flex-col gap-1 p-4">
        {navGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            <button
              onClick={() => toggleGroup(group.title.toLowerCase())}
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted cursor-pointer"
            >
              <div className="flex items-center">
                <group.icon className="mr-2 h-4 w-4" />
                {group.title}
              </div>
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", openGroups[group.title.toLowerCase()] && "rotate-180")}
              />
            </button>
            {openGroups[group.title.toLowerCase()] && (
              <div className="ml-4 space-y-1 pl-2 border-l">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      pathname === item.href ? "bg-muted hover:bg-muted" : "hover:bg-transparent hover:underline",
                      "justify-start w-full font-normal cursor-pointer",
                    )}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mt-4 pt-4 border-t">
          {standaloneLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                buttonVariants({ variant: "ghost" }),
                pathname === link.href ? "bg-muted hover:bg-muted" : "hover:bg-transparent hover:underline",
                "justify-start w-full",
              )}
            >
              <link.icon className="mr-2 h-4 w-4" />
              {link.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
