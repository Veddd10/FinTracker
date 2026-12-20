import { LanguageProvider } from "@/lib/language-context"
import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/toaster"
import { AuthProvider } from "@/lib/auth"
import { TransactionsProvider } from "@/lib/transactions"
import { BudgetsProvider } from "@/lib/budgets"
import { GoalsProvider } from "@/lib/goals"
import { RecurringTransactionsProvider } from "@/lib/recurring"
import { NotificationsProvider } from "@/lib/notifications"
import { CurrencyProvider } from "@/lib/currency-context"
import { RealtimeSyncProvider } from "@/lib/realtime-sync"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FinTrack - Your Personal Finance Tracker",
  description: "Track your finances with ease and intelligence - Data persists locally on your device",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <AuthProvider>
              <RealtimeSyncProvider>
                <CurrencyProvider>
                  <NotificationsProvider>
                    <TransactionsProvider>
                      <BudgetsProvider>
                        <GoalsProvider>
                          <RecurringTransactionsProvider>
                            {children}
                            <Toaster />
                          </RecurringTransactionsProvider>
                        </GoalsProvider>
                      </BudgetsProvider>
                    </TransactionsProvider>
                  </NotificationsProvider>
                </CurrencyProvider>
              </RealtimeSyncProvider>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}