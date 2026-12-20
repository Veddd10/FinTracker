import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function TermsOfServicePage() {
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

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: March 29, 2025</p>

          <div className="prose prose-sm dark:prose-invert max-w-none">
            <h2>1. Introduction</h2>
            <p>
              Welcome to FinTrack. These Terms of Service govern your use of our website and services. By accessing or
              using FinTrack, you agree to be bound by these Terms. If you disagree with any part of the terms, you may
              not access the service.
            </p>

            <h2>2. Accounts</h2>
            <p>
              When you create an account with us, you guarantee that the information you provide is accurate, complete,
              and current at all times. Inaccurate, incomplete, or obsolete information may result in the immediate
              termination of your account on the service.
            </p>
            <p>
              You are responsible for maintaining the confidentiality of your account and password, including but not
              limited to the restriction of access to your computer and/or account. You agree to accept responsibility
              for any and all activities or actions that occur under your account and/or password.
            </p>

            <h2>3. Service Usage</h2>
            <p>
              Our service allows you to track and manage your personal finances. You are responsible for the accuracy of
              the financial data you input into our system. We do not verify the accuracy of user-provided data.
            </p>
            <p>
              You agree not to use our service for any illegal or unauthorized purpose nor may you, in the use of the
              service, violate any laws in your jurisdiction.
            </p>

            <h2>4. Intellectual Property</h2>
            <p>
              The service and its original content, features, and functionality are and will remain the exclusive
              property of FinTrack and its licensors. The service is protected by copyright, trademark, and other laws
              of both the United States and foreign countries.
            </p>

            <h2>5. Termination</h2>
            <p>
              We may terminate or suspend your account and bar access to the service immediately, without prior notice
              or liability, under our sole discretion, for any reason whatsoever and without limitation, including but
              not limited to a breach of the Terms.
            </p>

            <h2>6. Limitation of Liability</h2>
            <p>
              In no event shall FinTrack, nor its directors, employees, partners, agents, suppliers, or affiliates, be
              liable for any indirect, incidental, special, consequential or punitive damages, including without
              limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access
              to or use of or inability to access or use the service.
            </p>

            <h2>7. Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision
              is material we will provide at least 30 days' notice prior to any new terms taking effect. What
              constitutes a material change will be determined at our sole discretion.
            </p>

            <h2>8. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at terms@fintrack.com.</p>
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
