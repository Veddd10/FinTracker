"use client"

import Link from "next/link"
import { useState, useEffect, useMemo, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth"
import { useTransactions, type Transaction } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useGoals } from "@/lib/goals"
import { useCurrency } from "@/lib/currency-context"
import {
  Bot,
  Brain,
  ChevronDown,
  ChevronUp,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Trash2,
  User,
  Volume2,
  VolumeX,
  ArrowRight,
  X,
} from "lucide-react"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

type Tone = "good" | "warning" | "info"

type Insight = {
  id: string
  title: string
  description: string
  action?: string
  href?: string
  tone: Tone
}

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

const toneStyles: Record<Tone, { label: string; className: string }> = {
  good: { label: "Good", className: "border-emerald-400/40 bg-emerald-500/10" },
  warning: { label: "Attention", className: "border-amber-400/40 bg-amber-500/10" },
  info: { label: "Tip", className: "border-violet-400/40 bg-violet-500/10" },
}

const QUICK_QUESTIONS = [
  "How much did I spend this month?",
  "Am I over budget?",
  "What's my savings rate?",
  "Where can I cut costs?",
  "How are my goals doing?",
  "Should I invest?",
]

// Income and expenses are detected from the amount sign, or from a saved type if one exists
const isIncome = (t: Transaction) => t.type === "income" || (t.type !== "expense" && t.amount > 0)
const isExpense = (t: Transaction) => t.type === "expense" || (t.type !== "income" && t.amount < 0)

// Uses the transaction's date, then createdAt, so no entry is dropped because of a missing date
const getDate = (t: Transaction): Date => {
  const raw = t.date || t.createdAt
  const parsed = raw ? new Date(raw) : new Date()
  return isNaN(parsed.getTime()) ? new Date() : parsed
}

