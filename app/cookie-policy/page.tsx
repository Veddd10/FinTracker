import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function CookiePolicyPage() {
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
          <h1 className="text-3xl font-bold mb-8">Cookie Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: March 29, 2025</p>

          <div className="prose prose-sm dark:prose-invert max-w-none">
            <h2>1. What Are Cookies</h2>
            <p>
              Cookies are small pieces of text sent to your web browser by a website you visit. A cookie file is stored
              in your web browser and allows the service or a third-party to recognize you and make your next visit
              easier and the service more useful to you.
            </p>

            <h2>2. How We Use Cookies</h2>
            <p>
              When you use and access our service, we may place a number of cookie files in your web browser. We use
              cookies for the following purposes:
            </p>
            <ul>
              <li>To enable certain functions of the service</li>
              <li>To provide analytics</li>
              <li>To store your preferences</li>
              <li>To enable advertisements delivery, including behavioral advertising</li>
            </ul>
            <p>
              We use both session and persistent cookies on the service and we use different types of cookies to run the
              service:
            </p>
            <ul>
              <li>
                <strong>Essential cookies.</strong> We may use essential cookies to authenticate users and prevent
                fraudulent use of user accounts.
              </li>
              <li>
                <strong>Preferences cookies.</strong> We may use preferences cookies to remember information that
                changes the way the service behaves or looks, such as the "remember me" functionality or a user's
                language preference.
              </li>
              <li>
                <strong>Analytics cookies.</strong> We may use analytics cookies to track information about how the
                service is used so that we can make improvements.
              </li>
            </ul>

            <h2>3. Third-Party Cookies</h2>
            <p>
              In addition to our own cookies, we may also use various third-party cookies to report usage statistics of
              the service, deliver advertisements on and through the service, and so on.
            </p>

            <h2>4. What Are Your Choices Regarding Cookies</h2>
            <p>
              If you'd like to delete cookies or instruct your web browser to delete or refuse cookies, please visit the
              help pages of your web browser. Please note, however, that if you delete cookies or refuse to accept them,
              you might not be able to use all of the features we offer, you may not be able to store your preferences,
              and some of our pages might not display properly.
            </p>

            <h2>5. Where Can You Find More Information About Cookies</h2>
            <p>You can learn more about cookies at the following third-party websites:</p>
            <ul>
              <li>
                AllAboutCookies:{" "}
                <a href="http://www.allaboutcookies.org/" className="text-primary">
                  http://www.allaboutcookies.org/
                </a>
              </li>
              <li>
                Network Advertising Initiative:{" "}
                <a href="http://www.networkadvertising.org/" className="text-primary">
                  http://www.networkadvertising.org/
                </a>
              </li>
            </ul>

            <h2>6. Contact Us</h2>
            <p>If you have any questions about our Cookie Policy, please contact us at cookies@fintrack.com.</p>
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
