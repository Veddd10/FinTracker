"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { Loader2, Plus } from "lucide-react"

// Sample symbols
const SYMBOLS = [
  { value: "AAPL", label: "Apple Inc. (AAPL)" },
  { value: "MSFT", label: "Microsoft Corp. (MSFT)" },
  { value: "AMZN", label: "Amazon.com Inc. (AMZN)" },
  { value: "GOOGL", label: "Alphabet Inc. (GOOGL)" },
  { value: "META", label: "Meta Platforms Inc. (META)" },
]

// Sample venues
const VENUES = [
  { value: "nyse", label: "NYSE" },
  { value: "nasdaq", label: "NASDAQ" },
  { value: "arca", label: "NYSE Arca" },
  { value: "bats", label: "BATS" },
  { value: "iex", label: "IEX" },
  { value: "dark", label: "Dark Pools" },
]

// Sample algorithms
const ALGORITHMS = [
  {
    id: "twap",
    name: "TWAP",
    description: "Time-Weighted Average Price",
    parameters: ["Duration", "Max Participation Rate", "Price Limit"],
  },
  {
    id: "vwap",
    name: "VWAP",
    description: "Volume-Weighted Average Price",
    parameters: ["Duration", "Max Participation Rate", "Price Limit"],
  },
  {
    id: "is",
    name: "Implementation Shortfall",
    description: "Balances market impact and timing risk",
    parameters: ["Urgency", "Price Limit", "Max Participation Rate"],
  },
  {
    id: "pov",
    name: "Percentage of Volume",
    description: "Executes orders as a percentage of market volume",
    parameters: ["Target Percentage", "Duration", "Price Limit"],
  },
  {
    id: "sniper",
    name: "Liquidity Sniper",
    description: "Aggressively captures available liquidity",
    parameters: ["Aggressiveness", "Price Limit", "Max Size"],
  },
  {
    id: "iceberg",
    name: "Iceberg",
    description: "Splits large orders into smaller displayed quantities",
    parameters: ["Display Size", "Price Limit", "Price Discretion"],
  },
  {
    id: "adaptive",
    name: "Adaptive",
    description: "Dynamically adjusts to market conditions",
    parameters: ["Urgency", "Price Limit", "Max Participation Rate"],
  },
]

// Sample recent orders
const RECENT_ORDERS = [
  {
    id: "ord_1",
    symbol: "AAPL",
    side: "BUY",
    type: "TWAP",
    quantity: 5000,
    filled: 2500,
    avgPrice: 175.25,
    status: "in_progress",
    startTime: "2023-05-15T10:23:45.123Z",
  },
  {
    id: "ord_2",
    symbol: "MSFT",
    side: "SELL",
    type: "VWAP",
    quantity: 3000,
    filled: 3000,
    avgPrice: 332.15,
    status: "completed",
    startTime: "2023-05-15T09:45:22.987Z",
  },
  {
    id: "ord_3",
    symbol: "AMZN",
    side: "BUY",
    type: "POV",
    quantity: 1200,
    filled: 600,
    avgPrice: 132.4,
    status: "in_progress",
    startTime: "2023-05-15T10:15:33.456Z",
  },
]

