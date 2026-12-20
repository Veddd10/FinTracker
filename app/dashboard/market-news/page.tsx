"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Newspaper,
  ExternalLink,
  Search,
  Clock,
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  AlertTriangle,
} from "lucide-react"

interface NewsItem {
  id: string
  title: string
  summary: string
  source: string
  publishedAt: string
  category: string
  sentiment: "positive" | "negative" | "neutral"
  url: string
}

const CATEGORIES = [
  { value: "all", label: "All News" },
  { value: "stocks", label: "Stocks" },
  { value: "policy", label: "Policy" },
  { value: "currency", label: "Currency" },
  { value: "commodities", label: "Commodities" },
  { value: "mutual-funds", label: "Mutual Funds" },
]

const REFRESH_MS = 5 * 60 * 1000

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

const getSentimentStyle = (sentiment: NewsItem["sentiment"]) => {
  switch (sentiment) {
    case "positive":
      return {
        label: "Positive",
        icon: TrendingUp,
        className: "border-emerald-400/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
      }
    case "negative":
      return {
        label: "Negative",
        icon: TrendingDown,
        className: "border-rose-400/40 bg-rose-500/10 text-rose-600 dark:text-rose-300",
      }
    default:
      return {
        label: "Neutral",
        icon: Minus,
        className: "border-border/60 bg-background/60 text-muted-foreground",
      }
  }
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  })

export default function MarketNewsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [news, setNews] = useState<NewsItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [lastUpdated, setLastUpdated] = useState("")

  const loadNews = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/market-news?category=${selectedCategory}`, { cache: "no-store" })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Could not load news")
      }

      setNews(data.items)
      setLastUpdated(data.updatedAt)
      setError("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load news")
    } finally {
      setIsLoading(false)
    }
  }, [selectedCategory])

  // Load on open, when the category changes, and every 5 minutes after that
  useEffect(() => {
    loadNews()
    const timer = setInterval(loadNews, REFRESH_MS)
    return () => clearInterval(timer)
  }, [loadNews])

  const filteredNews = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return news

    return news.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.source.toLowerCase().includes(query),
    )
  }, [news, searchTerm])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
            <Newspaper className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight">
              Market{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">News</span>
            </h1>
            <p className="text-muted-foreground">Latest financial market news, refreshed every 5 minutes</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="hidden text-xs text-muted-foreground md:inline">Updated {formatDate(lastUpdated)}</span>
          )}
          <Button
            onClick={loadNews}
            disabled={isLoading}
            className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500" />
        <Input
          type="search"
          placeholder="Search news..."
          className="rounded-full bg-background/70 pl-10 backdrop-blur-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category.value
          return (
            <button
              key={category.value}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category.value)}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "border-transparent bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30"
                  : "border-border/60 bg-background/70 text-muted-foreground hover:bg-violet-500/10 hover:text-foreground"
              }`}
            >
              {category.label}
            </button>
          )
        })}
      </div>

      {/* News list */}
      {error ? (
        <Card className={glassCard}>
          <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-bold">Could not load news</h3>
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button
              onClick={loadNews}
              className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90"
            >
              Try again
            </Button>
          </CardContent>
        </Card>
      ) : isLoading && news.length === 0 ? (
        <Card className={glassCard}>
          <CardContent className="p-12 text-center text-muted-foreground">Loading the latest news...</CardContent>
        </Card>
      ) : filteredNews.length === 0 ? (
        <Card className={glassCard}>
          <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Newspaper className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-bold">No news found</h3>
            <p className="text-sm text-muted-foreground">
              {searchTerm ? `No news articles match "${searchTerm}"` : "No news articles available right now"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredNews.map((item) => {
            const style = getSentimentStyle(item.sentiment)
            const SentimentIcon = style.icon
            return (
              <Card
                key={item.id}
                className={`${glassCard} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                <CardContent className="space-y-3 p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium">
                      <Newspaper className="h-3 w-3 text-violet-500" />
                      {item.source}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.className}`}
                    >
                      <SentimentIcon className="h-3 w-3" />
                      {style.label}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug">{item.title}</h3>

                  {item.summary && (
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatDate(item.publishedAt)}
                    </span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-violet-600 transition-colors hover:bg-violet-500/10 dark:text-violet-300"
                    >
                      Read full article
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Disclaimer */}
      <Card className="rounded-3xl border-border/60 bg-background/50 backdrop-blur-md">
        <CardContent className="p-4">
          <p className="text-center text-xs text-muted-foreground">
            <strong>Disclaimer:</strong> News is pulled from Google News and is for informational purposes only. Please
            verify information from official sources before making any financial decisions.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}