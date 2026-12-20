"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Play, RefreshCw, StopCircle } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

// Sample data for algorithmic trading
const SAMPLE_STRATEGIES = [
  {
    id: "strategy_1",
    name: "Moving Average Crossover",
    description: "Buy when short-term MA crosses above long-term MA, sell when it crosses below",
    status: "active",
    performance: "+8.5%",
    risk: "Medium",
  },
  {
    id: "strategy_2",
    name: "RSI Mean Reversion",
    description: "Buy when RSI is oversold, sell when overbought",
    status: "inactive",
    performance: "+12.3%",
    risk: "High",
  },
  {
    id: "strategy_3",
    name: "Bollinger Band Breakout",
    description: "Buy on upward breakouts, sell on downward breakouts",
    status: "active",
    performance: "+5.2%",
    risk: "Medium",
  },
  {
    id: "strategy_4",
    name: "Momentum Strategy",
    description: "Buy assets with positive momentum, sell those with negative momentum",
    status: "backtesting",
    performance: "N/A",
    risk: "High",
  },
]

const SAMPLE_TRADES = [
  {
    id: "trade_1",
    strategy: "Moving Average Crossover",
    asset: "AAPL",
    type: "BUY",
    quantity: 10,
    price: 175.23,
    timestamp: "2023-04-15 10:23:45",
    status: "executed",
  },
  {
    id: "trade_2",
    strategy: "RSI Mean Reversion",
    asset: "MSFT",
    type: "SELL",
    quantity: 5,
    price: 332.15,
    timestamp: "2023-04-14 15:45:22",
    status: "executed",
  },
  {
    id: "trade_3",
    strategy: "Bollinger Band Breakout",
    asset: "AMZN",
    type: "BUY",
    quantity: 3,
    price: 178.35,
    timestamp: "2023-04-13 11:12:33",
    status: "executed",
  },
  {
    id: "trade_4",
    strategy: "Moving Average Crossover",
    asset: "GOOGL",
    type: "SELL",
    quantity: 2,
    price: 142.89,
    timestamp: "2023-04-12 14:22:18",
    status: "executed",
  },
]

