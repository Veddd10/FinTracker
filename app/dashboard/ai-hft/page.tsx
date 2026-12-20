"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Chart } from "@/components/ui/chart"
import { useState } from "react"
import { toast } from "@/components/ui/use-toast"
import {
  Play,
  Pause,
  RefreshCw,
  Settings,
  TrendingUp,
  BarChart,
  Activity,
  Zap,
  Cpu,
  Network,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

export default function AIHFTPage() {
  const [isRunning, setIsRunning] = useState(false)
  const [riskLevel, setRiskLevel] = useState(50)
  const [selectedStrategy, setSelectedStrategy] = useState("statistical-arbitrage")
  const [latencyOptimization, setLatencyOptimization] = useState(true)
  const [marketDataFeed, setMarketDataFeed] = useState("premium")
  const [aiModelVersion, setAiModelVersion] = useState("v4")

  // Sample performance data
  const performanceData = [
    { date: "2023-01-01", return: 0.8 },
    { date: "2023-02-01", return: 1.2 },
    { date: "2023-03-01", return: -0.5 },
    { date: "2023-04-01", return: 2.1 },
    { date: "2023-05-01", return: 1.7 },
    { date: "2023-06-01", return: 0.9 },
    { date: "2023-07-01", return: 1.5 },
    { date: "2023-08-01", return: -0.3 },
    { date: "2023-09-01", return: 1.8 },
    { date: "2023-10-01", return: 2.3 },
    { date: "2023-11-01", return: 1.1 },
    { date: "2023-12-01", return: 1.9 },
  ]

  // Sample trade data
  const tradeData = [
    {
      id: 1,
      symbol: "RELIANCE",
      type: "BUY",
      quantity: 100,
      price: 2450.75,
      timestamp: "2023-12-15T09:30:45",
      status: "EXECUTED",
      pnl: 1250.5,
    },
    {
      id: 2,
      symbol: "INFY",
      type: "SELL",
      quantity: 200,
      price: 1560.25,
      timestamp: "2023-12-15T09:31:12",
      status: "EXECUTED",
      pnl: 850.25,
    },
    {
      id: 3,
      symbol: "HDFCBANK",
      type: "BUY",
      quantity: 50,
      price: 1675.5,
      timestamp: "2023-12-15T09:32:30",
      status: "EXECUTED",
      pnl: -320.75,
    },
    {
      id: 4,
      symbol: "TCS",
      type: "BUY",
      quantity: 75,
      price: 3450.0,
      timestamp: "2023-12-15T09:33:15",
      status: "EXECUTED",
      pnl: 525.0,
    },
    {
      id: 5,
      symbol: "SBIN",
      type: "SELL",
      quantity: 300,
      price: 625.75,
      timestamp: "2023-12-15T09:34:22",
      status: "EXECUTED",
      pnl: 1125.5,
    },
  ]

  const handleStartStop = () => {
    setIsRunning(!isRunning)
    toast({
      title: isRunning ? "AI HFT System Stopped" : "AI HFT System Started",
      description: isRunning ? "The trading system has been paused." : "The AI-powered trading system is now active.",
    })
  }

  const handleReset = () => {
    toast({
      title: "System Reset",
      description: "The AI HFT system has been reset.",
    })
  }

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your AI HFT trading settings have been updated.",
    })
  }

  return (
    <DashboardShell>
      <DashboardHeader
        heading="AI-Powered High-Frequency Trading"
        text="Advanced AI-driven trading algorithms with microsecond execution"
      />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <div className={`h-3 w-3 rounded-full mr-2 ${isRunning ? "bg-emerald-500" : "bg-amber-500"}`}></div>
              <div className="text-2xl font-bold">{isRunning ? "Active" : "Standby"}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Today's P&L</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">+₹24,850.25</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. Execution Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.35 ms</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Performance Chart</CardTitle>
            <CardDescription>Monthly returns from AI HFT strategies</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <Chart
              type="bar"
              data={performanceData}
              index="date"
              categories={["return"]}
              valueFormatter={(value) => `${value.toFixed(2)}%`}
              colors={["blue"]}
              className="h-72"
            />
          </CardContent>
        </Card>

        <Card className="md:w-1/3">
          <CardHeader>
            <CardTitle>Quick Controls</CardTitle>
            <CardDescription>Manage your AI trading system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-4">
              <Button
                onClick={handleStartStop}
                className={isRunning ? "bg-amber-500 hover:bg-amber-600" : "bg-emerald-500 hover:bg-emerald-600"}
              >
                {isRunning ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                {isRunning ? "Stop Trading" : "Start Trading"}
              </Button>
              <Button variant="outline" onClick={handleReset}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Reset System
              </Button>
              <div className="space-y-2">
                <Label>Risk Level: {riskLevel}%</Label>
                <Slider
                  value={[riskLevel]}
                  min={0}
                  max={100}
                  step={5}
                  onValueChange={(value) => setRiskLevel(value[0])}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="trades" className="space-y-4">
        <TabsList>
          <TabsTrigger value="trades" className="cursor-pointer">
            <Activity className="mr-2 h-4 w-4" />
            Recent Trades
          </TabsTrigger>
          <TabsTrigger value="strategies" className="cursor-pointer">
            <TrendingUp className="mr-2 h-4 w-4" />
            AI Strategies
          </TabsTrigger>
          <TabsTrigger value="performance" className="cursor-pointer">
            <BarChart className="mr-2 h-4 w-4" />
            Performance Metrics
          </TabsTrigger>
          <TabsTrigger value="settings" className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" />
            Advanced Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trades">
          <Card>
            <CardHeader>
              <CardTitle>Recent Trades</CardTitle>
              <CardDescription>Latest executed trades by the AI system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Symbol</th>
                      <th className="text-left py-2">Type</th>
                      <th className="text-right py-2">Quantity</th>
                      <th className="text-right py-2">Price</th>
                      <th className="text-left py-2">Timestamp</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-right py-2">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradeData.map((trade) => (
                      <tr key={trade.id} className="border-b">
                        <td className="py-2 font-medium">{trade.symbol}</td>
                        <td className={`py-2 ${trade.type === "BUY" ? "text-emerald-500" : "text-rose-500"}`}>
                          {trade.type}
                        </td>
                        <td className="py-2 text-right">{trade.quantity}</td>
                        <td className="py-2 text-right">₹{trade.price.toFixed(2)}</td>
                        <td className="py-2">{new Date(trade.timestamp).toLocaleTimeString()}</td>
                        <td className="py-2">
                          <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">
                            {trade.status}
                          </span>
                        </td>
                        <td className={`py-2 text-right ${trade.pnl >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                          {trade.pnl >= 0 ? "+" : ""}₹{trade.pnl.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" className="ml-auto">
                View All Trades
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="strategies">
          <Card>
            <CardHeader>
              <CardTitle>AI Trading Strategies</CardTitle>
              <CardDescription>Advanced algorithms powered by machine learning</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium flex items-center">
                        <Zap className="mr-2 h-4 w-4 text-amber-500" />
                        Statistical Arbitrage
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Exploits price discrepancies between related securities using advanced statistical models.
                      </p>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xs font-medium text-emerald-500 mr-2">Active</span>
                      <Switch checked={selectedStrategy === "statistical-arbitrage"} />
                    </div>
                  </div>
                  <div className="mt-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Success Rate:</span>
                      <span className="font-medium text-emerald-500">78.5%</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Avg. Return:</span>
                      <span className="font-medium text-emerald-500">0.42% per trade</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium flex items-center">
                        <Network className="mr-2 h-4 w-4 text-blue-500" />
                        Neural Network Prediction
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Uses deep learning to predict short-term price movements based on market microstructure.
                      </p>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xs font-medium text-muted-foreground mr-2">Inactive</span>
                      <Switch checked={false} />
                    </div>
                  </div>
                  <div className="mt-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Success Rate:</span>
                      <span className="font-medium">65.2%</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Avg. Return:</span>
                      <span className="font-medium">0.38% per trade</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium flex items-center">
                        <Cpu className="mr-2 h-4 w-4 text-violet-500" />
                        Quantum-Inspired Optimization
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Leverages quantum computing principles for portfolio optimization and execution timing.
                      </p>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xs font-medium text-muted-foreground mr-2">Inactive</span>
                      <Switch checked={false} />
                    </div>
                  </div>
                  <div className="mt-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Success Rate:</span>
                      <span className="font-medium">82.1%</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Avg. Return:</span>
                      <span className="font-medium">0.51% per trade</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators for AI trading</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Sharpe Ratio</p>
                      <p className="text-xl font-bold">2.87</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Max Drawdown</p>
                      <p className="text-xl font-bold">-4.2%</p>
                    </div>
                    <ArrowDownRight className="h-5 w-5 text-rose-500" />
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Win Rate</p>
                      <p className="text-xl font-bold">78.5%</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg. Holding Time</p>
                      <p className="text-xl font-bold">3.2 seconds</p>
                    </div>
                    <Clock className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Profit Factor</p>
                      <p className="text-xl font-bold">2.35</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-emerald-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Real-time monitoring of trading infrastructure</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <p className="text-sm font-medium">CPU Utilization</p>
                      <p className="text-sm text-muted-foreground">42%</p>
                    </div>
                    <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                      <div className="h-full bg-emerald-500" style={{ width: "42%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <p className="text-sm font-medium">Memory Usage</p>
                      <p className="text-sm text-muted-foreground">68%</p>
                    </div>
                    <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                      <div className="h-full bg-amber-500" style={{ width: "68%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <p className="text-sm font-medium">Network Latency</p>
                      <p className="text-sm text-emerald-500">0.35 ms</p>
                    </div>
                    <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                      <div className="h-full bg-emerald-500" style={{ width: "35%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <p className="text-sm font-medium">Order Execution Time</p>
                      <p className="text-sm text-emerald-500">0.42 ms</p>
                    </div>
                    <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
                      <div className="h-full bg-emerald-500" style={{ width: "42%" }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-emerald-500 mr-2" />
                      <p className="text-sm">All Systems Operational</p>
                    </div>
                    <p className="text-xs text-muted-foreground">Last updated: 2 mins ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Settings</CardTitle>
              <CardDescription>Configure your AI HFT trading parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="strategy">Primary Strategy</Label>
                    <Select value={selectedStrategy} onValueChange={setSelectedStrategy}>
                      <SelectTrigger id="strategy">
                        <SelectValue placeholder="Select strategy" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="statistical-arbitrage">Statistical Arbitrage</SelectItem>
                        <SelectItem value="neural-network">Neural Network Prediction</SelectItem>
                        <SelectItem value="quantum-inspired">Quantum-Inspired Optimization</SelectItem>
                        <SelectItem value="market-making">AI Market Making</SelectItem>
                        <SelectItem value="sentiment-analysis">NLP Sentiment Analysis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ai-model">AI Model Version</Label>
                    <Select value={aiModelVersion} onValueChange={setAiModelVersion}>
                      <SelectTrigger id="ai-model">
                        <SelectValue placeholder="Select AI model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="v3">v3 (Stable)</SelectItem>
                        <SelectItem value="v4">v4 (Advanced)</SelectItem>
                        <SelectItem value="v5-beta">v5 (Beta)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="market-data">Market Data Feed</Label>
                    <Select value={marketDataFeed} onValueChange={setMarketDataFeed}>
                      <SelectTrigger id="market-data">
                        <SelectValue placeholder="Select data feed" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard (1s updates)</SelectItem>
                        <SelectItem value="premium">Premium (100ms updates)</SelectItem>
                        <SelectItem value="ultra">Ultra (10ms updates)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-position">Max Position Size</Label>
                    <Input id="max-position" type="number" placeholder="Enter amount" defaultValue="100000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="latency-switch">Latency Optimization</Label>
                    <Switch
                      id="latency-switch"
                      checked={latencyOptimization}
                      onCheckedChange={setLatencyOptimization}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Enables advanced latency optimization techniques for faster execution
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Risk Tolerance: {riskLevel}%</Label>
                  <Slider
                    value={[riskLevel]}
                    min={0}
                    max={100}
                    step={5}
                    onValueChange={(value) => setRiskLevel(value[0])}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Conservative</span>
                    <span>Balanced</span>
                    <span>Aggressive</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="mr-2">
                Reset to Defaults
              </Button>
              <Button onClick={handleSaveSettings}>Save Settings</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
