"use client"

import type React from "react"
import Link from "next/link"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Bot, TrendingUp, PieChart, Calculator, Lightbulb } from "lucide-react"
import { useAuth } from "@/lib/auth"
import { useCurrency } from "@/lib/currency-context"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

interface QuickAction {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  action: string
}

const quickActions: QuickAction[] = [
  {
    id: "portfolio-analysis",
    title: "Portfolio Analysis",
    description: "Get insights on your investment portfolio",
    icon: PieChart,
    action: "Analyze my investment portfolio and provide recommendations for improvement",
  },
  {
    id: "budget-advice",
    title: "Budget Optimization",
    description: "Tips to optimize your budget",
    icon: Calculator,
    action: "Help me optimize my budget based on my spending patterns",
  },
  {
    id: "investment-ideas",
    title: "Investment Ideas",
    description: "Discover new investment opportunities",
    icon: TrendingUp,
    action: "Suggest some investment opportunities based on my risk profile",
  },
  {
    id: "financial-goals",
    title: "Goal Planning",
    description: "Plan your financial goals",
    icon: Lightbulb,
    action: "Help me create a plan to achieve my financial goals",
  },
]

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useAuth()
  const { formatCurrency } = useCurrency()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message when first opened
      const welcomeMessage: Message = {
        id: "welcome",
        type: "assistant",
        content: `Hello ${user?.name || "there"}! I'm your AI financial assistant. I can help you with portfolio analysis, budget optimization, investment advice, and financial planning. How can I assist you today?`,
        timestamp: new Date(),
        suggestions: [
          "Analyze my portfolio",
          "Help with budgeting",
          "Investment recommendations",
          "Financial goal planning",
        ],
      }
      setMessages([welcomeMessage])
    }
  }, [isOpen, user?.name])

  const generateAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))

    // Mock AI responses based on keywords
    const message = userMessage.toLowerCase()

    if (message.includes("portfolio") || message.includes("investment")) {
      return `Based on your current portfolio, I notice you have a good diversification across different asset classes. Here are my recommendations:

📊 **Portfolio Insights:**
• Your stock allocation is well-balanced at 65%
• Consider increasing your bond allocation to 20% for stability
• Your dividend stocks are performing well with an average yield of 2.8%

💡 **Suggestions:**
• Rebalance quarterly to maintain target allocation
• Consider adding some international exposure (10-15%)
• Your tech sector exposure might be slightly high - consider diversifying

Would you like me to analyze any specific investments or sectors?`
    }

    if (message.includes("budget") || message.includes("spending")) {
      return `I've analyzed your spending patterns and here's what I found:

💰 **Budget Analysis:**
• Your savings rate is healthy at 22% of income
• Largest expense category: Housing (32%)
• Discretionary spending: 18% (within recommended range)

🎯 **Optimization Tips:**
• Consider the 50/30/20 rule: 50% needs, 30% wants, 20% savings
• Your dining out expenses could be reduced by 15%
• Great job on keeping transportation costs low!

📈 **Action Items:**
• Set up automatic transfers to savings
• Review subscriptions monthly
• Consider a high-yield savings account

Need help setting up a specific budget category?`
    }

    if (message.includes("goal") || message.includes("plan")) {
      return `Let's work on your financial goals! Here's a strategic approach:

🎯 **Goal Setting Framework:**
• Emergency Fund: 6 months of expenses (Priority: High)
• Retirement: 15% of income to 401k/IRA
• Investment Goals: Based on your risk tolerance

📅 **Timeline Recommendations:**
• Short-term (1-2 years): High-yield savings, CDs
• Medium-term (3-7 years): Balanced portfolio
• Long-term (8+ years): Growth-focused investments

💡 **Next Steps:**
• Define specific, measurable goals
• Set up automatic contributions
• Review and adjust quarterly

What specific financial goal would you like to focus on first?`
    }

    if (message.includes("dividend")) {
      return `Great question about dividends! Here's what I recommend:

💵 **Dividend Strategy:**
• Your current dividend yield is solid at 2.8%
• Focus on dividend growth stocks, not just high yield
• Consider dividend ETFs for diversification

📊 **Top Dividend Sectors:**
• Utilities (stable, 3-5% yield)
• REITs (higher yield, tax considerations)
• Consumer staples (consistent growth)

⚠️ **Important Notes:**
• Don't chase yield - focus on sustainability
• Reinvest dividends for compound growth
• Consider tax implications in taxable accounts

Would you like specific dividend stock recommendations?`
    }

    // Default response
    return `I understand you're asking about "${userMessage}". As your AI financial assistant, I can help with:

🔍 **My Capabilities:**
• Portfolio analysis and optimization
• Budget planning and expense tracking
• Investment research and recommendations
• Financial goal setting and planning
• Risk assessment and management
• Tax optimization strategies

💬 **Try asking me:**
• "How's my portfolio performing?"
• "Help me create a budget"
• "What are good investment options?"
• "How can I save for retirement?"

What specific area would you like to explore?`
  }

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    try {
      const aiResponse = await generateAIResponse(content)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: aiResponse,
        timestamp: new Date(),
        suggestions: ["Tell me more", "Show me examples", "What's next?", "Different approach"],
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleQuickAction = (action: string) => {
    handleSendMessage(action)
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  return (
    <>
      {/* Floating AI Assistant Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link href="/dashboard/ai-assistant">
          <Button
            size="lg"
            className="rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-all duration-200 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            <Bot className="h-6 w-6" />
          </Button>
        </Link>
      </div>
    </>
  )
}