export function AdvancedOrderTypes() {
  const { toast } = useToast()
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL")
  const [selectedVenue, setSelectedVenue] = useState("nyse")
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("twap")
  const [quantity, setQuantity] = useState(1000)
  const [side, setSide] = useState("BUY")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false)
  const [recentOrders, setRecentOrders] = useState(RECENT_ORDERS)

  // Get selected algorithm
  const getSelectedAlgorithm = () => {
    return ALGORITHMS.find((algo) => algo.id === selectedAlgorithm) || ALGORITHMS[0]
  }

  // Handle order submission
  const handleSubmitOrder = () => {
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)

      // Add new order to recent orders
      const newOrder = {
        id: `ord_${Date.now()}`,
        symbol: selectedSymbol,
        side,
        type: getSelectedAlgorithm().name,
        quantity,
        filled: 0,
        avgPrice: 0,
        status: "pending",
        startTime: new Date().toISOString(),
      }

      setRecentOrders([newOrder, ...recentOrders])

      toast({
        title: "Order Submitted",
        description: `${side} ${quantity} ${selectedSymbol} using ${getSelectedAlgorithm().name}`,
      })
    }, 1500)
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Advanced Order Types & Algorithms</CardTitle>
          <CardDescription>
            Configure and execute sophisticated trading algorithms for optimal execution
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="new-order" className="space-y-4" storageKey="order-types-tabs">
            <TabsList>
              <TabsTrigger value="new-order">New Order</TabsTrigger>
              <TabsTrigger value="active-orders">Active Orders</TabsTrigger>
              <TabsTrigger value="order-history">Order History</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
            </TabsList>

            <TabsContent value="new-order" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Symbol</Label>
                    <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
                      <SelectTrigger>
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

                  <div className="space-y-2">
                    <Label>Side</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant={side === "BUY" ? "default" : "outline"}
                        onClick={() => setSide("BUY")}
                        className="w-full"
                      >
                        Buy
                      </Button>
                      <Button
                        variant={side === "SELL" ? "destructive" : "outline"}
                        onClick={() => setSide("SELL")}
                        className="w-full"
                      >
                        Sell
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      min={1}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Venue</Label>
                    <Select value={selectedVenue} onValueChange={setSelectedVenue}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select venue" />
                      </SelectTrigger>
                      <SelectContent>
                        {VENUES.map((venue) => (
                          <SelectItem key={venue.value} value={venue.value}>
                            {venue.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Algorithm</Label>
                    <Select value={selectedAlgorithm} onValueChange={setSelectedAlgorithm}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select algorithm" />
                      </SelectTrigger>
                      <SelectContent>
                        {ALGORITHMS.map((algo) => (
                          <SelectItem key={algo.id} value={algo.id}>
                            {algo.name} - {algo.description}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    {getSelectedAlgorithm().parameters.map((param, index) => (
                      <div key={index} className="space-y-2">
                        <Label>{param}</Label>
                        {param.includes("Duration") ? (
                          <Select defaultValue="1h">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="15m">15 minutes</SelectItem>
                              <SelectItem value="30m">30 minutes</SelectItem>
                              <SelectItem value="1h">1 hour</SelectItem>
                              <SelectItem value="2h">2 hours</SelectItem>
                              <SelectItem value="day">Full day</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : param.includes("Percentage") || param.includes("Rate") ? (
                          <div className="flex items-center space-x-2">
                            <Slider defaultValue={[15]} max={100} step={1} className="flex-1" />
                            <span className="w-12 text-right">15%</span>
                          </div>
                        ) : param.includes("Limit") ? (
                          <Input type="number" placeholder="Price limit" defaultValue={0} />
                        ) : param.includes("Size") ? (
                          <Input type="number" placeholder="Size" defaultValue={100} />
                        ) : param.includes("Urgency") || param.includes("Aggressiveness") ? (
                          <Select defaultValue="medium">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <Input type="text" placeholder={param} />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
                      className="w-full"
                    >
                      {showAdvancedSettings ? "Hide" : "Show"} Advanced Settings
                    </Button>
                  </div>

                  {showAdvancedSettings && (
                    <div className="space-y-4 p-4 border rounded-md">
                      <div className="space-y-2">
                        <Label>Start Time</Label>
                        <Select defaultValue="now">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="now">Immediately</SelectItem>
                            <SelectItem value="market_open">Market Open</SelectItem>
                            <SelectItem value="custom">Custom Time</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>End Condition</Label>
                        <Select defaultValue="filled">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="filled">When Filled</SelectItem>
                            <SelectItem value="market_close">Market Close</SelectItem>
                            <SelectItem value="custom">Custom Time</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <Label>Allow Self-Crossing</Label>
                        <Switch defaultChecked={false} />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label>Dark Pool Priority</Label>
                        <Switch defaultChecked={true} />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline">Save as Template</Button>
                <Button onClick={handleSubmitOrder} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>Submit Order</>
                  )}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="active-orders" className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Symbol</TableHead>
                      <TableHead>Side</TableHead>
                      <TableHead>Algorithm</TableHead>
                      <TableHead className="text-right">Quantity</TableHead>
                      <TableHead className="text-right">Filled</TableHead>
                      <TableHead className="text-right">Avg Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Start Time</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders
                      .filter((order) => order.status !== "completed" && order.status !== "cancelled")
                      .map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.symbol}</TableCell>
                          <TableCell>
                            <Badge variant={order.side === "BUY" ? "default" : "destructive"}>{order.side}</Badge>
                          </TableCell>
                          <TableCell>{order.type}</TableCell>
                          <TableCell className="text-right">{order.quantity.toLocaleString()}</TableCell>
                          <TableCell className="text-right">{order.filled.toLocaleString()}</TableCell>
                          <TableCell className="text-right">
                            ${order.avgPrice > 0 ? order.avgPrice.toFixed(2) : "-"}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                order.status === "in_progress"
                                  ? "default"
                                  : order.status === "pending"
                                    ? "outline"
                                    : "secondary"
                              }
                            >
                              {order.status === "in_progress"
                                ? "In Progress"
                                : order.status === "pending"
                                  ? "Pending"
                                  : "Paused"}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(order.startTime)}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              Cancel
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="order-history" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Label>Date Range</Label>
                  <Select defaultValue="today">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="yesterday">Yesterday</SelectItem>
                      <SelectItem value="week">Last 7 Days</SelectItem>
                      <SelectItem value="month">Last 30 Days</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="outline" size="sm">
                  Export CSV
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Symbol</TableHead>
                      <TableHead>Side</TableHead>
                      <TableHead>Algorithm</TableHead>
                      <TableHead className="text-right">Quantity</TableHead>
                      <TableHead className="text-right">Filled</TableHead>
                      <TableHead className="text-right">Avg Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Start Time</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.symbol}</TableCell>
                        <TableCell>
                          <Badge variant={order.side === "BUY" ? "default" : "destructive"}>{order.side}</Badge>
                        </TableCell>
                        <TableCell>{order.type}</TableCell>
                        <TableCell className="text-right">{order.quantity.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{order.filled.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          ${order.avgPrice > 0 ? order.avgPrice.toFixed(2) : "-"}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              order.status === "completed"
                                ? "success"
                                : order.status === "cancelled"
                                  ? "destructive"
                                  : order.status === "in_progress"
                                    ? "default"
                                    : "outline"
                            }
                          >
                            {order.status === "completed"
                              ? "Completed"
                              : order.status === "cancelled"
                                ? "Cancelled"
                                : order.status === "in_progress"
                                  ? "In Progress"
                                  : "Pending"}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatDate(order.startTime)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-4">
              <div className="flex justify-end mb-4">
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  New Template
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">VWAP - Large Cap</CardTitle>
                      <Badge>VWAP</Badge>
                    </div>
                    <CardDescription>Standard VWAP for liquid stocks</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration:</span>
                        <span>Full Day</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Max Participation:</span>
                        <span>15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dark Pool Priority:</span>
                        <span>Yes</span>
                      </div>
                    </div>
                  </CardContent>
                  <div className="px-6 py-2 bg-muted/50 flex justify-end space-x-2">
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm">
                      Use
                    </Button>
                  </div>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Aggressive POV</CardTitle>
                      <Badge>POV</Badge>
                    </div>
                    <CardDescription>High urgency percentage of volume</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Target Percentage:</span>
                        <span>25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration:</span>
                        <span>2 Hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dark Pool Priority:</span>
                        <span>No</span>
                      </div>
                    </div>
                  </CardContent>
                  <div className="px-6 py-2 bg-muted/50 flex justify-end space-x-2">
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm">
                      Use
                    </Button>
                  </div>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Passive Iceberg</CardTitle>
                      <Badge>Iceberg</Badge>
                    </div>
                    <CardDescription>Minimal market impact for large orders</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Display Size:</span>
                        <span>100</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price Discretion:</span>
                        <span>0.05</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dark Pool Priority:</span>
                        <span>Yes</span>
                      </div>
                    </div>
                  </CardContent>
                  <div className="px-6 py-2 bg-muted/50 flex justify-end space-x-2">
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm">
                      Use
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
