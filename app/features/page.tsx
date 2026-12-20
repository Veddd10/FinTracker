import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { BarChart3, PieChart, TrendingUp, CreditCard, Bell, Shield, Wallet, Calendar, ArrowRight } from "lucide-react"

export default function FeaturesPage() {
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

      <main className="flex-1">
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4 mb-12">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Powerful Features for Your Financial Journey
              </h1>
              <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Discover all the tools and features that make FinTrack the perfect companion for managing your personal
                finances.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CreditCard className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Transaction Tracking</CardTitle>
                  <CardDescription>Easily record and categorize all your financial transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Record income and expenses</li>
                    <li>Categorize transactions</li>
                    <li>Add notes and details</li>
                    <li>Search and filter history</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <BarChart3 className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Financial Reports</CardTitle>
                  <CardDescription>Visualize your finances with interactive charts and reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Income vs. expenses overview</li>
                    <li>Monthly and yearly comparisons</li>
                    <li>Category breakdown</li>
                    <li>Spending trends over time</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <PieChart className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Budget Management</CardTitle>
                  <CardDescription>Set and track budgets to control your spending</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Create category-based budgets</li>
                    <li>Track progress with visual indicators</li>
                    <li>Receive alerts when approaching limits</li>
                    <li>Adjust budgets as needed</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <TrendingUp className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Financial Goals</CardTitle>
                  <CardDescription>Set savings goals and track your progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Create short and long-term goals</li>
                    <li>Track progress visually</li>
                    <li>Set target dates and milestones</li>
                    <li>Celebrate achievements</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <Bell className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Smart Notifications</CardTitle>
                  <CardDescription>Stay informed with timely alerts and reminders</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Budget limit alerts</li>
                    <li>Bill payment reminders</li>
                    <li>Weekly financial summaries</li>
                    <li>Unusual spending notifications</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <Shield className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Secure & Private</CardTitle>
                  <CardDescription>Your financial data is protected and private</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>End-to-end encryption</li>
                    <li>No third-party data sharing</li>
                    <li>Export and backup options</li>
                    <li>Account deletion at any time</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <Wallet className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Financial Insights</CardTitle>
                  <CardDescription>Gain valuable insights into your spending habits</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Spending pattern analysis</li>
                    <li>Month-to-month comparisons</li>
                    <li>Identify saving opportunities</li>
                    <li>Personalized recommendations</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <Calendar className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle>Calendar Integration</CardTitle>
                  <CardDescription>Plan your finances with calendar-based tools</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>Schedule recurring transactions</li>
                    <li>Bill payment calendar</li>
                    <li>Income forecast</li>
                    <li>Financial event planning</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 lg:col-span-3 bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-2xl">Ready to take control of your finances?</CardTitle>
                  <CardDescription className="text-primary-foreground/90">
                    Join thousands of users who are already managing their money more effectively with FinTrack.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <Link href="/register">
                    <Button variant="secondary" size="lg">
                      Get Started Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">FinTrack</h3>
              <p className="text-sm text-muted-foreground">
                Take control of your finances with our powerful personal finance tracker.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="text-muted-foreground hover:text-foreground">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  <span className="sr-only">Facebook</span>
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                  <span className="sr-only">Twitter</span>
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                  <span className="sr-only">Instagram</span>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-muted-foreground hover:text-foreground">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/features" className="text-muted-foreground hover:text-foreground">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="text-muted-foreground hover:text-foreground">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="text-muted-foreground hover:text-foreground">
                    Register
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/blog" className="text-muted-foreground hover:text-foreground">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/help-center" className="text-muted-foreground hover:text-foreground">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/community" className="text-muted-foreground hover:text-foreground">
                    Community
                  </Link>
                </li>
                <li>
                  <Link href="/financial-tips" className="text-muted-foreground hover:text-foreground">
                    Financial Tips
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/privacy-policy" className="text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-of-service" className="text-muted-foreground hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/cookie-policy" className="text-muted-foreground hover:text-foreground">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/security" className="text-muted-foreground hover:text-foreground">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">© 2025 FinTrack. All rights reserved.</p>
            <p className="text-sm text-muted-foreground mt-4 md:mt-0">Made for better financial management</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
