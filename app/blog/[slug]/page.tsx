import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User } from "lucide-react"

// Sample blog post data - in a real app, this would come from a database or CMS
const blogPosts = [
  {
    slug: "financial-tips-2025",
    title: "Financial Tips for 2025",
    date: "March 15, 2025",
    author: "Sarah Johnson",
    content: `
      <p>As we navigate through 2025, managing your finances effectively has never been more important. With inflation rates stabilizing and new investment opportunities emerging, it's crucial to adapt your financial strategy to the current economic landscape.</p>
      
      <h2>1. Embrace Digital Banking Innovations</h2>
      <p>The banking sector continues to evolve with AI-powered financial assistants becoming more sophisticated. These tools can analyze your spending patterns, suggest budget adjustments, and even predict future expenses with remarkable accuracy. Take advantage of these features to gain deeper insights into your financial habits.</p>
      
      <h2>2. Diversify Your Investment Portfolio</h2>
      <p>While traditional investment vehicles remain important, consider allocating a portion of your portfolio to emerging sectors like sustainable energy, biotechnology, and digital infrastructure. These areas are showing promising growth potential as global priorities shift toward sustainability and technological advancement.</p>
      
      <h2>3. Build Multiple Income Streams</h2>
      <p>The gig economy and digital platforms have made it easier than ever to develop additional income sources. Whether it's freelancing, creating digital products, or participating in the sharing economy, having multiple revenue streams can provide financial stability and accelerate your savings goals.</p>
      
      <h2>4. Prioritize Financial Literacy</h2>
      <p>Take time to educate yourself about personal finance concepts. Understanding terms like compound interest, tax-advantaged accounts, and risk management can significantly impact your financial decision-making. Many online platforms offer free or affordable courses tailored to different knowledge levels.</p>
      
      <h2>5. Regularly Review and Adjust Your Financial Plan</h2>
      <p>Set quarterly reviews of your financial goals and progress. Economic conditions, personal circumstances, and financial markets change constantly, so your strategy should be flexible enough to adapt. Use these reviews to celebrate achievements and recalibrate as needed.</p>
      
      <p>By implementing these strategies consistently, you'll be better positioned to achieve financial stability and growth in 2025 and beyond. Remember that personal finance is indeed personal—tailor these tips to your unique situation and goals.</p>
    `,
  },
  {
    slug: "budgeting-basics",
    title: "Budgeting Basics for Beginners",
    date: "February 28, 2025",
    author: "Michael Chen",
    content: `
      <p>Creating and sticking to a budget is the foundation of financial success. This guide will walk you through the essential steps to establish a budget that works for your lifestyle and goals.</p>
      
      <h2>Understanding Your Income and Expenses</h2>
      <p>The first step in budgeting is gaining a clear picture of your financial situation. Track all sources of income and categorize your expenses over a month to understand where your money is going. Many are surprised to discover how small purchases add up over time.</p>
      
      <h2>The 50/30/20 Rule</h2>
      <p>A popular budgeting framework is the 50/30/20 rule: allocate 50% of your income to needs (housing, food, utilities), 30% to wants (entertainment, dining out), and 20% to savings and debt repayment. This balanced approach ensures you're covering essentials while still enjoying life and building financial security.</p>
      
      <h2>Choosing the Right Budgeting Tools</h2>
      <p>From spreadsheets to specialized apps like FinTrack, finding the right tool can make budgeting much easier. Look for features that align with your preferences—whether you prefer detailed tracking or a more automated approach.</p>
      
      <h2>Building Emergency Savings</h2>
      <p>Before focusing on other financial goals, establish an emergency fund covering 3-6 months of essential expenses. This safety net provides peace of mind and prevents financial setbacks from derailing your progress.</p>
      
      <h2>Adjusting Your Budget Over Time</h2>
      <p>A budget isn't set in stone. As your income, expenses, and goals change, your budget should evolve too. Schedule regular reviews to ensure your financial plan remains aligned with your current circumstances and future aspirations.</p>
      
      <p>Remember that budgeting isn't about restriction—it's about intentionality. By making conscious decisions about your money, you gain control over your financial future and create opportunities for the things that matter most to you.</p>
    `,
  },
]

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  // Find the blog post with the matching slug
  const post = blogPosts.find((post) => post.slug === params.slug) || blogPosts[0]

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
          <Link href="/blog">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
          </Link>
        </div>

        <article className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>

          <div className="flex items-center gap-4 text-muted-foreground mb-8">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              <span className="text-sm">{post.date}</span>
            </div>
            <div className="flex items-center">
              <User className="h-4 w-4 mr-2" />
              <span className="text-sm">{post.author}</span>
            </div>
          </div>

          <div
            className="prose prose-sm md:prose-base dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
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
