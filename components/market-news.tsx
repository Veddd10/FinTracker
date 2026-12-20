"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { TrendingUp, TrendingDown, Clock, ExternalLink, RefreshCw, Globe, BarChart3 } from "lucide-react"

interface NewsItem {
  id: string
  title: string
  summary: string
  category: "market" | "stocks" | "economy" | "crypto" | "mutual-funds"
  sentiment: "positive" | "negative" | "neutral"
  timestamp: string
  source: string
  url: string
  impact: "high" | "medium" | "low"
}

interface MarketData {
  index: string
  value: number
  change: number
  changePercent: number
}

export function MarketNews() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [marketData, setMarketData] = useState<MarketData[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  // Mock data - In real implementation, this would come from APIs
  const mockNews: NewsItem[] = [
    {
      id: "1",
      title: "Nifty 50 Reaches New All-Time High Amid Strong FII Inflows",
      summary:
        "The benchmark Nifty 50 index touched a new record high of 22,500 points driven by strong foreign institutional investor inflows and positive corporate earnings.",
      category: "market",
      sentiment: "positive",
      timestamp: "2024-01-15T10:30:00Z",
      source: "Economic Times",
      url: "#",
      impact: "high",
    },
    {
      id: "2",
      title: "RBI Maintains Repo Rate at 6.5% in Latest Policy Review",
      summary:
        "The Reserve Bank of India kept the repo rate unchanged at 6.5% citing inflation concerns and global economic uncertainties.",
      category: "economy",
      sentiment: "neutral",
      timestamp: "2024-01-15T09:15:00Z",
      source: "Business Standard",
      url: "#",
      impact: "high",
    },
    {
      id: "3",
      title: "IT Stocks Rally on Strong Q3 Earnings Guidance",
      summary:
        "Major IT companies like TCS, Infosys, and Wipro surge after providing positive guidance for Q3 earnings amid improving demand.",
      category: "stocks",
      sentiment: "positive",
      timestamp: "2024-01-15T08:45:00Z",
      source: "Mint",
      url: "#",
      impact: "medium",
    },
    {
      id: "4",
      title: "Mutual Fund SIP Inflows Hit Record ₹17,000 Crore in December",
      summary:
        "Systematic Investment Plan contributions reached an all-time high, reflecting growing retail investor participation in equity markets.",
      category: "mutual-funds",
      sentiment: "positive",
      timestamp: "2024-01-15T07:30:00Z",
      source: "Moneycontrol",
      url: "#",
      impact: "medium",
    },
    {
      id: "5",
      title: "Bitcoin Crosses $45,000 Mark Amid ETF Approval Hopes",
      summary:
        "Cryptocurrency markets rally as investors anticipate potential approval of Bitcoin ETFs by major financial regulators.",
      category: "crypto",
      sentiment: "positive",
      timestamp: "2024-01-15T06:20:00Z",
      source: "CoinDesk",
      url: "#",
      impact: "low",
    },
  ]

  const mockMarketData: MarketData[] = [
    { index: "Nifty 50", value: 22487.5, change: 125.3, changePercent: 0.56 },
    { index: "Sensex", value: 74005.94, change: 398.27, changePercent: 0.54 },
    { index: "Bank Nifty", value: 48250.75, change: -89.45, changePercent: -0.18 },
    { index: "Nifty IT", value: 35420.8, change: 287.65, changePercent: 0.82 },
  ]

  useEffect(() => {
    setNews(mockNews)
    setMarketData(mockMarketData)
  }, [])

  const refreshNews = () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setNews([...mockNews])
      setLoading(false)
    }, 1000)
  }

  const filteredNews = selectedCategory === "all" ? news : news.filter((item) => item.category === selectedCategory)

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600"
      case "negative":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case "high":
        return <Badge variant="destructive">High Impact</Badge>
      case "medium":
        return <Badge variant="secondary">Medium Impact</Badge>
      default:
        return <Badge variant="outline">Low Impact</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Globe className="h-6 w-6" />
          <h1 className="text-3xl font-bold">Market News & Updates</h1>
        </div>
        <Button onClick={refreshNews} disabled={loading} variant="outline">
          <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Market Indices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Market Indices
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {marketData.map((data) => (
              <div key={data.index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm">{data.index}</h3>
                  {data.change >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                </div>
                <p className="text-lg font-bold">{data.value.toLocaleString("en-IN")}</p>
                <p className={`text-sm ${data.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {data.change >= 0 ? "+" : ""}
                  {data.change.toFixed(2)} ({data.changePercent >= 0 ? "+" : ""}
                  {data.changePercent.toFixed(2)}%)
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* News Section */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All News</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
          <TabsTrigger value="stocks">Stocks</TabsTrigger>
          <TabsTrigger value="economy">Economy</TabsTrigger>
          <TabsTrigger value="mutual-funds">Mutual Funds</TabsTrigger>
          <TabsTrigger value="crypto">Crypto</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Latest Financial News</CardTitle>
              <CardDescription>Stay updated with the latest market developments</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-4">
                  {filteredNews.map((item, index) => (
                    <div key={item.id}>
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className="capitalize">
                                {item.category.replace("-", " ")}
                              </Badge>
                              {getImpactBadge(item.impact)}
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Clock className="mr-1 h-3 w-3" />
                                {formatTime(item.timestamp)}
                              </div>
                            </div>
                            <h3 className={`font-semibold ${getSentimentColor(item.sentiment)}`}>{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.summary}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Source: {item.source}</span>
                              <Button variant="ghost" size="sm">
                                <ExternalLink className="mr-1 h-3 w-3" />
                                Read More
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                      {index < filteredNews.length - 1 && <Separator className="my-4" />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
