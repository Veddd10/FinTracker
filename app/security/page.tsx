import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield, Lock, Eye, Server, Database, FileCheck } from "lucide-react"

export default function SecurityPage() {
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

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Shield className="h-16 w-16 mx-auto text-primary mb-4" />
            <h1 className="text-3xl font-bold mb-4">Security at FinTrack</h1>
            <p className="text-lg max-w-2xl mx-auto">
              Your financial data is sensitive, and we take its security seriously. Learn about the measures we take to
              protect your information.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 mb-12">
            <div className="flex gap-4">
              <Lock className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Encryption</h2>
                <p className="text-muted-foreground">
                  All data transmitted between your device and our servers is encrypted using industry-standard TLS
                  protocols. Your financial information is also encrypted at rest in our databases.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Eye className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Privacy Controls</h2>
                <p className="text-muted-foreground">
                  You have full control over your data. We never share your financial information with third parties
                  without your explicit consent, and you can export or delete your data at any time.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Server className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Secure Infrastructure</h2>
                <p className="text-muted-foreground">
                  Our application is hosted on secure, SOC 2 compliant cloud infrastructure with multiple layers of
                  security controls, including firewalls, intrusion detection, and regular security audits.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Database className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Data Protection</h2>
                <p className="text-muted-foreground">
                  We implement strict data protection measures, including regular backups, disaster recovery plans, and
                  data minimization practices to ensure your information is safe and available.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-muted p-6 rounded-lg mb-12">
            <div className="flex gap-4 items-start">
              <FileCheck className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Our Security Commitment</h2>
                <p className="mb-4">
                  At FinTrack, security isn't just a feature—it's a core principle. We continuously monitor and improve
                  our security practices to stay ahead of potential threats and protect your financial data.
                </p>
                <p>
                  Our team regularly undergoes security training, and we conduct periodic security assessments and
                  penetration testing to identify and address potential vulnerabilities before they can be exploited.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Have Security Concerns?</h2>
            <p className="mb-6">
              If you have any questions about our security practices or want to report a security issue, please contact
              our security team.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact-security">Contact Security Team</Link>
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
