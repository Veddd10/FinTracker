"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/components/ui/use-toast"
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Eye,
  Filter,
  LineChart,
  Network,
  Play,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sliders,
  StopCircle,
  Timer,
} from "lucide-react"

// Sample market data for visualization
const SAMPLE_MARKET_DATA = {
  timestamps: Array.from({ length: 100 }, (_, i) => new Date(Date.now() - (99 - i) * 1000).toISOString()),
  prices: Array.from({ length: 100 }, (_, i) => {
    const base = 100
    const trend = i / 10
    const noise = Math.random() * 2 - 1
    return base + trend + noise
  }),
  volumes: Array.from({ length: 100 }, () => Math.floor(Math.random() * 1000) + 100),
  orderBook: {
    bids: [
      { price: 99.95, size: 250 },
      { price: 99.9, size: 500 },
      { price: 99.85, size: 750 },
      { price: 99.8, size: 1000 },
      { price: 99.75, size: 1500 },
    ],
    asks: [
      { price: 100.05, size: 300 },
      { price: 100.1, size: 600 },
      { price: 100.15, size: 800 },
      { price: 100.2, size: 1200 },
      { price: 100.25, size: 1800 },
    ],
  },
}

// Sample HFT strategies
const SAMPLE_STRATEGIES = [
  {
    id: "strat_1",
    name: "Market Making",
    description: "Provides liquidity by placing limit orders on both sides of the order book",
    status: "inactive",
    parameters: {
      spreadPercentage: 0.05,
      orderSize: 100,
      maxExposure: 10000,
      refreshInterval: 500,
    },
    performance: {
      today: 1.2,
      week: 3.5,
      month: 8.2,
      sharpeRatio: 1.8,
    },
  },
  {
    id: "strat_2",
    name: "Statistical Arbitrage",
    description: "Exploits price differences between correlated instruments",
    status: "inactive",
    parameters: {
      correlationThreshold: 0.8,
      zScoreEntry: 2.0,
      zScoreExit: 0.5,
      maxPositions: 5,
    },
    performance: {
      today: 0.8,
      week: 2.1,
      month: 5.7,
      sharpeRatio: 1.5,
    },
  },
  {
    id: "strat_3",
    name: "Momentum Scalping",
    description: "Captures short-term price movements based on momentum indicators",
    status: "inactive",
    parameters: {
      lookbackPeriod: 20,
      momentumThreshold: 0.2,
      profitTarget: 0.1,
      stopLoss: 0.05,
    },
    performance: {
      today: -0.3,
      week: 1.8,
      month: 4.2,
      sharpeRatio: 1.2,
    },
  },
]

// Sample execution venues
const EXECUTION_VENUES = [
  { id: "venue_1", name: "Exchange A", latency: 2.5, fees: 0.001, rebates: 0.0008, status: "online" },
  { id: "venue_2", name: "Exchange B", latency: 1.8, fees: 0.0015, rebates: 0.0012, status: "online" },
  { id: "venue_3", name: "Dark Pool C", latency: 3.2, fees: 0.0008, rebates: 0.0, status: "online" },
  { id: "venue_4", name: "ECN D", latency: 1.2, fees: 0.002, rebates: 0.0018, status: "degraded" },
]

// Sample recent trades
const SAMPLE_TRADES = [
  {
    id: "trade_1",
    strategy: "Market Making",
    symbol: "AAPL",
    side: "BUY",
    quantity: 100,
    price: 175.25,
    venue: "Exchange A",
    timestamp: "2023-05-15T10:23:45.123Z",
    latency: 1.8,
  },
  {
    id: "trade_2",
    strategy: "Statistical Arbitrage",
    symbol: "MSFT/AAPL",
    side: "SELL",
    quantity: 50,
    price: 1.05,
    venue: "Exchange B",
    timestamp: "2023-05-15T10:23:44.987Z",
    latency: 2.1,
  },
  {
    id: "trade_3",
    strategy: "Momentum Scalping",
    symbol: "AMZN",
    side: "BUY",
    quantity: 25,
    price: 132.4,
    venue: "ECN D",
    timestamp: "2023-05-15T10:23:43.456Z",
    latency: 1.5,
  },
]

