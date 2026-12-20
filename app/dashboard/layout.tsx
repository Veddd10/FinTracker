"use client"

import type React from "react"
import { useState } from "react"
import { DashboardNav } from "@/components/dashboard-nav"
import { UserNav } from "@/components/user-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { NotificationCenter } from "@/components/notification-center"
import { LanguageSwitcher } from "@/components/language-switcher"
import { AIAssistant } from "@/components/ai-assistant"
import { AddTransactionDialog } from "@/components/add-transaction-dialog"
import { Button } from "@/components/ui/button"
import { Menu, Zap, Sparkles, Plus } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

// IMPORTANT IMPORT
import { TransactionsProvider } from "@/lib/transactions"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [quickAddOpen, setQuickAddOpen] = useState(false)

  return (
    <TransactionsProvider>
      <div className="relative flex h-screen overflow-hidden bg-gradient-to-br from-violet-50 via-background to-cyan-50 dark:from-violet-950/40 dark:via-background dark:to-cyan-950/30">
        {/* Modern background: soft color blobs and a dot grid */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-400/30 blur-3xl dark:bg-violet-600/20" />
          <div className="absolute top-1/3 -right-40 h-[450px] w-[450px] rounded-full bg-cyan-400/30 blur-3xl dark:bg-cyan-600/20" />
          <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-pink-400/20 blur-3xl dark:bg-pink-600/15" />
          <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--foreground)/0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        {/* Desktop Sidebar: the outer box is centered vertically and shifted slightly left */}
        <div className="hidden md:flex md:w-64 md:flex-col md:justify-center">
          <div className="-translate-x-2 m-3 flex max-h-[85vh] flex-col overflow-y-auto rounded-3xl border border-border/60 bg-background/70 pb-4 pt-4 shadow-xl shadow-violet-500/10 backdrop-blur-md">
            <div className="flex flex-shrink-0 items-center gap-2.5 px-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-black tracking-tight">FinTrack</h1>
            </div>
            <div className="mt-4 flex flex-col">
              <DashboardNav />
            </div>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="fixed left-4 top-4 z-40 rounded-full bg-background/70 backdrop-blur-md md:hidden"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="w-64 border-r-0 bg-background/80 p-0 backdrop-blur-xl">
            <div className="flex h-full flex-col overflow-y-auto pt-5">
              <div className="flex flex-shrink-0 items-center gap-2.5 px-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <h1 className="text-xl font-black tracking-tight">FinTrack</h1>
              </div>
              <div className="mt-5 flex flex-grow flex-col">
                <DashboardNav />
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header: frosted glass bar with a gradient border and soft glow */}
          <header className="relative m-3 mb-0 flex items-center justify-between overflow-hidden rounded-2xl border border-violet-400/30 bg-background/70 px-6 py-3 shadow-lg shadow-violet-500/10 backdrop-blur-xl">
            {/* Thin gradient accent line along the bottom edge */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent" />
            {/* Soft glow behind the header */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-400/20 blur-3xl" />

            {/* Left: greeting badge (shown on desktop, hidden on mobile to make room for the menu button) */}
            <div className="relative flex items-center gap-2 md:pl-0 pl-12">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                <Sparkles className="h-3.5 w-3.5" />
                Your finances, live
              </span>
            </div>

            {/* Right: action buttons in a rounded pill */}
            <div className="relative flex items-center gap-1 rounded-full border border-border/60 bg-background/60 p-1 shadow-sm">
              <NotificationCenter />
              <LanguageSwitcher />
              <ThemeToggle />
              <div className="mx-1 h-6 w-px bg-border/70" />
              <UserNav />
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>

        {/* Quick add: opens Add Transaction from any dashboard page */}
        <button
          type="button"
          onClick={() => setQuickAddOpen(true)}
          aria-label="Add transaction"
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-xl shadow-violet-500/40 transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-95"
        >
          <Plus className="h-6 w-6" />
        </button>
        <AddTransactionDialog open={quickAddOpen} onOpenChange={setQuickAddOpen} />

        <AIAssistant />
      </div>
    </TransactionsProvider>
  )
}