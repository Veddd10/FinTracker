import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronRight, BarChart3, Zap, Shield, PiggyBank, Target, Calculator, Sparkles } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-gradient-to-br from-violet-50 via-background to-cyan-50 dark:from-violet-950/40 dark:via-background dark:to-cyan-950/30">
      {/* Modern background: soft color blobs and a dot grid */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-400/30 blur-3xl dark:bg-violet-600/20" />
        <div className="absolute top-1/3 -right-40 h-[450px] w-[450px] rounded-full bg-cyan-400/30 blur-3xl dark:bg-cyan-600/20" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-pink-400/20 blur-3xl dark:bg-pink-600/15" />
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--foreground)/0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Navigation: modern glass header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30 transition-transform group-hover:scale-105">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight">FinTrack</span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-border/50 bg-background/50 p-1 md:flex">
            <Link
              href="#features"
              className="rounded-full px-4 py-1.5 text-sm font-medium transition-colors hover:bg-violet-500/10 hover:text-violet-500"
            >
              Features
            </Link>
            <Link
              href="#about"
              className="rounded-full px-4 py-1.5 text-sm font-medium transition-colors hover:bg-cyan-500/10 hover:text-cyan-500"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="rounded-full px-4 py-1.5 text-sm font-medium transition-colors hover:bg-fuchsia-500/10 hover:text-fuchsia-500"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="outline" size="sm" className="rounded-full">
                Log In
              </Button>
            </Link>
            <Link href="/register" className="hidden md:block">
              <Button
                size="sm"
                className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="w-full py-24 md:py-32 lg:py-40">
        <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                Personal Finance Made Simple.
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Take Control of Your <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  Financial Future
                </span>
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Track expenses, create budgets, set goals, and get AI-powered insights to make smarter financial
                decisions.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/register">
                  <Button size="lg" className="gap-1.5 rounded-full">
                    Start Managing Money
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="lg" variant="outline" className="rounded-full">
                    Sign Up For Free
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square overflow-hidden rounded-3xl border border-border/40 bg-background/50 p-2 shadow-2xl shadow-violet-500/10">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-400/30 via-background to-cyan-400/20 rounded-2xl"></div>
                <div className="relative z-10 h-full w-full bg-[url('/financial-dashboard.png')] bg-cover bg-center rounded-2xl"></div>
                <div className="absolute bottom-4 left-4 right-4 z-20 rounded-2xl bg-background/80 backdrop-blur-md p-4 border border-border/40">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-violet-500" />
                      <span className="text-sm font-medium">Monthly Budget</span>
                    </div>
                    <div className="text-sm text-green-500 font-medium">On Track</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features: modern, gen-Z style */}
      <section id="features" className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-sm font-medium text-violet-600 dark:text-violet-300">
                <Zap className="h-3.5 w-3.5" />
                Everything You Need
              </div>
              <h2 className="text-3xl font-black tracking-tighter sm:text-4xl md:text-5xl">
                Smart Financial{" "}
                <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                  Management
                </span>
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                All the tools you need to manage your money effectively in one simple, intuitive platform.
              </p>
            </div>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 py-12 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-700 shadow-lg shadow-violet-500/30">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-xl font-bold">Expense Tracking</h3>
              <p className="relative mt-2 text-muted-foreground">
                Automatically categorize and track all your expenses to understand where your money goes.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/60 hover:shadow-xl hover:shadow-fuchsia-500/10">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 shadow-lg shadow-fuchsia-500/30">
                <PiggyBank className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-xl font-bold">Smart Budgeting</h3>
              <p className="relative mt-2 text-muted-foreground">
                Create flexible budgets that adapt to your lifestyle and help you stay on track.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-cyan-500/10">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-xl font-bold">Goal Setting</h3>
              <p className="relative mt-2 text-muted-foreground">
                Set and track financial goals with progress monitoring and achievement milestones.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-xl hover:shadow-amber-500/10">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-500/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-xl font-bold">AI Insights</h3>
              <p className="relative mt-2 text-muted-foreground">
                Get personalized financial advice and insights powered by artificial intelligence.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/10">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-xl font-bold">Financial Calculators</h3>
              <p className="relative mt-2 text-muted-foreground">
                Access EMI, SIP, and other financial calculators to make informed decisions.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-rose-400/60 hover:shadow-xl hover:shadow-rose-500/10">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-rose-500/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-xl font-bold">Secure & Private</h3>
              <p className="relative mt-2 text-muted-foreground">
                Your financial data is encrypted and secure with bank-level security measures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About: modern, gen-Z style */}
      <section id="about" className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-600 dark:text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Why Choose FinTrack
              </div>
              <h2 className="text-3xl font-black tracking-tighter sm:text-4xl md:text-5xl">
                Simple, Smart,{" "}
                <span className="bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                  Secure
                </span>
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                FinTrack makes personal finance management easy and accessible for everyone, regardless of their
                financial background.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 py-12 lg:grid-cols-2">
            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-cyan-500/10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl opacity-60 transition-opacity group-hover:opacity-100" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-2xl font-bold">Easy to Use</h3>
              <p className="relative mt-3 text-muted-foreground">
                Our intuitive interface makes it simple to track expenses, create budgets, and monitor your financial
                health without any learning curve.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl opacity-60 transition-opacity group-hover:opacity-100" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/30">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-2xl font-bold">AI-Powered</h3>
              <p className="relative mt-3 text-muted-foreground">
                Get personalized insights and recommendations from our AI assistant that learns from your spending
                patterns and financial goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-background/70 px-6 py-16 text-center backdrop-blur-md md:px-12">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl" />
            <div className="relative flex flex-col items-center justify-center space-y-6">
              <div className="space-y-3">
                <h2 className="text-3xl font-black tracking-tighter sm:text-4xl md:text-5xl">
                  Ready to{" "}
                  <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                    Take Control?
                  </span>
                </h2>
                <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Join thousands of users who have transformed their financial lives with FinTrack.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/register">
                  <Button size="lg" className="gap-1.5 rounded-full">
                    Get Started Free
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="rounded-full">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-border/40 bg-background/70 backdrop-blur-md">
        <div className="container flex flex-col items-center justify-center gap-4 py-10 md:h-24 md:flex-row md:py-0">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold">{"FinTrack"}</span>
          </div>
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <nav className="flex gap-4 md:gap-6">
              <Link href="/terms" className="text-xs transition-colors hover:text-primary md:text-sm">
                Terms
              </Link>
              <Link href="/privacy" className="text-xs transition-colors hover:text-primary md:text-sm">
                Privacy
              </Link>
              <Link href="/contact" className="text-xs transition-colors hover:text-primary md:text-sm">
                Contact
              </Link>
            </nav>
            <div className="text-center text-xs text-muted-foreground md:text-left">
              © {new Date().getFullYear()} FinTrack. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}