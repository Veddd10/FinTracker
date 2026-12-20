import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, DollarSign, PiggyBank, TrendingUp, CreditCard } from "lucide-react"

export default function FinancialTipsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center px-4 sm:px-8">
          <Link href="/" className="text-lg font-semibold">
            FinTrack
          </Link>
          <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
            <Link href="/login" className="text-sm font-medium hover:underline">
              Login
            </Link>
            <Link href="/register" className="text-sm font-medium hover:underline">
              Register
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-12">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Financial Tips & Strategies</h1>

          <div className="mb-12">
            <p className="text-lg mb-6">
              Improve your financial health with these practical tips and strategies. Whether you're just starting your
              financial journey or looking to optimize your existing approach, we've got you covered.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Budgeting Basics</CardTitle>
                <CardDescription>Master the fundamentals of effective budgeting</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Track every expense for at least one month to understand your spending patterns</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Review and adjust your budget quarterly to stay on track</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Use FinTrack's budgeting tools to automate the process</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <PiggyBank className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Saving Strategies</CardTitle>
                <CardDescription>Build your savings with proven techniques</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Set up automatic transfers to your savings account on payday</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Build an emergency fund covering 3-6 months of expenses</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Use the 24-hour rule for non-essential purchases to avoid impulse buying</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Save windfalls like tax refunds or bonuses instead of spending them</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Investment Fundamentals</CardTitle>
                <CardDescription>Grow your wealth through smart investing</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Start investing early to benefit from compound interest</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Diversify your portfolio to manage risk</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Maximize retirement account contributions, especially if employer-matched</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Consider low-cost index funds for long-term growth</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CreditCard className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Debt Management</CardTitle>
                <CardDescription>Strategies to reduce and eliminate debt</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Prioritize high-interest debt first (debt avalanche method)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Consider debt consolidation for multiple high-interest debts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Always pay more than the minimum payment on credit cards</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Use FinTrack's debt payoff calculator to create a repayment plan</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg mb-4">Ready to put these tips into action?</p>
            <Button size="lg" asChild>
              <Link href="/register">Start Tracking Your Finances</Link>
            </Button>
          </div>
        </div>
      </main>

      <footer className="border-t py-8 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">© 2025 FinTrack. All rights reserved.</p>
            <p className="text-sm text-muted-foreground mt-4 md:mt-0">Made for better financial management</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
