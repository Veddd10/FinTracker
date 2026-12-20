"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useLanguage } from "@/lib/language-context"
import {
  LayoutDashboard,
  CreditCard,
  PiggyBank,
  Calculator,
  TrendingUp,
  TrendingDown,
  FileText,
  Target,
  Newspaper,
  User,
  HelpCircle,
  Receipt,
  CableIcon as CalcIcon,
  BookOpen,
  Headphones,
  Bot,
} from "lucide-react"

interface NavItem {
  // Translation key for the section or link label
  titleKey: string
  href?: string
  icon: React.ComponentType<{ className?: string }>
  items?: NavItem[]
}

const navItems: NavItem[] = [
  {
    titleKey: "nav.main",
    icon: LayoutDashboard,
    items: [
      { titleKey: "nav.dashboard", href: "/dashboard", icon: LayoutDashboard },
      { titleKey: "nav.transactions", href: "/dashboard/transactions", icon: CreditCard },
      { titleKey: "nav.budget", href: "/dashboard/budget", icon: PiggyBank },
      { titleKey: "nav.goals", href: "/dashboard/goals", icon: Target },
      { titleKey: "nav.payments", href: "/dashboard/payment-tracker", icon: Receipt },
    ],
  },
  {
    titleKey: "nav.analytics",
    icon: TrendingUp,
    items: [
      { titleKey: "nav.income", href: "/dashboard/income-analysis", icon: TrendingUp },
      { titleKey: "nav.spending", href: "/dashboard/spending-analysis", icon: TrendingDown },
      { titleKey: "nav.reports", href: "/dashboard/reports", icon: FileText },
    ],
  },
  {
    titleKey: "nav.calculators",
    icon: Calculator,
    items: [
      { titleKey: "nav.calculator", href: "/dashboard/calculator", icon: Calculator },
      { titleKey: "nav.emi", href: "/dashboard/emi-calculator", icon: CalcIcon },
      { titleKey: "nav.sip", href: "/dashboard/sip-calculator", icon: TrendingUp },
      { titleKey: "nav.swp", href: "/dashboard/swp-calculator", icon: TrendingUp },
    ],
  },
  {
    titleKey: "nav.marketTools",
    icon: Newspaper,
    items: [{ titleKey: "nav.marketNews", href: "/dashboard/market-news", icon: Newspaper }],
  },
  {
    titleKey: "nav.aiAssistant",
    icon: Bot,
    items: [{ titleKey: "nav.financialAdvisor", href: "/dashboard/ai-assistant", icon: Bot }],
  },
  {
    titleKey: "nav.account",
    icon: User,
    items: [{ titleKey: "nav.profile", href: "/dashboard/profile", icon: User }],
  },
  {
    titleKey: "nav.help",
    icon: HelpCircle,
    items: [
      { titleKey: "nav.faq", href: "/dashboard/faq", icon: HelpCircle },
      { titleKey: "nav.documentation", href: "/dashboard/documentation", icon: BookOpen },
      { titleKey: "nav.helpCenter", href: "/dashboard/help", icon: Headphones },
    ],
  },
]

export function DashboardNav() {
  const pathname = usePathname()
  const { t } = useLanguage()

  return (
    <ScrollArea className="h-full py-6 pl-6 pr-6">
      <div className="space-y-4">
        {navItems.map((section) => (
          <div key={section.titleKey}>
            <h4 className="mb-2 px-2 text-sm font-semibold text-muted-foreground">{t(section.titleKey)}</h4>
            <div className="space-y-1">
              {section.items?.map((item) => (
                <Button
                  key={item.href}
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className={cn("w-full justify-start", pathname === item.href && "bg-secondary")}
                  asChild
                >
                  <Link href={item.href || "#"}>
                    <item.icon className="mr-2 h-4 w-4" />
                    {t(item.titleKey)}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}