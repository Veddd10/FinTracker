import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MessageSquare } from "lucide-react"

// Sample discussions data
const discussions = [
  {
    id: "1",
    title: "How to save for retirement in your 30s?",
    author: "John Doe",
    authorInitials: "JD",
    date: "2 days ago",
    replies: 15,
    excerpt:
      "I'm 32 and just starting to think seriously about retirement. What strategies have worked for you? I'm especially interested in balancing retirement savings with other financial goals like buying a home.",
  },
  {
    id: "2",
    title: "Best budgeting strategies for variable income?",
    author: "Emma Wilson",
    authorInitials: "EW",
    date: "4 days ago",
    replies: 8,
    excerpt:
      "As a freelancer, my income varies significantly from month to month. I'm struggling to create a consistent budget that works with this variability. Some months I earn twice what I do in others, which makes planning difficult.",
  },
  {
    id: "3",
    title: "Credit card rewards optimization",
    author: "Michael Chen",
    authorInitials: "MC",
    date: "1 week ago",
    replies: 23,
    excerpt:
      "I'm trying to maximize my credit card rewards but finding it hard to keep track of which card to use for different purchases. Does anyone have a system that works well for them?",
  },
  {
    id: "4",
    title: "First-time home buyer advice needed",
    author: "Sarah Johnson",
    authorInitials: "SJ",
    date: "1 week ago",
    replies: 31,
    excerpt:
      "I'm planning to buy my first home in the next year and feeling overwhelmed by the process. Any advice on saving for a down payment, improving credit score, and navigating the mortgage process?",
  },
  {
    id: "5",
    title: "Investing vs. paying off student loans",
    author: "David Thompson",
    authorInitials: "DT",
    date: "2 weeks ago",
    replies: 19,
    excerpt:
      "I have about $30,000 in student loans at 4.5% interest and $15,000 in savings. Should I focus on paying off the loans aggressively or invest some of my savings for potentially higher returns?",
  },
  {
    id: "6",
    title: "Best apps for expense tracking",
    author: "Lisa Garcia",
    authorInitials: "LG",
    date: "2 weeks ago",
    replies: 27,
    excerpt:
      "I'm looking for recommendations on expense tracking apps that sync well with multiple accounts and provide good insights into spending patterns. What are you using and why do you like it?",
  },
  {
    id: "7",
    title: "Tax optimization strategies",
    author: "Robert Kim",
    authorInitials: "RK",
    date: "3 weeks ago",
    replies: 12,
    excerpt:
      "I'm looking to reduce my tax burden legally. What strategies have worked well for you? I'm particularly interested in retirement accounts, HSAs, and other tax-advantaged options.",
  },
  {
    id: "8",
    title: "Emergency fund - how much is enough?",
    author: "Jennifer Lee",
    authorInitials: "JL",
    date: "3 weeks ago",
    replies: 24,
    excerpt:
      "The standard advice is 3-6 months of expenses, but I'm wondering if that's enough in today's economy. How big is your emergency fund and how did you decide on that amount?",
  },
]

export default function AllDiscussionsPage() {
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
          <Link href="/community">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Community
            </Button>
          </Link>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Community Discussions</h1>
            <Button>
              <MessageSquare className="mr-2 h-4 w-4" />
              Start New Discussion
            </Button>
          </div>

          <div className="grid gap-6">
            {discussions.map((discussion) => (
              <Card key={discussion.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{discussion.title}</CardTitle>
                    <span className="text-sm text-muted-foreground">{discussion.date}</span>
                  </div>
                  <CardDescription>
                    Started by {discussion.author} • {discussion.replies} replies
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground line-clamp-2">{discussion.excerpt}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>{discussion.authorInitials}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{discussion.author}</span>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/community/discussion/${discussion.id}`}>View Discussion</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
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