export function AIFinancialAssistant() {
  const { user } = useAuth()
  const { transactions } = useTransactions()
  const { budgets } = useBudgets()
  const { goals } = useGoals()
  const { formatCurrency } = useCurrency()

  const [mountedAt] = useState(() => new Date())
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [streamingId, setStreamingId] = useState<string | null>(null)
  const [showInsights, setShowInsights] = useState(true)
  const [dismissed, setDismissed] = useState<string[]>([])
  const [isListening, setIsListening] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const [speakReplies, setSpeakReplies] = useState(false)

  const recognitionRef = useRef<any>(null)
  const streamTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const streamRef = useRef<{ id: string; text: string } | null>(null)
  const speakRef = useRef(false)
  const sendRef = useRef<(text: string) => void>(() => {})
  const endRef = useRef<HTMLDivElement>(null)

  const firstName = user?.name?.split(" ")[0] || "there"

  // Everything the assistant knows comes from your real records.
  // This recalculates whenever a transaction, budget, or goal changes.
  const summary = useMemo(() => {
    const now = new Date()
    const thisMonth = now.getMonth()
    const thisYear = now.getFullYear()
    const lastMonthDate = new Date(thisYear, thisMonth - 1, 1)

    let totalIncome = 0
    let totalExpenses = 0
    let monthIncome = 0
    let monthExpenses = 0
    let lastMonthExpenses = 0
    const monthCategories: Record<string, number> = {}
    const allCategories: string[] = []
    let biggest: { description: string; amount: number } | null = null

    for (const t of transactions) {
      const amount = Math.abs(t.amount)
      const date = getDate(t)
      const inThisMonth = date.getMonth() === thisMonth && date.getFullYear() === thisYear
      const inLastMonth =
        date.getMonth() === lastMonthDate.getMonth() && date.getFullYear() === lastMonthDate.getFullYear()
      const category = t.category || "Uncategorized"

      if (isIncome(t)) {
        totalIncome += amount
        if (inThisMonth) monthIncome += amount
      } else if (isExpense(t)) {
        totalExpenses += amount
        if (!allCategories.includes(category)) allCategories.push(category)

        if (inThisMonth) {
          monthExpenses += amount
          monthCategories[category] = (monthCategories[category] || 0) + amount
          if (!biggest || amount > biggest.amount) {
            biggest = { description: t.description || category, amount }
          }
        }
        if (inLastMonth) lastMonthExpenses += amount
      }
    }

    const topCategories = Object.entries(monthCategories)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)

    const budgetStatus = budgets.map((b) => {
      const spent = monthCategories[b.category] || 0
      const percent = b.amount > 0 ? (spent / b.amount) * 100 : 0
      return {
        category: b.category,
        limit: b.amount,
        spent,
        percent,
        remaining: Math.max(b.amount - spent, 0),
      }
    })

    const goalStatus = goals.map((g) => {
      const target = g.targetAmount
      const percent = target > 0 ? (g.currentAmount / target) * 100 : 0
      const due = new Date(g.targetDate).getTime()
      const daysLeft = isNaN(due) ? null : Math.ceil((due - now.getTime()) / 86400000)
      return {
        name: g.name,
        target,
        saved: g.currentAmount,
        percent,
        daysLeft,
        remaining: Math.max(target - g.currentAmount, 0),
      }
    })

    return {
      count: transactions.length,
      totalIncome,
      totalExpenses,
      net: totalIncome - totalExpenses,
      monthIncome,
      monthExpenses,
      lastMonthExpenses,
      savingsRate: totalIncome > 0 ? (totalIncome - totalExpenses) / totalIncome : null,
      monthSavingsRate: monthIncome > 0 ? (monthIncome - monthExpenses) / monthIncome : null,
      monthCategories,
      categories: allCategories,
      topCategories,
      biggest,
      budgetStatus,
      goalStatus,
    }
  }, [transactions, budgets, goals])

  // Insights are rebuilt from the summary, so they update the moment your data changes
  const insights = useMemo<Insight[]>(() => {
    const list: Insight[] = []
    const money = (n: number) => formatCurrency(n)

    if (summary.count === 0) {
      list.push({
        id: "get-started",
        title: "Get started",
        description: "Add income and expense transactions, and your insights will appear here and update as you go.",
        tone: "info",
      })
      return list
    }

    const top = summary.topCategories[0]
    if (top) {
      list.push({
        id: "top-category",
        title: "Biggest spending category",
        description: `${top[0]} is your largest expense this month at ${money(top[1])}, about ${((top[1] / summary.monthExpenses) * 100).toFixed(0)}% of this month's spending.`,
        action: "Give this category a monthly budget so you can watch it.",
        href: "/dashboard/transactions",
        tone: "info",
      })
    }

    const over = summary.budgetStatus.filter((b) => b.percent >= 100)
    const near = summary.budgetStatus.filter((b) => b.percent >= 80 && b.percent < 100)
    if (over.length > 0) {
      list.push({
        id: "over-budget",
        title: "Over budget",
        description: `You've passed your limit in ${over.map((b) => b.category).join(", ")}.`,
        action: "Pause non-essential spending in these categories for the rest of the month.",
        tone: "warning",
      })
    } else if (near.length > 0) {
      list.push({
        id: "near-budget",
        title: "Close to a budget limit",
        description: `${near.map((b) => `${b.category} (${b.percent.toFixed(0)}%)`).join(", ")} is almost used up.`,
        action: "Slow down on these categories before the month ends.",
        tone: "warning",
      })
    } else if (summary.budgetStatus.length > 0) {
      list.push({
        id: "budget-ok",
        title: "On track with budgets",
        description: "You're within every budget you've set this month.",
        tone: "good",
      })
    }

    if (summary.savingsRate !== null) {
      const rate = summary.savingsRate * 100
      if (rate < 20) {
        list.push({
          id: "savings-low",
          title: "Savings below 20%",
          description: `Your overall savings rate is ${rate.toFixed(1)}%. Many experts suggest saving at least 20% of income.`,
          action: "Look at your largest categories and find one or two cuts.",
          href: "/dashboard/transactions",
          tone: "warning",
        })
      } else {
        list.push({
          id: "savings-good",
          title: "Strong savings rate",
          description: `You're saving ${rate.toFixed(1)}% of your income, above the 20% benchmark.`,
          tone: "good",
        })
      }
    }

    if (summary.lastMonthExpenses > 0 && summary.monthExpenses > 0) {
      const change = ((summary.monthExpenses - summary.lastMonthExpenses) / summary.lastMonthExpenses) * 100
      if (change >= 20) {
        list.push({
          id: "spend-up",
          title: "Spending is rising",
          description: `This month's spending is ${change.toFixed(0)}% higher than last month so far.`,
          action: "Check which categories grew the most.",
          tone: "warning",
        })
      } else if (change <= -10) {
        list.push({
          id: "spend-down",
          title: "Spending is falling",
          description: `This month's spending is ${Math.abs(change).toFixed(0)}% lower than last month so far. Nice work.`,
          tone: "good",
        })
      }
    }

    summary.goalStatus.forEach((g) => {
      if (g.percent >= 100) return
      if (g.daysLeft !== null && g.daysLeft < 0) {
        list.push({
          id: `goal-overdue-${g.name}`,
          title: `Goal overdue: ${g.name}`,
          description: `${money(g.remaining)} is still needed, and the target date has passed.`,
          action: "Extend the target date or add a contribution to get back on track.",
          tone: "warning",
        })
      } else if (g.daysLeft !== null && g.daysLeft <= 30 && g.percent < 50) {
        list.push({
          id: `goal-due-${g.name}`,
          title: `Goal due soon: ${g.name}`,
          description: `Only ${g.percent.toFixed(0)}% saved with ${g.daysLeft} days left. ${money(g.remaining)} to go.`,
          action: "Set aside a fixed amount each week to close the gap.",
          tone: "warning",
        })
      }
    })

    if (summary.savingsRate !== null && summary.savingsRate >= 0.2 && summary.net > 0) {
      list.push({
        id: "invest-ready",
        title: "Ready to invest the surplus?",
        description: `Your records show about ${money(summary.net)} more income than expenses.`,
        action: "Keep an emergency fund first, then invest regularly. Compare options with the SIP calculator.",
        tone: "info",
      })
    }

    list.push({
      id: "market",
      title: "Check the market before investing",
      description: "Today's headlines can help you understand what's moving prices.",
      href: "/dashboard/market-news",
      tone: "info",
    })

    return list
  }, [summary, formatCurrency])

  const visibleInsights = insights.filter((i) => !dismissed.includes(i.id))
  const savingsPercent =
    summary.monthSavingsRate === null ? null : Math.max(0, Math.min(100, summary.monthSavingsRate * 100))

  const greeting: Message = {
    id: "welcome",
    role: "assistant",
    content: `Hi ${firstName}! I'm your AI financial assistant. Ask me about your spending, budgets, savings, income, or goals, or tap a quick question below. The insights on the right update as your data changes.`,
    timestamp: mountedAt,
  }
  const allMessages = [greeting, ...messages]

  const setSpeak = (on: boolean) => {
    speakRef.current = on
    setSpeakReplies(on)
  }

  const speakText = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.95
    utterance.volume = 0.9
    window.speechSynthesis.speak(utterance)
  }

  // Finishes a reply that is still typing out, so a new message never leaves it half written
  const finishStream = () => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current)
    streamTimerRef.current = null
    const pending = streamRef.current
    streamRef.current = null
    if (pending) {
      setMessages((prev) => prev.map((m) => (m.id === pending.id ? { ...m, content: pending.text } : m)))
    }
    setStreamingId(null)
  }

  // Types the reply out a couple of words at a time
  const streamReply = (fullText: string) => {
    const id = `a_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    const words = fullText.split(" ")
    let shown = 0

    setMessages((prev) => [...prev, { id, role: "assistant", content: "", timestamp: new Date() }])
    setStreamingId(id)
    streamRef.current = { id, text: fullText }

    streamTimerRef.current = setInterval(() => {
      shown = Math.min(shown + 2, words.length)
      const partial = words.slice(0, shown).join(" ")
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content: partial } : m)))

      if (shown >= words.length) {
        if (streamTimerRef.current) clearInterval(streamTimerRef.current)
        streamTimerRef.current = null
        streamRef.current = null
        setStreamingId(null)
        if (speakRef.current) speakText(fullText)
      }
    }, 40)
  }

  const answerFor = (raw: string): string => {
    const q = raw.toLowerCase()
    const s = summary
    const money = (n: number) => formatCurrency(n)

    if (/^(hi|hello|hey|yo)\b|good (morning|afternoon|evening)/.test(q)) {
      return `Hi ${firstName}! Ask me about your spending, budgets, savings, income, or goals. I answer from your own records, so the more you add, the sharper my answers get.`
    }

    if (/\b(enable|turn on|start)\b.*\bvoice\b/.test(q)) {
      setSpeak(true)
      return "Voice replies are on. I'll read my answers out loud from now on."
    }

    if (/\b(disable|turn off|stop)\b.*\bvoice\b/.test(q)) {
      setSpeak(false)
      return "Voice replies are off. You can still ask questions with the microphone."
    }

    if (q.includes("help") || q.includes("what can you do")) {
      return 'I answer from your own records. I can help with:\n• Spending: where your money goes and your top categories\n• Budgets: which limits you are close to or over\n• Savings: your savings rate and what to change\n• Income and balance: what is coming in and what is left\n• Goals: progress and deadlines\n• Investing and debt: general guidance\n\nTry: "How much did I spend on food?"'
    }

    if (s.count === 0 && !/invest|debt|loan|emi/.test(q)) {
      return "You haven't added any transactions yet, so I have nothing to analyze. Use ADD TRANSACTION on the dashboard, and I'll start answering from your numbers right away."
    }

    // Category questions, such as "How much did I spend on food?"
    const category = s.categories.find((c) => c !== "Uncategorized" && q.includes(c.toLowerCase()))
    if (category) {
      const spentThisMonth = s.monthCategories[category] || 0
      const share = s.monthExpenses > 0 ? (spentThisMonth / s.monthExpenses) * 100 : 0
      const budget = s.budgetStatus.find((b) => b.category === category)
      const budgetLine = budget
        ? ` Your budget for it is ${money(budget.limit)}, with ${money(budget.remaining)} left.`
        : ""
      return `On ${category}, you've spent ${money(spentThisMonth)} this month, which is ${share.toFixed(0)}% of your spending.${budgetLine}`
    }

    if (q.includes("budget")) {
      if (s.budgetStatus.length === 0) {
        return "You haven't set any budgets yet. Use ADD BUDGET on the dashboard to set a monthly limit for a category, and I'll track it for you."
      }
      const lines = s.budgetStatus.map(
        (b) => `• ${b.category}: ${money(b.spent)} of ${money(b.limit)} (${b.percent.toFixed(0)}%)`,
      )
      const over = s.budgetStatus.filter((b) => b.percent >= 100)
      const verdict =
        over.length > 0
          ? `You're over budget in ${over.length} ${over.length === 1 ? "category" : "categories"}.`
          : "You're within all your budgets this month."
      return `Here's where your budgets stand this month:\n${lines.join("\n")}\n\n${verdict}`
    }

    if (q.includes("sav")) {
      if (s.savingsRate === null) {
        return "I need some income transactions before I can work out your savings rate. Add your income and I'll calculate it."
      }
      const rate = s.savingsRate * 100
      const advice =
        rate >= 20
          ? "That's above the 20% many experts suggest, so you're in a good position."
          : "That's below the 20% many experts suggest. Start with your largest category and set a budget for it."
      return `Your overall savings rate is ${rate.toFixed(1)}%. You have ${money(s.net)} left after ${money(s.totalExpenses)} of expenses, from ${money(s.totalIncome)} of income. ${advice}`
    }

    if (q.includes("invest")) {
      const base =
        "Good investing starts with a clear goal and timeline. Build an emergency fund of 3 to 6 months of expenses first, then invest regularly, usually spread across a diversified mix such as index funds. The SIP calculator can show how regular investing could grow."
      const ready = s.savingsRate !== null && s.savingsRate >= 0.2 && s.net > 0
      return ready
        ? `${base} Your records show ${money(s.net)} more coming in than going out, so you may have room to invest. This is general education, not personalized advice, so check the market news and consider a qualified adviser before deciding.`
        : `${base} Your records show little surplus right now, so building savings first is a sensible start. This is general education, not personalized advice.`
    }

    if (/\b(debt|loan|emi|credit card)\b/.test(q)) {
      const debtPayments = transactions
        .filter((t) => isExpense(t) && /loan|emi|debt|credit|card/i.test(`${t.category} ${t.description ?? ""}`))
        .reduce((sum, t) => sum + Math.abs(t.amount), 0)
      const found = debtPayments > 0 ? `I can see about ${money(debtPayments)} in loan or card payments in your records. ` : ""
      return `${found}A common approach: pay at least the minimum on every debt, then put any extra money toward the highest-interest debt first. The EMI calculator can show how much interest a loan costs over its full term.`
    }

    if (/\b(income|earn|earning|salary|received|made)\b/.test(q)) {
      return s.monthIncome === 0
        ? `No income is recorded for this month yet. Across all your records, total income is ${money(s.totalIncome)}.`
        : `This month you've received ${money(s.monthIncome)}. Across all your records, total income is ${money(s.totalIncome)}.`
    }

    if (q.includes("goal")) {
      if (s.goalStatus.length === 0) {
        return "You don't have any goals yet. Use ADD GOAL on the dashboard to set a savings target with a date, and I'll track your progress."
      }
      const lines = s.goalStatus.map((g) => {
        const timing = g.daysLeft === null ? "" : g.daysLeft < 0 ? ", overdue" : `, ${g.daysLeft} days left`
        return `• ${g.name}: ${money(g.saved)} of ${money(g.target)} (${g.percent.toFixed(0)}%)${timing}`
      })
      return `Here's how your goals are doing:\n${lines.join("\n")}`
    }

    if (/\b(last month|compare|comparison|previous|vs)\b/.test(q)) {
      if (s.monthExpenses === 0 && s.lastMonthExpenses === 0) {
        return "I don't have spending from this month or last month yet, so there's nothing to compare."
      }
      const diff = s.monthExpenses - s.lastMonthExpenses
      if (diff === 0) return `You've spent ${money(s.monthExpenses)} this month, the same as last month.`
      const direction = diff > 0 ? "more" : "less"
      return `You've spent ${money(s.monthExpenses)} this month, compared with ${money(s.lastMonthExpenses)} last month. That's ${money(Math.abs(diff))} ${direction}.`
    }

    if (/\b(spend|spent|spending|expenses?|where|biggest|largest|top|cut|reduce|costs?)\b/.test(q)) {
      if (s.monthExpenses === 0) {
        return "I don't see any spending recorded this month yet. Once you add expenses, I'll show where your money goes."
      }
      const top = s.topCategories
        .map(([cat, amt]) => `• ${cat}: ${money(amt)} (${((amt / s.monthExpenses) * 100).toFixed(0)}%)`)
        .join("\n")
      const biggestLine = s.biggest
        ? `\n\nYour largest single expense was ${money(s.biggest.amount)} for "${s.biggest.description}".`
        : ""
      return `You've spent ${money(s.monthExpenses)} this month. Top categories:\n${top}${biggestLine}\n\nTo cut costs, start with the top category and set a monthly budget for it.`
    }

    if (/\b(balance|net|left|remaining)\b/.test(q)) {
      return `Your net position across all records is ${money(s.net)} (income ${money(s.totalIncome)} minus expenses ${money(s.totalExpenses)}).`
    }

    return `I'm not sure about that yet. I can help with spending, budgets, savings rate, income, goals, and investing. Try a quick question below, or ask something like "How much did I spend on food?"`
  }

  const handleSend = (text?: string) => {
    const question = (text ?? input).trim()
    if (!question) return

    finishStream()
    const reply = answerFor(question)
    setMessages((prev) => [
      ...prev,
      {
        id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        role: "user",
        content: question,
        timestamp: new Date(),
      },
    ])
    setInput("")
    streamReply(reply)
  }

  const clearChat = () => {
    finishStream()
    setMessages([])
  }

  const dismissInsight = (id: string) => setDismissed((prev) => [...prev, id])

  const toggleListening = () => {
    const recognition = recognitionRef.current
    if (!recognition) return

    if (isListening) {
      recognition.stop()
      setIsListening(false)
      return
    }

    try {
      recognition.start()
      setIsListening(true)
    } catch (error) {
      console.error("Voice input failed to start:", error)
      toast({
        title: "Microphone unavailable",
        description: "Allow microphone access in your browser, then try again.",
        variant: "destructive",
      })
    }
  }

  // Set up voice input once
  useEffect(() => {
    const w = window as any
    const SpeechRecognitionAPI = w.SpeechRecognition || w.webkitSpeechRecognition
    if (!SpeechRecognitionAPI) return

    const recognition = new SpeechRecognitionAPI()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-IN"

    recognition.onresult = (event: any) => {
      const transcript: string = event.results[0][0].transcript
      sendRef.current(transcript)
    }
    recognition.onend = () => setIsListening(false)
    recognition.onerror = () => {
      setIsListening(false)
      toast({
        title: "Voice input stopped",
        description: "Check that microphone access is allowed in your browser, then try again.",
        variant: "destructive",
      })
    }

    recognitionRef.current = recognition
    setSpeechSupported(true)

    return () => {
      recognition.abort()
    }
  }, [])

  // Keeps voice input pointing at the latest data, so spoken questions use current numbers
  useEffect(() => {
    sendRef.current = (text: string) => handleSend(text)
  })

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current)
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }, [messages])

  return (
    <Card className={`flex h-[640px] flex-col overflow-hidden ${glassCard}`}>
      <CardHeader className="border-b border-border/60 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="flex items-center gap-2 text-xl font-black">
                AI{" "}
                <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  Financial Assistant
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-600 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Live
                </span>
              </CardTitle>
              <CardDescription>Answers and insights update as your transactions, budgets, and goals change</CardDescription>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              {speakReplies ? (
                <Volume2 className="h-4 w-4 text-violet-500" />
              ) : (
                <VolumeX className="h-4 w-4 text-muted-foreground" />
              )}
              <Switch id="speak-replies" checked={speakReplies} onCheckedChange={setSpeak} />
              <Label htmlFor="speak-replies" className="text-xs">
                Speak replies
              </Label>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={clearChat}
              className="rounded-full bg-background/70"
              title="Clear chat"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowInsights(!showInsights)}
              className="rounded-full bg-background/70"
            >
              <Sparkles className="mr-2 h-4 w-4 text-amber-500" />
              Insights
              {showInsights ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex min-h-0 flex-1 p-0">
        {/* Chat */}
        <div className={`flex min-h-0 flex-col ${showInsights ? "w-3/5" : "w-full"}`}>
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {allMessages.map((m) => {
              const isUser = m.role === "user"
              const isLive = m.id === streamingId
              return (
                <div key={m.id} className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                      isUser
                        ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                        : "border border-border/60 bg-background/60"
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {m.content}
                      {isLive && <span className="ml-0.5 animate-pulse text-violet-500">▍</span>}
                    </p>
                    <p className={`mt-1 text-[10px] ${isUser ? "text-white/70" : "text-muted-foreground"}`}>
                      {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-muted">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              )
            })}
            <div ref={endRef} />
          </div>

          {/* Quick questions */}
          <div className="flex flex-wrap gap-2 border-t border-border/60 px-4 pt-3">
            {QUICK_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => handleSend(question)}
                className="rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium transition-all hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/10"
              >
                {question}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4">
            <div className="flex items-center gap-2">
              <Input
                placeholder="Ask about your finances..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                className="flex-1 rounded-full bg-background/70"
              />
              {speechSupported && (
                <Button
                  type="button"
                  variant={isListening ? "destructive" : "outline"}
                  size="icon"
                  onClick={toggleListening}
                  className="relative rounded-full"
                  title={isListening ? "Stop listening" : "Speak your question"}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  {isListening && <span className="absolute inset-0 animate-ping rounded-full bg-rose-500/30" />}
                </Button>
              )}
              <Button
                type="button"
                size="icon"
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90"
                title="Send"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {isListening
                ? "Listening... speak your question"
                : speechSupported
                  ? "Press Enter to send, or tap the mic to speak."
                  : "Press Enter to send. Voice input works in Chrome, Edge, and Safari."}
            </p>
          </div>
        </div>

        {/* Insights panel */}
        {showInsights && (
          <div className="flex min-h-0 w-2/5 min-w-[260px] flex-col border-l border-border/60">
            <div className="space-y-3 border-b border-border/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-bold">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  Live insights
                </h3>
                {dismissed.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setDismissed([])}
                    className="text-xs font-semibold text-violet-600 hover:underline dark:text-violet-300"
                  >
                    Restore {dismissed.length}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-2xl border border-border/60 bg-background/60 p-3">
                  <p className="text-[11px] text-muted-foreground">Income this month</p>
                  <p className="text-sm font-black text-emerald-600 dark:text-emerald-300">
                    {formatCurrency(summary.monthIncome)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-background/60 p-3">
                  <p className="text-[11px] text-muted-foreground">Spent this month</p>
                  <p className="text-sm font-black text-rose-600 dark:text-rose-300">
                    {formatCurrency(summary.monthExpenses)}
                  </p>
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-muted-foreground">Savings this month</span>
                  <span className="font-bold">
                    {savingsPercent === null ? "No income yet" : `${savingsPercent.toFixed(0)}%`}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
                    style={{ width: `${savingsPercent ?? 0}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {visibleInsights.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-center text-sm text-muted-foreground">
                  <Sparkles className="mb-2 h-8 w-8 opacity-60" />
                  {summary.count === 0
                    ? "Add a transaction to start receiving insights."
                    : "No new insights right now. They update as your data changes."}
                </div>
              ) : (
                <div className="space-y-3">
                  {visibleInsights.map((insight) => (
                    <div
                      key={insight.id}
                      className={`relative rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${toneStyles[insight.tone].className}`}
                    >
                      <button
                        type="button"
                        onClick={() => dismissInsight(insight.id)}
                        aria-label="Dismiss insight"
                        className="absolute right-2 top-2 rounded-full p-1 opacity-60 hover:opacity-100"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {toneStyles[insight.tone].label}
                      </span>
                      <p className="mt-1 pr-6 text-sm font-bold">{insight.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{insight.description}</p>
                      {insight.action && (
                        <p className="mt-2 text-xs">
                          <span className="font-semibold">Next step:</span> {insight.action}
                        </p>
                      )}
                      {insight.href && (
                        <Link
                          href={insight.href}
                          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:underline dark:text-violet-300"
                        >
                          Open
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}