"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, BookOpen, Clock, Download, ExternalLink, LineChart, RefreshCw, Search } from "lucide-react"

// Sample symbols
const SYMBOLS = [
  { value: "AAPL", label: "Apple Inc. (AAPL)" },
  { value: "MSFT", label: "Microsoft Corp. (MSFT)" },
  { value: "AMZN", label: "Amazon.com Inc. (AMZN)" },
  { value: "GOOGL", label: "Alphabet Inc. (GOOGL)" },
  { value: "META", label: "Meta Platforms Inc. (META)" },
]

// Sample order book data
const ORDER_BOOK_DATA = {
  bids: [
    { price: 175.25, size: 500, count: 5, venue: "NYSE" },
    { price: 175.24, size: 750, count: 8, venue: "NASDAQ" },
    { price: 175.23, size: 1200, count: 12, venue: "ARCA" },
    { price: 175.22, size: 1500, count: 15, venue: "BATS" },
    { price: 175.21, size: 2000, count: 20, venue: "IEX" },
    { price: 175.2, size: 2500, count: 25, venue: "DARK" },
    { price: 175.19, size: 3000, count: 30, venue: "NYSE" },
    { price: 175.18, size: 3500, count: 35, venue: "NASDAQ" },
    { price: 175.17, size: 4000, count: 40, venue: "ARCA" },
    { price: 175.16, size: 4500, count: 45, venue: "BATS" },
  ],
  asks: [
    { price: 175.26, size: 450, count: 4, venue: "NYSE" },
    { price: 175.27, size: 700, count: 7, venue: "NASDAQ" },
    { price: 175.28, size: 1100, count: 11, venue: "ARCA" },
    { price: 175.29, size: 1400, count: 14, venue: "BATS" },
    { price: 175.3, size: 1900, count: 19, venue: "IEX" },
    { price: 175.31, size: 2400, count: 24, venue: "DARK" },
    { price: 175.32, size: 2900, count: 29, venue: "NYSE" },
    { price: 175.33, size: 3400, count: 34, venue: "NASDAQ" },
    { price: 175.34, size: 3900, count: 39, venue: "ARCA" },
    { price: 175.35, size: 4400, count: 44, venue: "BATS" },
  ],
  spread: 0.01,
  depth: 50000,
  lastUpdate: new Date().toISOString(),
}

// Sample time and sales data
const TIME_AND_SALES_DATA = [
  {
    time: "10:30:45.123",
    price: 175.25,
    size: 100,
    side: "buy",
    venue: "NYSE",
    condition: "regular",
  },
  {
    time: "10:30:44.987",
    price: 175.24,
    size: 50,
    side: "sell",
    venue: "NASDAQ",
    condition: "regular",
  },
  {
    time: "10:30:43.456",
    price: 175.25,
    size: 200,
    side: "buy",
    venue: "ARCA",
    condition: "regular",
  },
  {
    time: "10:30:42.123",
    price: 175.23,
    size: 150,
    side: "sell",
    venue: "BATS",
    condition: "regular",
  },
  {
    time: "10:30:41.789",
    price: 175.25,
    size: 300,
    side: "buy",
    venue: "IEX",
    condition: "regular",
  },
  {
    time: "10:30:40.456",
    price: 175.26,
    size: 75,
    side: "sell",
    venue: "DARK",
    condition: "regular",
  },
  {
    time: "10:30:39.123",
    price: 175.25,
    size: 125,
    side: "buy",
    venue: "NYSE",
    condition: "regular",
  },
  {
    time: "10:30:38.789",
    price: 175.24,
    size: 80,
    side: "sell",
    venue: "NASDAQ",
    condition: "regular",
  },
  {
    time: "10:30:37.456",
    price: 175.25,
    size: 220,
    side: "buy",
    venue: "ARCA",
    condition: "regular",
  },
  {
    time: "10:30:36.123",
    price: 175.26,
    size: 90,
    side: "sell",
    venue: "BATS",
    condition: "regular",
  },
]

// Sample market depth data
const MARKET_DEPTH_DATA = {
  venues: [
    { name: "NYSE", bidVolume: 12500, askVolume: 11000 },
    { name: "NASDAQ", bidVolume: 15000, askVolume: 14000 },
    { name: "ARCA", bidVolume: 8500, askVolume: 9000 },
    { name: "BATS", bidVolume: 7000, askVolume: 6500 },
    { name: "IEX", bidVolume: 3500, askVolume: 4000 },
    { name: "DARK", bidVolume: 5000, askVolume: 4500 },
  ],
  totalBidVolume: 51500,
  totalAskVolume: 49000,
}

// Sample liquidity metrics
const LIQUIDITY_METRICS = {
  bidAskSpread: 0.01,
  effectiveSpread: 0.015,
  marketDepth: 50000,
  orderBookImbalance: 0.05,
  timeWeightedSpread: 0.012,
  volumeWeightedSpread: 0.014,
  priceImpact: {
    "10k": 0.02,
    "50k": 0.05,
    "100k": 0.08,
    "500k": 0.15,
    "1m": 0.25,
  },
}