export function AlgoTrading() {
  const [strategies, setStrategies] = useState(SAMPLE_STRATEGIES)
  const [trades, setTrades] = useState(SAMPLE_TRADES)
  const [isLive, setIsLive] = useState(false)

  const toggleStrategyStatus = (id: string) => {
    setStrategies(
      strategies.map((strategy) => {
        if (strategy.id === id) {
          const newStatus = strategy.status === "active" ? "inactive" : "active"
          return { ...strategy, status: newStatus }
        }
        return strategy
      }),
    )
  }

  const toggleLiveTrading = () => {
    setIsLive(!isLive)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Algorithmic Trading</CardTitle>
              <CardDescription>Create, backtest, and deploy automated trading strategies</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm">Live Trading</span>
              <Switch checked={isLive} onCheckedChange={toggleLiveTrading} />
              <span className={`text-sm font-medium ${isLive ? "text-green-500" : "text-red-500"}`}>
                {isLive ? "ON" : "OFF"}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="strategies" className="space-y-4">
            <TabsList>
              <TabsTrigger value="strategies" className="cursor-pointer">
                Strategies
              </TabsTrigger>
              <TabsTrigger value="backtest" className="cursor-pointer">
                Backtest
              </TabsTrigger>
              <TabsTrigger value="trades" className="cursor-pointer">
                Trades
              </TabsTrigger>
              <TabsTrigger value="performance" className="cursor-pointer">
                Performance
              </TabsTrigger>
            </TabsList>

            <TabsContent value="strategies" className="space-y-4">
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    toast({
                      title: "Create Strategy",
                      description: "Creating a new trading strategy...",
                    })
                  }}
                >
                  Create New Strategy
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Strategy</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Performance</TableHead>
                      <TableHead>Risk</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {strategies.map((strategy) => (
                      <TableRow key={strategy.id}>
                        <TableCell className="font-medium">{strategy.name}</TableCell>
                        <TableCell>{strategy.description}</TableCell>
                        <TableCell>{strategy.performance}</TableCell>
                        <TableCell>{strategy.risk}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              strategy.status === "active"
                                ? "bg-green-100 text-green-800"
                                : strategy.status === "inactive"
                                  ? "bg-gray-100 text-gray-800"
                                  : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {strategy.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleStrategyStatus(strategy.id)}
                            className="h-8 w-8 p-0"
                          >
                            {strategy.status === "active" ? (
                              <StopCircle className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="h-[300px] w-full rounded-md border p-4">
                <div className="text-sm font-semibold mb-4">Strategy Performance</div>
                <div className="flex h-[240px] items-center justify-center">
                  <div className="text-center text-sm text-muted-foreground">
                    [Strategy Performance Chart Placeholder]
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="backtest" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Strategy</Label>
                    <select className="w-full rounded-md border border-input bg-background px-3 py-2">
                      <option value="strategy_1">Moving Average Crossover</option>
                      <option value="strategy_2">RSI Mean Reversion</option>
                      <option value="strategy_3">Bollinger Band Breakout</option>
                      <option value="strategy_4">Momentum Strategy</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Asset</Label>
                    <Input type="text" placeholder="AAPL" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input type="date" defaultValue="2022-01-01" />
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input type="date" defaultValue="2023-01-01" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Initial Capital</Label>
                    <Input type="number" placeholder="10000" defaultValue="10000" />
                  </div>

                  <Button
                    className="w-full"
                    onClick={() => {
                      toast({
                        title: "Backtest Running",
                        description: "Running backtest with the selected parameters...",
                      })
                    }}
                  >
                    Run Backtest
                  </Button>
                </div>

                <div className="space-y-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Backtest Results</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-muted-foreground">Total Return</div>
                          <div className="text-lg font-bold">+12.5%</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Sharpe Ratio</div>
                          <div className="text-lg font-bold">1.2</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Max Drawdown</div>
                          <div className="text-lg font-bold">-8.3%</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Win Rate</div>
                          <div className="text-lg font-bold">62%</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="h-[200px] w-full rounded-md border p-4">
                    <div className="text-sm font-semibold mb-4">Equity Curve</div>
                    <div className="flex h-[140px] items-center justify-center">
                      <div className="text-center text-sm text-muted-foreground">[Equity Curve Chart Placeholder]</div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="trades" className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Strategy</TableHead>
                      <TableHead>Asset</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">Quantity</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {trades.map((trade) => (
                      <TableRow key={trade.id}>
                        <TableCell>{trade.strategy}</TableCell>
                        <TableCell>{trade.asset}</TableCell>
                        <TableCell>
                          <span className={`font-medium ${trade.type === "BUY" ? "text-green-500" : "text-red-500"}`}>
                            {trade.type}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">{trade.quantity}</TableCell>
                        <TableCell className="text-right">${trade.price.toFixed(2)}</TableCell>
                        <TableCell>{trade.timestamp}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                            {trade.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total P&L</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-500">+$1,245.67</div>
                    <p className="text-xs text-muted-foreground">+8.3% overall return</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Win/Loss Ratio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1.8</div>
                    <p className="text-xs text-muted-foreground">18 wins, 10 losses</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Average Trade</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">+$44.49</div>
                    <p className="text-xs text-muted-foreground">28 total trades</p>
                  </CardContent>
                </Card>
              </div>

              <div className="h-[300px] w-full rounded-md border p-4">
                <div className="text-sm font-semibold mb-4">Cumulative Performance</div>
                <div className="flex h-[240px] items-center justify-center">
                  <div className="text-center text-sm text-muted-foreground">
                    [Cumulative Performance Chart Placeholder]
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
