import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { Toaster } from "@/components/toaster"

export default function HelpCenterPage() {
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
          <h1 className="text-3xl font-bold mb-8">Help Center</h1>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How do I add a transaction?</AccordionTrigger>
                <AccordionContent>
                  To add a transaction, click on the "Add Transaction" button on your dashboard. Fill in the transaction
                  details including amount, description, category, and date, then click "Add Transaction" to save it.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How do I set up a budget?</AccordionTrigger>
                <AccordionContent>
                  Navigate to the Budget page from the sidebar menu. Click on "Add Budget", select a category, enter
                  your monthly budget amount, and click "Add Budget" to create it.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Can I export my financial data?</AccordionTrigger>
                <AccordionContent>
                  Yes, you can export your data from the Settings page. Go to Settings, select the "Security & Data"
                  tab, and click on the "Export" button to download your data as a JSON file.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>How do I change my account settings?</AccordionTrigger>
                <AccordionContent>
                  Go to the Settings page from the sidebar menu. You can update your profile information, change
                  appearance preferences, and manage notification settings from there.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>Is my financial data secure?</AccordionTrigger>
                <AccordionContent>
                  Yes, we take security seriously. Your data is encrypted and stored securely. We never share your
                  financial information with third parties without your explicit consent.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Contact Support</h2>
            <p className="mb-4">
              Need more help? Our support team is available to assist you with any questions or issues you may have.
            </p>
            <Button asChild>
              <Link href="/contact-support">Contact Support</Link>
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
      <Toaster />
    </div>
  )
}
