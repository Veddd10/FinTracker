"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, ThumbsUp, Send } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

// Sample discussion data - in a real app, this would come from a database
const discussions = [
  {
    id: "1",
    title: "How to save for retirement in your 30s?",
    author: "John Doe",
    authorInitials: "JD",
    date: "2 days ago",
    content: `I'm 32 and just starting to think seriously about retirement. What strategies have worked for you? I'm especially interested in balancing retirement savings with other financial goals like buying a home.

I currently contribute about 5% to my employer's 401(k) plan, which has a 3% match. I also have about $10,000 in a high-yield savings account that I'm considering moving to a Roth IRA. Any advice on allocation strategies or other retirement vehicles I should consider?`,
    replies: [
      {
        id: "r1",
        author: "Sarah Johnson",
        authorInitials: "SJ",
        date: "2 days ago",
        content:
          "I started seriously saving for retirement at 31. The best advice I can give is to max out your 401(k) contributions if possible, especially if your employer offers matching. That's essentially free money! After that, a Roth IRA is a great option since you're paying taxes now but withdrawals in retirement are tax-free.",
        likes: 5,
      },
      {
        id: "r2",
        author: "Michael Chen",
        authorInitials: "MC",
        date: "1 day ago",
        content:
          "Don't forget to consider a Health Savings Account (HSA) if you have a high-deductible health plan. It's triple tax-advantaged: tax-deductible contributions, tax-free growth, and tax-free withdrawals for qualified medical expenses. After age 65, you can withdraw for any purpose (paying only income tax, similar to a traditional IRA).",
        likes: 3,
      },
      {
        id: "r3",
        author: "Emily Rodriguez",
        authorInitials: "ER",
        date: "1 day ago",
        content:
          "I'm in a similar situation (33, saving for both retirement and a house). I've found that automating my savings has been key - I have automatic transfers set up for both goals. For retirement, I follow the common advice of 15% of income including employer match. For the house, I keep that in a separate high-yield savings account so I'm not tempted to touch it.",
        likes: 7,
      },
    ],
  },
  {
    id: "2",
    title: "Best budgeting strategies for variable income?",
    author: "Emma Wilson",
    authorInitials: "EW",
    date: "4 days ago",
    content: `As a freelancer, my income varies significantly from month to month. I'm struggling to create a consistent budget that works with this variability. Some months I earn twice what I do in others, which makes planning difficult.

I've tried basing my budget on my lowest earning month, but then I don't have a plan for the extra money in good months. I've also tried using a 3-month average, but that sometimes leaves me short in low-income months. Any advice from others with variable income?`,
    replies: [
      {
        id: "r1",
        author: "David Thompson",
        authorInitials: "DT",
        date: "3 days ago",
        content:
          "I've been freelancing for 5 years and found that creating a 'baseline budget' for essential expenses (housing, food, utilities, minimum debt payments) based on your lowest typical month works well. Then create a priority list for any additional income: emergency fund, debt payoff, retirement, short-term savings goals, etc. This way, you always cover the essentials and have a plan for surplus months.",
        likes: 8,
      },
      {
        id: "r2",
        author: "Sophia Garcia",
        authorInitials: "SG",
        date: "2 days ago",
        content:
          "The game-changer for me was building a 'buffer fund' equal to one month of expenses. I put all income into this account, then pay myself a consistent 'salary' each month based on my average income. This smooths out the peaks and valleys. It took about 6 months to build the buffer, but it's been worth it for the peace of mind and consistency.",
        likes: 12,
      },
    ],
  },
]

export default function DiscussionPage({ params }: { params: { id: string } }) {
  const [newReply, setNewReply] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Find the discussion with the matching ID
  const discussion = discussions.find((d) => d.id === params.id) || discussions[0]

  const handleSubmitReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newReply.trim()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real app, you would send this to your backend
    console.log("New reply:", newReply)

    toast({
      title: "Reply submitted",
      description: "Your reply has been added to the discussion.",
    })

    setNewReply("")
    setIsSubmitting(false)
  }

  const handleLike = (replyId: string) => {
    // In a real app, you would update the like count in your database
    toast({
      title: "Liked",
      description: "You liked this reply.",
    })
  }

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

        <div className="max-w-3xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-2xl font-bold">{discussion.title}</h1>
                <span className="text-sm text-muted-foreground">{discussion.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{discussion.authorInitials}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{discussion.author}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line">{discussion.content}</p>
            </CardContent>
          </Card>

          <h2 className="text-xl font-semibold mb-4">Replies ({discussion.replies.length})</h2>

          <div className="space-y-4 mb-8">
            {discussion.replies.map((reply) => (
              <Card key={reply.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{reply.authorInitials}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{reply.author}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{reply.date}</span>
                  </div>
                </CardHeader>
                <CardContent className="pb-2">
                  <p>{reply.content}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" onClick={() => handleLike(reply.id)}>
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    {reply.likes}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <Card>
            <form onSubmit={handleSubmitReply}>
              <CardHeader>
                <h3 className="text-lg font-semibold">Add Your Reply</h3>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Share your thoughts or advice..."
                  className="min-h-[120px]"
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  required
                />
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Post Reply"}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </form>
          </Card>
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
