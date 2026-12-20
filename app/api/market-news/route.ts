import { NextResponse } from "next/server"

type Sentiment = "positive" | "negative" | "neutral"

interface NewsItem {
  id: string
  title: string
  summary: string
  source: string
  publishedAt: string
  category: string
  sentiment: Sentiment
  url: string
}

// Google News search for each category. No API key is needed.
const CATEGORY_QUERIES: Record<string, string> = {
  all: '(Sensex OR Nifty OR RBI OR rupee OR gold OR "mutual funds") India',
  stocks: '(Sensex OR Nifty OR "stock market") India',
  policy: '(RBI OR "repo rate" OR "monetary policy") India',
  currency: '(rupee OR "exchange rate") dollar India',
  commodities: "(gold OR silver OR crude) price India",
  "mutual-funds": '("mutual fund" OR SIP OR AMC) India',
}

const POSITIVE_WORDS = [
  "rise", "rises", "rally", "rallies", "gain", "gains", "surge", "surges",
  "jump", "jumps", "record high", "boost", "growth",
]
const NEGATIVE_WORDS = [
  "fall", "falls", "drop", "drops", "decline", "declines", "slump", "slide",
  "weaken", "weakens", "crash", "plunge", "plunges", "tumble", "loss", "losses", "fear", "fears",
]

// Rough keyword-based sentiment, shown as a label only
const countMatches = (text: string, words: string[]) =>
  words.filter((word) => new RegExp(`\\b${word}\\b`, "i").test(text)).length

const getSentiment = (text: string): Sentiment => {
  const positive = countMatches(text, POSITIVE_WORDS)
  const negative = countMatches(text, NEGATIVE_WORDS)
  if (positive > negative) return "positive"
  if (negative > positive) return "negative"
  return "neutral"
}

const decodeEntities = (text: string) =>
  text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&amp;/g, "&")

const cleanText = (raw: string) =>
  decodeEntities(decodeEntities(raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")).replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim()

const getTag = (xml: string, tag: string) => {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`))
  return match ? cleanText(match[1]) : ""
}

const parseItems = (xml: string, category: string): NewsItem[] => {
  const blocks = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []
  const seen = new Set<string>()
  const items: NewsItem[] = []

  blocks.forEach((block, index) => {
    const source = getTag(block, "source") || "Google News"
    const rawTitle = getTag(block, "title")

    // Google adds " - Source" to the end of titles, so remove it
    const suffix = ` - ${source}`
    const title = rawTitle.endsWith(suffix) ? rawTitle.slice(0, -suffix.length) : rawTitle
    if (!title || seen.has(title)) return
    seen.add(title)

    // The description usually repeats the headline and source, so remove those parts
    let summary = getTag(block, "description")
    if (summary.startsWith(title)) summary = summary.slice(title.length)
    if (summary.endsWith(source)) summary = summary.slice(0, -source.length)
    summary = summary.trim()

    const pubDate = new Date(getTag(block, "pubDate"))
    const publishedAt = isNaN(pubDate.getTime()) ? new Date().toISOString() : pubDate.toISOString()

    items.push({
      id: `${index}-${title.slice(0, 30)}`,
      title,
      summary,
      source,
      publishedAt,
      category,
      sentiment: getSentiment(`${title} ${summary}`),
      url: getTag(block, "link"),
    })
  })

  return items
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const requested = searchParams.get("category") ?? "all"
  const category = Object.keys(CATEGORY_QUERIES).includes(requested) ? requested : "all"

  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(
    CATEGORY_QUERIES[category],
  )}&hl=en-IN&gl=IN&ceid=IN:en`

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (FinTrack market news)" },
      // Cache each category for 5 minutes on the server
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(10000),
    })

    if (!res.ok) {
      throw new Error(`News source responded with status ${res.status}`)
    }

    const xml = await res.text()
    const items = parseItems(xml, category).slice(0, 30)

    return NextResponse.json({ items, updatedAt: new Date().toISOString() })
  } catch (error) {
    console.error("Market news error:", error)
    return NextResponse.json(
      { error: "Could not load market news right now. Please try again." },
      { status: 502 },
    )
  }
}