export function MarketMicrostructure() {
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL")
  const [orderBookDepth, setOrderBookDepth] = useState(10)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1000)
  }

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString()
  }

  // Format price
  const formatPrice = (price: number) => {
    return price.toFixed(2)
  }

  // Get color based on side
  const getSideColor = (side: string) => {
    return side === "buy" ? "text-green-500" : "text-red-500"
  }

  // Calculate max size for visual scaling
  const maxBidSize = Math.max(...ORDER_BOOK_DATA.bids.map((bid) => bid.size))
  const maxAskSize = Math.max(...ORDER_BOOK_DATA.asks.map((ask) => ask.size))

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Market Microstructure Analysis</CardTitle>
          <CardDescription>Detailed order book analysis, market depth, and liquidity metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="order-book" className="space-y-4" storageKey="microstructure-tabs">
            <div className="flex items-center justify-between mb-4">
              <TabsList>
                <TabsTrigger value="order-book">Order Book</TabsTrigger>
                <TabsTrigger value="time-sales">Time & Sales</TabsTrigger>
                <TabsTrigger value="market-depth">Market Depth</TabsTrigger>
                <TabsTrigger value="liquidity">Liquidity Metrics</TabsTrigger>
              </TabsList>

              <div className="flex items-center space-x-2">
                <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select symbol" />
                  </SelectTrigger>
                  <SelectContent>
                    {SYMBOLS.map((symbol) => (
                      <SelectItem key={symbol.value} value={symbol.value}>
                        {symbol.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button variant="outline" size="icon" onClick={handleRefresh} disabled={isRefreshing}>
                  <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
                </Button>
              </div>
            </div>

            <TabsContent value="order-book" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Label>Depth</Label>
                  <Select
                    value={orderBookDepth.toString()}
                    onValueChange={(value) => setOrderBookDepth(Number.parseInt(value))}
                  >
                    <SelectTrigger className="w-[100px]">
                      <SelectValue placeholder="Depth" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 Levels</SelectItem>
                      <SelectItem value="10">10 Levels</SelectItem>
                      <SelectItem value="20">20 Levels</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="flex items-center">
                    <Clock className="mr-1 h-3 w-3" />
                    <span>Last Update: {new Date().toLocaleTimeString()}</span>
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium">Bids</h3>
                    <span className="text-xs text-muted-foreground">
                      Total: {formatNumber(ORDER_BOOK_DATA.depth / 2)}
                    </span>
                  </div>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Price</TableHead>
                          <TableHead className="text-right">Size</TableHead>
                          <TableHead className="text-right">Orders</TableHead>
                          <TableHead>Venue</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ORDER_BOOK_DATA.bids.slice(0, orderBookDepth).map((bid, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium text-green-500">{formatPrice(bid.price)}</TableCell>
                            <TableCell className="text-right">{formatNumber(bid.size)}</TableCell>
                            <TableCell className="text-right">{bid.count}</TableCell>
                            <TableCell>{bid.venue}</TableCell>
                            <TableCell className="text-right relative">
                              <div
                                className="absolute inset-y-0 left-0 bg-green-500/10"
                                style={{ width: `${(bid.size / maxBidSize) * 100}%` }}
                              ></div>
                              <span className="relative">{formatNumber(bid.size)}</span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium">Asks</h3>
                    <span className="text-xs text-muted-foreground">
                      Total: {formatNumber(ORDER_BOOK_DATA.depth / 2)}
                    </span>
                  </div>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Price</TableHead>
                          <TableHead className="text-right">Size</TableHead>
                          <TableHead className="text-right">Orders</TableHead>
                          <TableHead>Venue</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ORDER_BOOK_DATA.asks.slice(0, orderBookDepth).map((ask, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium text-red-500">{formatPrice(ask.price)}</TableCell>
                            <TableCell className="text-right">{formatNumber(ask.size)}</TableCell>
                            <TableCell className="text-right">{ask.count}</TableCell>
                            <TableCell>{ask.venue}</TableCell>
                            <TableCell className="text-right relative">
                              <div
                                className="absolute inset-y-0 left-0 bg-red-500/10"
                                style={{ width: `${(ask.size / maxAskSize) * 100}%` }}
                              ></div>
                              <span className="relative">{formatNumber(ask.size)}</span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-md">
                <div className="flex items-center space-x-8">
                  <div>
                    <span className="text-sm text-muted-foreground">Spread</span>
                    <div className="text-lg font-bold">${ORDER_BOOK_DATA.spread.toFixed(2)}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Depth</span>
                    <div className="text-lg font-bold">{formatNumber(ORDER_BOOK_DATA.depth)}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Imbalance</span>
                    <div className="text-lg font-bold">5.1%</div>
                  </div>
                </div>

                <Button variant="outline" size="sm">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Full Depth
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="time-sales" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Filter trades..." className="pl-8" />
                </div>

                <div className="flex items-center space-x-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Filter" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Trades</SelectItem>
                      <SelectItem value="buy">Buys Only</SelectItem>
                      <SelectItem value="sell">Sells Only</SelectItem>
                      <SelectItem value="large">Large Trades</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">Size</TableHead>
                      <TableHead>Side</TableHead>
                      <TableHead>Venue</TableHead>
                      <TableHead>Condition</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {TIME_AND_SALES_DATA.map((trade, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{trade.time}</TableCell>
                        <TableCell className={`text-right ${getSideColor(trade.side)}`}>
                          {formatPrice(trade.price)}
                        </TableCell>
                        <TableCell className="text-right">{trade.size}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              trade.side === "buy" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                            }
                          >
                            {trade.side.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>{trade.venue}</TableCell>
                        <TableCell>{trade.condition}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="flex justify-center">
                <Button variant="outline" size="sm">
                  Load More
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="market-depth" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Venue Distribution</CardTitle>
                    <CardDescription>Order book depth by trading venue</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {MARKET_DEPTH_DATA.venues.map((venue, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{venue.name}</span>
                            <span className="text-sm text-muted-foreground">
                              {formatNumber(venue.bidVolume + venue.askVolume)}
                            </span>
                          </div>
                          <div className="flex h-2 items-center">
                            <div
                              className="h-2 bg-green-500"
                              style={{
                                width: `${(venue.bidVolume / MARKET_DEPTH_DATA.totalBidVolume) * 50}%`,
                              }}
                            ></div>
                            <div
                              className="h-2 bg-red-500"
                              style={{
                                width: `${(venue.askVolume / MARKET_DEPTH_DATA.totalAskVolume) * 50}%`,
                              }}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Bid: {formatNumber(venue.bidVolume)}</span>
                            <span>Ask: {formatNumber(venue.askVolume)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Price Impact Analysis</CardTitle>
                    <CardDescription>Estimated market impact by order size</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(LIQUIDITY_METRICS.priceImpact).map(([size, impact], index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">${size}</span>
                            <span className="text-sm text-muted-foreground">{(impact * 100).toFixed(2)}%</span>
                          </div>
                          <Progress value={impact * 100 * 5} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Est. Price: ${(175.25 * (1 + impact)).toFixed(2)}</span>
                            <span>Slippage: ${(175.25 * impact).toFixed(2)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Market Depth Visualization</CardTitle>
                  <CardDescription>Cumulative order book depth</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full bg-muted/20 rounded-md flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <LineChart className="h-16 w-16 mx-auto mb-2 text-muted" />
                      <p>Market Depth Chart</p>
                      <p className="text-sm">(Chart component would render here)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="liquidity" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Bid-Ask Spread</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${LIQUIDITY_METRICS.bidAskSpread.toFixed(3)}</div>
                    <p className="text-sm text-muted-foreground">Current quoted spread</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Effective Spread</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${LIQUIDITY_METRICS.effectiveSpread.toFixed(3)}</div>
                    <p className="text-sm text-muted-foreground">Realized execution cost</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Order Book Imbalance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{(LIQUIDITY_METRICS.orderBookImbalance * 100).toFixed(1)}%</div>
                    <p className="text-sm text-muted-foreground">Bid vs ask volume ratio</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Liquidity Metrics Over Time</CardTitle>
                  <CardDescription>Historical liquidity analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full bg-muted/20 rounded-md flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <BarChart3 className="h-16 w-16 mx-auto mb-2 text-muted" />
                      <p>Liquidity Metrics Chart</p>
                      <p className="text-sm">(Chart component would render here)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Spread Analysis</CardTitle>
                    <CardDescription>Spread metrics comparison</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Quoted Spread</span>
                          <span className="text-sm">${LIQUIDITY_METRICS.bidAskSpread.toFixed(3)}</span>
                        </div>
                        <Progress value={LIQUIDITY_METRICS.bidAskSpread * 100} className="h-2" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Effective Spread</span>
                          <span className="text-sm">${LIQUIDITY_METRICS.effectiveSpread.toFixed(3)}</span>
                        </div>
                        <Progress value={LIQUIDITY_METRICS.effectiveSpread * 100} className="h-2" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Time-Weighted Spread</span>
                          <span className="text-sm">${LIQUIDITY_METRICS.timeWeightedSpread.toFixed(3)}</span>
                        </div>
                        <Progress value={LIQUIDITY_METRICS.timeWeightedSpread * 100} className="h-2" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Volume-Weighted Spread</span>
                          <span className="text-sm">${LIQUIDITY_METRICS.volumeWeightedSpread.toFixed(3)}</span>
                        </div>
                        <Progress value={LIQUIDITY_METRICS.volumeWeightedSpread * 100} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Liquidity Comparison</CardTitle>
                    <CardDescription>Relative to market average</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Spread Percentile</span>
                        <Badge>Top 25%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Depth Percentile</span>
                        <Badge>Top 10%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Resilience Percentile</span>
                        <Badge>Top 15%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Overall Liquidity Score</span>
                        <Badge variant="default">A+</Badge>
                      </div>

                      <div className="pt-2">
                        <Button variant="outline" size="sm" className="w-full">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Detailed Report
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
