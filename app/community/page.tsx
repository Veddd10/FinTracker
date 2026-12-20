import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function CommunityPage() {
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
          <h1 className="text-3xl font-bold mb-8">FinTrack Community</h1>

          <div className="mb-8">
            <p className="text-lg mb-4">
              Join our community of financial enthusiasts to share tips, ask questions, and learn from others on their
              financial journey.
            </p>
            <div className="flex gap-4">
              <Button>Join Community</Button>
              <Button variant="outline">Browse Topics</Button>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-6">Recent Discussions</h2>

          <div className="grid gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>How to save for retirement in your 30s?</CardTitle>
                    <span className="text-sm text-muted-foreground">2 days ago</span>
                  </div>
                  <CardDescription>Started by John Doe • 15 replies</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    I'm 32 and just starting to think seriously about retirement. What strategies have worked for you?
                    I'm especially interested in balancing retirement savings with other financial goals like buying a
                    home.
                  </p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">John Doe</span>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/community/discussion/${i}`}>View Discussion</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/community/discussions">View All Discussions</Link>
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