// Sample symbols
const SYMBOLS = [
  { value: "AAPL", label: "Apple Inc. (AAPL)" },
  { value: "MSFT", label: "Microsoft Corp. (MSFT)" },
  { value: "AMZN", label: "Amazon.com Inc. (AMZN)" },
  { value: "GOOGL", label: "Alphabet Inc. (GOOGL)" },
  { value: "META", label: "Meta Platforms Inc. (META)" },
  { value: "TSLA", label: "Tesla Inc. (TSLA)" },
  { value: "NVDA", label: "NVIDIA Corp. (NVDA)" },
  { value: "JPM", label: "JPMorgan Chase & Co. (JPM)" },
]

export function HFTDashboard() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("market-data")
  const [marketData, setMarketData] = useState(SAMPLE_MARKET_DATA)
  const [strategies, setStrategies] = useState(SAMPLE_STRATEGIES)
  const [executionVenues, setExecutionVenues] = useState(EXECUTION_VENUES)
  const [recentTrades, setRecentTrades] = useState(SAMPLE_TRADES)
  const [isSimulationRunning, setIsSimulationRunning] = useState(false)
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL")
  const [latencyMetrics, setLatencyMetrics] = useState({
    min: 1.2,
    avg: 2.5,
    max: 5.8,
    p99: 4.3,
  })
  const [systemLoad, setSystemLoad] = useState({
    cpu: 35,
    memory: 42,
    network: 28,
    disk: 15,
  })
  const [expandedStrategy, setExpandedStrategy] = useState<string | null>(null)
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false)
  const [orderBookDepth, setOrderBookDepth] = useState(5)

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // Simulate real-time market data updates
  useEffect(() => {
    if (!isSimulationRunning) return

    const interval = setInterval(() => {
      setMarketData((prev) => {
        // Update timestamps
        const newTimestamps = [...prev.timestamps.slice(1), new Date().toISOString()]

        // Update prices with some random walk
        const lastPrice = prev.prices[prev.prices.length - 1]
        const change = (Math.random() - 0.5) * 0.2
        const newPrice = Math.max(lastPrice + change, 90)
        const newPrices = [...prev.prices.slice(1), newPrice]

        // Update volumes
        const newVolume = Math.floor(Math.random() * 1000) + 100
        const newVolumes = [...prev.volumes.slice(1), newVolume]

        // Update order book
        const newOrderBook = {
          bids: prev.orderBook.bids.map((bid) => ({
            price: bid.price + (Math.random() - 0.5) * 0.02,
            size: bid.size + Math.floor((Math.random() - 0.5) * 100),
          })),
          asks: prev.orderBook.asks.map((ask) => ({
            price: ask.price + (Math.random() - 0.5) * 0.02,
            size: ask.size + Math.floor((Math.random() - 0.5) * 100),
          })),
        }

        return {
          timestamps: newTimestamps,
          prices: newPrices,
          volumes: newVolumes,
          orderBook: newOrderBook,
        }
      })

      // Occasionally add a new trade
      if (Math.random() > 0.7) {
        const strategyNames = strategies.map((s) => s.name)
        const randomStrategy = strategyNames[Math.floor(Math.random() * strategyNames.length)]
        const randomVenue = executionVenues[Math.floor(Math.random() * executionVenues.length)]
        const side = Math.random() > 0.5 ? "BUY" : "SELL"
        const price = marketData.prices[marketData.prices.length - 1]
        const quantity = Math.floor(Math.random() * 100) + 10
        const latency = randomVenue.latency + (Math.random() - 0.5) * 1

        const newTrade = {
          id: `trade_${Date.now()}`,
          strategy: randomStrategy,
          symbol: selectedSymbol,
          side,
          quantity,
          price,
          venue: randomVenue.name,
          timestamp: new Date().toISOString(),
          latency,
        }

        setRecentTrades((prev) => [newTrade, ...prev.slice(0, 9)])

        // Update latency metrics
        setLatencyMetrics((prev) => {
          const min = Math.min(prev.min, latency)
          const max = Math.max(prev.max, latency)
          const avg = (prev.avg * 10 + latency) / 11 // Simple moving average
          const p99 = prev.p99 * 0.95 + max * 0.05 // Rough approximation of p99

          return { min, avg, max, p99 }
        })
      }

      // Update system load
      setSystemLoad({
        cpu: Math.min(95, systemLoad.cpu + (Math.random() - 0.5) * 10),
        memory: Math.min(95, systemLoad.memory + (Math.random() - 0.5) * 5),
        network: Math.min(95, systemLoad.network + (Math.random() - 0.5) * 15),
        disk: Math.min(95, systemLoad.disk + (Math.random() - 0.5) * 3),
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isSimulationRunning, strategies, executionVenues, selectedSymbol, marketData.prices, systemLoad])

  // Toggle strategy status
  const toggleStrategy = useCallback(
    (strategyId: string) => {
      setStrategies((prevStrategies) =>
        prevStrategies.map((strategy) => {
          if (strategy.id === strategyId) {
            return {
              ...strategy,
              status: strategy.status === "active" ? "inactive" : "active",
            }
          }
          return strategy
        }),
      )

      // Show toast notification
      const strategy = strategies.find((s) => s.id === strategyId)
      if (strategy) {
        const newStatus = strategy.status === "active" ? "inactive" : "active"
        toast({
          title: `Strategy ${newStatus === "active" ? "Activated" : "Deactivated"}`,
          description: `${strategy.name} is now ${newStatus}`,
        })
      }
    },
    [strategies, toast],
  )

  // Start/stop simulation
  const toggleSimulation = useCallback(() => {
    setIsSimulationRunning((prev) => !prev)
    toast({
      title: isSimulationRunning ? "Simulation Stopped" : "Simulation Started",
      description: isSimulationRunning
        ? "Market data simulation has been stopped"
        : "Real-time market data simulation has started",
    })
  }, [isSimulationRunning, toast])

  // Toggle strategy expansion
  const toggleStrategyExpansion = useCallback((strategyId: string) => {
    setExpandedStrategy((prev) => (prev === strategyId ? null : strategyId))
  }, [])

  // Format currency
  const formatCurrency = useCallback((value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }, [])

  // Format percentage
  const formatPercentage = useCallback((value: number) => {
    return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`
  }, [])

  // Format time
  const formatTime = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      fractionalSecondDigits: 3,
    })
  }, [])

  // Memoized price chart data
  const priceChartData = useMemo(() => {
    return marketData.timestamps.map((timestamp, index) => ({
      timestamp,
      price: marketData.prices[index],
      volume: marketData.volumes[index],
    }))
  }, [marketData])

  // Memoized order book chart data
  const orderBookChartData = useMemo(() => {
    return [
      ...marketData.orderBook.bids.map((bid) => ({
        type: "bid",
        price: bid.price,
        size: bid.size,
      })),
      ...marketData.orderBook.asks.map((ask) => ({
        type: "ask",
        price: ask.price,
        size: ask.size,
      })),
    ]
  }, [marketData])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-[60px] w-full rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-[400px] w-full rounded-lg" />
          <Skeleton className="h-[400px] w-full rounded-lg" />
        </div>
        <Skeleton className="h-[300px] w-full rounded-lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">High-Frequency Trading Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor market data, manage strategies, and analyze execution performance
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Label htmlFor="symbol-select" className="sr-only">
              Symbol
            </Label>
            <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
              <SelectTrigger id="symbol-select" className="w-[180px]">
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
          </div>
          <Button
            variant={isSimulationRunning ? "destructive" : "default"}
            onClick={toggleSimulation}
            className="flex items-center gap-2"
          >
            {isSimulationRunning ? (
              <>
                <StopCircle className="h-4 w-4" />
                Stop Simulation
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start Simulation
              </>
            )}
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="px-6 py-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full">
              <TabsTrigger value="market-data" className="flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                <span className="hidden sm:inline">Market Data</span>
              </TabsTrigger>
              <TabsTrigger value="strategies" className="flex items-center gap-2">
                <Sliders className="h-4 w-4" />
                <span className="hidden sm:inline">Strategies</span>
              </TabsTrigger>
              <TabsTrigger value="execution" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                <span className="hidden sm:inline">Execution</span>
              </TabsTrigger>
              <TabsTrigger value="latency" className="flex items-center gap-2">
                <Timer className="h-4 w-4" />
                <span className="hidden sm:inline">Latency</span>
              </TabsTrigger>
              <TabsTrigger value="infrastructure" className="flex items-center gap-2">
                <Cpu className="h-4 w-4" />
                <span className="hidden sm:inline">Infrastructure</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="px-6 py-4">
          {/* Market Data Tab */}
          <TabsContent value="market-data" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between px-6 py-4">
                  <div className="space-y-1">
                    <CardTitle className="text-base">Price Chart</CardTitle>
                    <CardDescription>Real-time price movement for {selectedSymbol}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <div className="h-[300px] w-full bg-muted/20 rounded-md flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <LineChart className="h-16 w-16 mx-auto mb-2 text-muted" />
                      <p>Price Chart Visualization</p>
                      <p className="text-sm">(Chart component would render here)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between px-6 py-4">
                  <div className="space-y-1">
                    <CardTitle className="text-base">Order Book</CardTitle>
                    <CardDescription>Live order book for {selectedSymbol}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select
                      value={orderBookDepth.toString()}
                      onValueChange={(v) => setOrderBookDepth(Number.parseInt(v))}
                    >
                      <SelectTrigger className="w-[100px] h-8">
                        <SelectValue placeholder="Depth" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 Levels</SelectItem>
                        <SelectItem value="10">10 Levels</SelectItem>
                        <SelectItem value="20">20 Levels</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Bids</span>
                        <span className="text-sm text-muted-foreground">Size</span>
                      </div>
                      <div className="space-y-1">
                        {marketData.orderBook.bids.map((bid, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-green-500">{bid.price.toFixed(2)}</span>
                            <span>{bid.size}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Asks</span>
                        <span className="text-sm text-muted-foreground">Size</span>
                      </div>
                      <div className="space-y-1">
                        {marketData.orderBook.asks.map((ask, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-red-500">{ask.price.toFixed(2)}</span>
                            <span>{ask.size}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between px-6 py-4">
                <div className="space-y-1">
                  <CardTitle className="text-base">Recent Trades</CardTitle>
                  <CardDescription>Latest executed orders across all strategies</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="h-8">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="h-8">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="px-0 py-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">Time</TableHead>
                      <TableHead>Symbol</TableHead>
                      <TableHead>Side</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">Quantity</TableHead>
                      <TableHead>Venue</TableHead>
                      <TableHead className="text-right pr-6">Latency (ms)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentTrades.map((trade) => (
                      <TableRow key={trade.id}>
                        <TableCell className="pl-6">{formatTime(trade.timestamp)}</TableCell>
                        <TableCell>{trade.symbol}</TableCell>
                        <TableCell>
                          <Badge variant={trade.side === "BUY" ? "success" : "destructive"}>{trade.side}</Badge>
                        </TableCell>
                        <TableCell className="text-right">{formatCurrency(trade.price)}</TableCell>
                        <TableCell className="text-right">{trade.quantity}</TableCell>
                        <TableCell>{trade.venue}</TableCell>
                        <TableCell className="text-right pr-6">{trade.latency.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between px-6 py-4">
                <div className="text-sm text-muted-foreground">Showing {recentTrades.length} recent trades</div>
                <Button variant="outline" size="sm">
                  View All Trades
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Strategies Tab */}
          <TabsContent value="strategies" className="space-y-6 mt-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search strategies..." className="w-full sm:w-[300px] pl-8" />
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New Strategy
              </Button>
            </div>

            <div className="space-y-4">
              {strategies.map((strategy) => (
                <Card key={strategy.id} className="overflow-hidden">
                  <CardHeader className="px-6 py-4 bg-muted/30">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">{strategy.name}</CardTitle>
                            <Badge variant={strategy.status === "active" ? "success" : "outline"}>
                              {strategy.status === "active" ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                          <CardDescription>{strategy.description}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant={strategy.status === "active" ? "destructive" : "default"}
                          size="sm"
                          onClick={() => toggleStrategy(strategy.id)}
                        >
                          {strategy.status === "active" ? (
                            <>
                              <StopCircle className="mr-2 h-4 w-4" />
                              Stop
                            </>
                          ) : (
                            <>
                              <Play className="mr-2 h-4 w-4" />
                              Start
                            </>
                          )}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => toggleStrategyExpansion(strategy.id)}>
                          {expandedStrategy === strategy.id ? (
                            <>
                              <ChevronUp className="mr-2 h-4 w-4" />
                              Collapse
                            </>
                          ) : (
                            <>
                              <ChevronDown className="mr-2 h-4 w-4" />
                              Expand
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  {expandedStrategy === strategy.id && (
                    <>
                      <CardContent className="px-6 py-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="text-sm font-medium mb-4">Strategy Parameters</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {Object.entries(strategy.parameters).map(([key, value]) => (
                                <div key={key} className="space-y-2">
                                  <Label htmlFor={`${strategy.id}-${key}`} className="text-sm capitalize">
                                    {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                                  </Label>
                                  <div className="flex items-center space-x-2">
                                    <Input
                                      id={`${strategy.id}-${key}`}
                                      type="number"
                                      value={value}
                                      onChange={(e) => {
                                        const newValue = Number.parseFloat(e.target.value)
                                        setStrategies(
                                          strategies.map((s) => {
                                            if (s.id === strategy.id) {
                                              return {
                                                ...s,
                                                parameters: {
                                                  ...s.parameters,
                                                  [key]: newValue,
                                                },
                                              }
                                            }
                                            return s
                                          }),
                                        )
                                      }}
                                      className="h-8"
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="mt-4">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
                              >
                                {showAdvancedSettings ? "Hide" : "Show"} Advanced Settings
                              </Button>
                            </div>
                            {showAdvancedSettings && (
                              <div className="mt-4 p-4 border rounded-md">
                                <h4 className="text-sm font-medium mb-2">Advanced Settings</h4>
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <Label htmlFor="risk-limit">Risk Limit</Label>
                                    <Input id="risk-limit" type="number" className="w-24 h-8" defaultValue="5000" />
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <Label htmlFor="max-drawdown">Max Drawdown (%)</Label>
                                    <Input id="max-drawdown" type="number" className="w-24 h-8" defaultValue="2.5" />
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <Label>Auto-Restart</Label>
                                    <Switch defaultChecked />
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="text-sm font-medium mb-4">Performance Metrics</h3>
                            <div className="grid grid-cols-2 gap-4">
                              <Card>
                                <CardContent className="p-4">
                                  <div className="text-sm text-muted-foreground">Today</div>
                                  <div
                                    className={`text-2xl font-bold ${strategy.performance.today >= 0 ? "text-green-500" : "text-red-500"}`}
                                  >
                                    {formatPercentage(strategy.performance.today)}
                                  </div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-4">
                                  <div className="text-sm text-muted-foreground">This Week</div>
                                  <div
                                    className={`text-2xl font-bold ${strategy.performance.week >= 0 ? "text-green-500" : "text-red-500"}`}
                                  >
                                    {formatPercentage(strategy.performance.week)}
                                  </div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-4">
                                  <div className="text-sm text-muted-foreground">This Month</div>
                                  <div
                                    className={`text-2xl font-bold ${strategy.performance.month >= 0 ? "text-green-500" : "text-red-500"}`}
                                  >
                                    {formatPercentage(strategy.performance.month)}
                                  </div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-4">
                                  <div className="text-sm text-muted-foreground">Sharpe Ratio</div>
                                  <div className="text-2xl font-bold">
                                    {strategy.performance.sharpeRatio.toFixed(2)}
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                            <div className="mt-4 h-[200px] w-full bg-muted/20 rounded-md flex items-center justify-center">
                              <div className="text-center text-muted-foreground">
                                <BarChart3 className="h-16 w-16 mx-auto mb-2 text-muted" />
                                <p>Performance Chart</p>
                                <p className="text-sm">(Chart component would render here)</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end gap-2 px-6 py-4 bg-muted/20">
                        <Button variant="outline" size="sm">
                          <RefreshCw className="mr-2 h-4 w-4" />
                          Backtest
                        </Button>
                        <Button variant="outline" size="sm">
                          <Save className="mr-2 h-4 w-4" />
                          Save Changes
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-500">
                          Delete
                        </Button>
                      </CardFooter>
                    </>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Execution Tab */}
          <TabsContent value="execution" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Execution Venues</CardTitle>
                  <CardDescription>Connected trading venues and their status</CardDescription>
                </CardHeader>
                <CardContent className="px-0 py-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-6">Venue</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Latency (ms)</TableHead>
                        <TableHead className="text-right">Fees</TableHead>
                        <TableHead className="text-right pr-6">Priority</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {executionVenues.map((venue) => (
                        <TableRow key={venue.id}>
                          <TableCell className="pl-6 font-medium">{venue.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div
                                className={`h-2 w-2 rounded-full ${venue.status === "online" ? "bg-green-500" : venue.status === "degraded" ? "bg-yellow-500" : "bg-red-500"}`}
                              ></div>
                              <span className="capitalize">{venue.status}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">{venue.latency.toFixed(1)}</TableCell>
                          <TableCell className="text-right">{(venue.fees * 100).toFixed(3)}%</TableCell>
                          <TableCell className="text-right pr-6">
                            <Select defaultValue="medium">
                              <SelectTrigger className="w-[100px] h-7">
                                <SelectValue placeholder="Priority" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="high">High</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="disabled">Disabled</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Smart Order Router</CardTitle>
                  <CardDescription>Configure order routing preferences</CardDescription>
                </CardHeader>
                <CardContent className="px-6 py-4 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Latency Optimization</Label>
                      <span className="text-sm">70%</span>
                    </div>
                    <Slider defaultValue={[70]} max={100} step={1} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Cost Optimization</Label>
                      <span className="text-sm">30%</span>
                    </div>
                    <Slider defaultValue={[30]} max={100} step={1} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Order Splitting</Label>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Iceberg Orders</Label>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Anti-Gaming Protection</Label>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <Button className="w-full">Apply Configuration</Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="px-6 py-4">
                <CardTitle className="text-base">Execution Analytics</CardTitle>
                <CardDescription>Performance metrics for order execution</CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm">Fill Ratio</Label>
                    <div className="text-2xl font-bold">98.5%</div>
                    <Progress value={98.5} className="h-2" />
                    <p className="text-xs text-muted-foreground">Orders filled vs. total orders</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">Average Slippage</Label>
                    <div className="text-2xl font-bold">0.02%</div>
                    <Progress value={20} className="h-2" />
                    <p className="text-xs text-muted-foreground">Average price slippage on execution</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">Cost per Trade</Label>
                    <div className="text-2xl font-bold">$0.0012</div>
                    <Progress value={30} className="h-2" />
                    <p className="text-xs text-muted-foreground">Average execution cost per trade</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Latency Analysis Tab */}
          <TabsContent value="latency" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Minimum Latency</CardTitle>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <div className="text-2xl font-bold">{latencyMetrics.min.toFixed(2)} ms</div>
                  <p className="text-xs text-muted-foreground">Lowest observed round-trip time</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Average Latency</CardTitle>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <div className="text-2xl font-bold">{latencyMetrics.avg.toFixed(2)} ms</div>
                  <p className="text-xs text-muted-foreground">Mean round-trip time</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Maximum Latency</CardTitle>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <div className="text-2xl font-bold">{latencyMetrics.max.toFixed(2)} ms</div>
                  <p className="text-xs text-muted-foreground">Highest observed round-trip time</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">P99 Latency</CardTitle>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <div className="text-2xl font-bold">{latencyMetrics.p99.toFixed(2)} ms</div>
                  <p className="text-xs text-muted-foreground">99th percentile round-trip time</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="px-6 py-4">
                <CardTitle className="text-base">Latency Distribution</CardTitle>
                <CardDescription>Histogram of execution latencies</CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="h-[300px] w-full bg-muted/20 rounded-md flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="h-16 w-16 mx-auto mb-2 text-muted" />
                    <p>Latency Distribution Chart</p>
                    <p className="text-sm">(Chart component would render here)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Network Path Analysis</CardTitle>
                  <CardDescription>Latency breakdown by network hop</CardDescription>
                </CardHeader>
                <CardContent className="px-0 py-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-6">Hop</TableHead>
                        <TableHead>Node</TableHead>
                        <TableHead className="text-right">Latency (ms)</TableHead>
                        <TableHead className="text-right pr-6">Jitter (ms)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="pl-6">1</TableCell>
                        <TableCell>Trading Server</TableCell>
                        <TableCell className="text-right">0.02</TableCell>
                        <TableCell className="text-right pr-6">0.01</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6">2</TableCell>
                        <TableCell>Network Switch</TableCell>
                        <TableCell className="text-right">0.15</TableCell>
                        <TableCell className="text-right pr-6">0.03</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6">3</TableCell>
                        <TableCell>Co-location Router</TableCell>
                        <TableCell className="text-right">0.35</TableCell>
                        <TableCell className="text-right pr-6">0.08</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6">4</TableCell>
                        <TableCell>Exchange Gateway</TableCell>
                        <TableCell className="text-right">0.85</TableCell>
                        <TableCell className="text-right pr-6">0.12</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6">5</TableCell>
                        <TableCell>Matching Engine</TableCell>
                        <TableCell className="text-right">1.10</TableCell>
                        <TableCell className="text-right pr-6">0.25</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Latency Optimization</CardTitle>
                  <CardDescription>Advanced settings for latency reduction</CardDescription>
                </CardHeader>
                <CardContent className="px-6 py-4 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>FPGA Acceleration</Label>
                      <Switch defaultChecked />
                    </div>
                    <p className="text-xs text-muted-foreground">Hardware-accelerated market data processing</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Kernel Bypass</Label>
                      <Switch defaultChecked />
                    </div>
                    <p className="text-xs text-muted-foreground">Direct network access bypassing OS kernel</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>TCP Optimization</Label>
                      <Switch defaultChecked />
                    </div>
                    <p className="text-xs text-muted-foreground">Custom TCP stack for reduced latency</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Microwave Connection</Label>
                      <Switch />
                    </div>
                    <p className="text-xs text-muted-foreground">Ultra-low latency microwave data links</p>
                  </div>

                  <Button className="w-full">Apply Optimizations</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Infrastructure Tab */}
          <TabsContent value="infrastructure" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">System Resources</CardTitle>
                  <CardDescription>Real-time resource utilization</CardDescription>
                </CardHeader>
                <CardContent className="px-6 py-4 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center">
                        <Cpu className="mr-2 h-4 w-4" />
                        CPU Usage
                      </Label>
                      <span className="text-sm">{systemLoad.cpu.toFixed(1)}%</span>
                    </div>
                    <Progress value={systemLoad.cpu} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center">
                        <Database className="mr-2 h-4 w-4" />
                        Memory Usage
                      </Label>
                      <span className="text-sm">{systemLoad.memory.toFixed(1)}%</span>
                    </div>
                    <Progress value={systemLoad.memory} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center">
                        <Network className="mr-2 h-4 w-4" />
                        Network Bandwidth
                      </Label>
                      <span className="text-sm">{systemLoad.network.toFixed(1)}%</span>
                    </div>
                    <Progress value={systemLoad.network} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center">
                        <Database className="mr-2 h-4 w-4" />
                        Disk I/O
                      </Label>
                      <span className="text-sm">{systemLoad.disk.toFixed(1)}%</span>
                    </div>
                    <Progress value={systemLoad.disk} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="px-6 py-4">
                  <CardTitle className="text-base">Infrastructure Status</CardTitle>
                  <CardDescription>System component health and status</CardDescription>
                </CardHeader>
                <CardContent className="px-0 py-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-6">Component</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Load</TableHead>
                        <TableHead className="pr-6">Last Updated</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="pl-6 font-medium">Primary Trading Server</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span>Online</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">42%</TableCell>
                        <TableCell className="pr-6">Just now</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6 font-medium">Backup Trading Server</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span>Standby</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">5%</TableCell>
                        <TableCell className="pr-6">Just now</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6 font-medium">Market Data Feed 1</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span>Online</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">78%</TableCell>
                        <TableCell className="pr-6">Just now</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6 font-medium">Market Data Feed 2</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            <span>Degraded</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">65%</TableCell>
                        <TableCell className="pr-6">Just now</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="pl-6 font-medium">Database Cluster</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span>Online</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">35%</TableCell>
                        <TableCell className="pr-6">Just now</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="px-6 py-4">
                <CardTitle className="text-base">System Logs</CardTitle>
                <CardDescription>Real-time system event monitoring</CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="h-[200px] rounded-md border bg-muted p-4 font-mono text-sm overflow-auto">
                  <div className="text-green-500">[10:23:45.123] System started successfully</div>
                  <div className="text-blue-500">[10:23:45.456] Connected to Exchange A</div>
                  <div className="text-blue-500">[10:23:45.789] Connected to Exchange B</div>
                  <div className="text-blue-500">[10:23:46.012] Market data feed initialized</div>
                  <div className="text-yellow-500">[10:23:47.345] Warning: Latency spike detected (5.2ms)</div>
                  <div className="text-blue-500">[10:23:48.678] Strategy 'Market Making' activated</div>
                  <div className="text-blue-500">[10:23:49.123] Order placed: BUY 100 AAPL @ $175.25</div>
                  <div className="text-green-500">[10:23:49.456] Order executed: BUY 100 AAPL @ $175.25</div>
                  <div className="text-blue-500">[10:23:50.789] Order placed: SELL 50 MSFT @ $332.15</div>
                  <div className="text-green-500">[10:23:51.012] Order executed: SELL 50 MSFT @ $332.15</div>
                  <div className="text-yellow-500">[10:23:52.345] Warning: Exchange B latency increased to 2.8ms</div>
                  <div className="text-blue-500">[10:23:53.678] Adjusting order routing preferences</div>
                </div>
              </CardContent>
              <CardFooter className="px-6 py-4 flex justify-between">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter Logs
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Full Logs
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </CardContent>
      </Card>
    </div>
  )
}
