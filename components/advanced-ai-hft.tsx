"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  Bar,
  BarChart,
} from "recharts"
import { BrainCircuit, Clock, Cpu, Database, LineChart, Network, Rocket, Shield, Zap } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// Sample data for charts
const performanceData = [
  { time: "09:30", alpha: 0.02, beta: 0.01, sharpe: 1.2 },
  { time: "10:00", alpha: 0.03, beta: 0.015, sharpe: 1.3 },
  { time: "10:30", alpha: 0.025, beta: 0.02, sharpe: 1.25 },
  { time: "11:00", alpha: 0.035, beta: 0.025, sharpe: 1.4 },
  { time: "11:30", alpha: 0.04, beta: 0.03, sharpe: 1.5 },
  { time: "12:00", alpha: 0.045, beta: 0.025, sharpe: 1.6 },
  { time: "12:30", alpha: 0.05, beta: 0.02, sharpe: 1.7 },
  { time: "13:00", alpha: 0.055, beta: 0.015, sharpe: 1.8 },
  { time: "13:30", alpha: 0.06, beta: 0.01, sharpe: 1.9 },
  { time: "14:00", alpha: 0.065, beta: 0.005, sharpe: 2.0 },
  { time: "14:30", alpha: 0.07, beta: 0.01, sharpe: 2.1 },
  { time: "15:00", alpha: 0.075, beta: 0.015, sharpe: 2.2 },
  { time: "15:30", alpha: 0.08, beta: 0.02, sharpe: 2.3 },
  { time: "16:00", alpha: 0.085, beta: 0.025, sharpe: 2.4 },
]

const latencyData = [
  { time: "09:30", execution: 0.5, network: 0.3, processing: 0.2 },
  { time: "10:00", execution: 0.4, network: 0.25, processing: 0.15 },
  { time: "10:30", execution: 0.45, network: 0.28, processing: 0.17 },
  { time: "11:00", execution: 0.42, network: 0.26, processing: 0.16 },
  { time: "11:30", execution: 0.38, network: 0.24, processing: 0.14 },
  { time: "12:00", execution: 0.35, network: 0.22, processing: 0.13 },
  { time: "12:30", execution: 0.32, network: 0.2, processing: 0.12 },
  { time: "13:00", execution: 0.3, network: 0.19, processing: 0.11 },
  { time: "13:30", execution: 0.28, network: 0.18, processing: 0.1 },
  { time: "14:00", execution: 0.25, network: 0.16, processing: 0.09 },
  { time: "14:30", execution: 0.23, network: 0.15, processing: 0.08 },
  { time: "15:00", execution: 0.2, network: 0.13, processing: 0.07 },
  { time: "15:30", execution: 0.18, network: 0.12, processing: 0.06 },
  { time: "16:00", execution: 0.15, network: 0.1, processing: 0.05 },
]

const strategyPerformance = [
  { name: "Mean Reversion", win: 68, sharpe: 2.1, drawdown: 3.2 },
  { name: "Momentum", win: 72, sharpe: 1.9, drawdown: 4.5 },
  { name: "Statistical Arbitrage", win: 75, sharpe: 2.3, drawdown: 2.8 },
  { name: "Market Making", win: 82, sharpe: 2.5, drawdown: 2.1 },
  { name: "News Sentiment", win: 65, sharpe: 1.7, drawdown: 5.2 },
]

export function AdvancedAiHft() {
  const [activeModel, setActiveModel] = useState("quantum")
  const [optimizationLevel, setOptimizationLevel] = useState(80)
  const [isAutoOptimizing, setIsAutoOptimizing] = useState(true)
  const [isTraining, setIsTraining] = useState(false)

  const startTraining = () => {
    setIsTraining(true)
    // Simulate training completion after 3 seconds
    setTimeout(() => setIsTraining(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Advanced AI HFT Platform</h2>
          <p className="text-muted-foreground">
            Quantum-enhanced neural networks for ultra-low latency trading
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 flex gap-1 items-center">
            <Cpu className="h-3 w-3" />
            <span>Quantum Mode</span>
          </Badge>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 flex gap-1 items-center">
            <Zap className="h-3 w-3" />
            <span>0.12ms Latency</span>
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="strategies">Strategies</TabsTrigger>
          <TabsTrigger value="optimization">AI Optimization</TabsTrigger>
          <TabsTrigger value="execution">Execution</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Strategies
                </CardTitle>
                <Rocket className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">
                  +2 from yesterday
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Average Latency
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0.12ms</div>
                <p className="text-xs text-muted-foreground">
                  -0.03ms from yesterday
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Sharpe Ratio
                </CardTitle>
                <LineChart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.4</div>
                <p className="text-xs text-muted-foreground">
                  +0.3 from yesterday
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>
                  Real-time alpha, beta, and Sharpe ratio
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ChartContainer
                  config={{
                    alpha: {
                      label: "Alpha",
                      color: "hsl(var(--chart-1))",
                    },
                    beta: {
                      label: "Beta",
                      color: "hsl(var(--chart-2))",
                    },
                    sharpe: {
                      label: "Sharpe",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="alpha"
                        stroke="var(--color-alpha)"
                        activeDot={{ r: 8 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="beta"
                        stroke="var(--color-beta)"
                      />
                      <Line
                        type="monotone"
                        dataKey="sharpe"
                        stroke="var(--color-sharpe)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
            
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Latency Breakdown</CardTitle>
                <CardDescription>
                  Execution, network, and processing latency
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ChartContainer
                  config={{
                    execution: {
                      label: "Execution",
                      color: "hsl(var(--chart-1))",
                    },
                    network: {
                      label: "Network",
                      color: "hsl(var(--chart-2))",
                    },
                    processing: {
                      label: "Processing",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={latencyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="execution"
                        stackId="1"
                        stroke="var(--color-execution)"
                        fill="var(--color-execution)"
                      />
                      <Area
                        type="monotone"
                        dataKey="network"
                        stackId="1"
                        stroke="var(--color-network)"
                        fill="var(--color-network)"
                      />
                      <Area
                        type="monotone"
                        dataKey="processing"
                        stackId="1"
                        stroke="var(--color-processing)"
                        fill="var(--color-processing)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Strategy Performance</CardTitle>
                <CardDescription>
                  Win rate, Sharpe ratio, and maximum drawdown
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ChartContainer
                  config={{
                    win: {
                      label: "Win Rate (%)",
                      color: "hsl(var(--chart-1))",
                    },
                    sharpe: {
                      label: "Sharpe Ratio",
                      color: "hsl(var(--chart-2))",
                    },
                    drawdown: {
                      label: "Max Drawdown (%)",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={strategyPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="win" fill="var(--color-win)" />
                      <Bar dataKey="sharpe" fill="var(--color-sharpe)" />
                      <Bar dataKey="drawdown" fill="var(--color-drawdown)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
            
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>AI System Status</CardTitle>
                <CardDescription>
                  Real-time monitoring of AI components
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <BrainCircuit className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Neural Network</span>
                      </div>
                      <span className="text-xs text-green-500">Optimal</span>
                    </div>
                    <Progress value={98} className="h-1" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Cpu className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Quantum Processing</span>
                      </div>
                      <span className="text-xs text-green-500">Active</span>
                    </div>
                    <Progress value={92} className="h-1" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Network className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Network Optimization</span>
                      </div>
                      <span className="text-xs text-green-500">Optimized</span>
                    </div>
                    <Progress value={95} className="h-1" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Database className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Data Processing</span>
                      </div>
                      <span className="text-xs text-amber-500">High Load</span>
                    </div>
                    <Progress value={87} className="h-1" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Security Layer</span>
                      </div>
                      <span className="text-xs text-green-500">Protected</span>
                    </div>
                    <Progress value={100} className="h-1" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="strategies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Strategy Management</CardTitle>
              <CardDescription>
                Configure and deploy quantum-enhanced trading strategies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="strategy-type">Strategy Type</Label>
                  <Select defaultValue="statistical">
                    <SelectTrigger id="strategy-type">
                      <SelectValue placeholder="Select strategy type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="statistical">Statistical Arbitrage</SelectItem>
                      <SelectItem value="mean-reversion">Mean Reversion</SelectItem>
                      <SelectItem value="momentum">Momentum</SelectItem>
                      <SelectItem value="market-making">Market Making</SelectItem>
                      <SelectItem value="sentiment">News Sentiment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="ai-model">AI Model</Label>
                  <Select 
                    value={activeModel}
                    onValueChange={setActiveModel}
                  >
                    <SelectTrigger id="ai-model">
                      <SelectValue placeholder="Select AI model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quantum">Quantum Neural Network</SelectItem>
                      <SelectItem value="transformer">Transformer XL</SelectItem>
                      <SelectItem value="reinforcement">Deep Reinforcement Learning</SelectItem>
                      <SelectItem value="bayesian">Bayesian Optimization</SelectItem>
                      <SelectItem value="ensemble">Ensemble Methods</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Optimization Level</Label>
                <div className="flex items-center space-x-2">
                  <Slider
                    value={[optimizationLevel]}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={(values) => setOptimizationLevel(values[0])}
                  />
                  <span className="w-12 text-center">{optimizationLevel}%</span>
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="risk-tolerance">Risk Tolerance</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger id="risk-tolerance">
                      <SelectValue placeholder="Select risk tolerance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="very-low">Very Low</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="very-high">Very High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="time-horizon">Time Horizon</Label>
                  <Select defaultValue="ultra">
                    <SelectTrigger id="time-horizon">
                      <SelectValue placeholder="Select time horizon" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ultra">Ultra High-Frequency (ns)</SelectItem>
                      <SelectItem value="high">High-Frequency (μs)</SelectItem>
                      <SelectItem value="medium">Medium-Frequency (ms)</SelectItem>
                      <SelectItem value="low">Low-Frequency (s)</SelectItem>
                      <SelectItem value="very-low">Very Low-Frequency (min)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="auto-optimize" 
                    checked={isAutoOptimizing}
                    onCheckedChange={setIsAutoOptimizing}
                  />
                  <Label htmlFor="auto-optimize">Auto-optimize with quantum computing</Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Automatically optimize strategy parameters using quantum algorithms
                </p>
              </div>
              
              <div className="space-y-2">
                <Label>Advanced Parameters</Label>
                <div className="rounded-md border p-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="lookback-period">Lookback Period</Label>
                      <Input id="lookback-period" type="number" defaultValue="500" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signal-threshold">Signal Threshold</Label>
                      <Input id="signal-threshold" type="number" defaultValue="1.5" step="0.1" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="position-size">Max Position Size (%)</Label>
                      <Input id="position-size" type="number" defaultValue="5" min="0" max="100" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="stop-loss">Stop Loss (%)</Label>
                      <Input id="stop-loss" type="number" defaultValue="2" step="0.1" min="0" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Reset to Default</Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Deploy Strategy</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Deploy AI Trading Strategy</DialogTitle>
                    <DialogDescription>
                      You are about to deploy a Quantum Neural Network strategy with the configured parameters. This will allocate computing resources and may incur costs.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="allocation" className="text-right">
                        Capital Allocation
                      </Label>
                      <Input
                        id="allocation"
                        defaultValue="$100,000"
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="markets" className="text-right">
                        Target Markets
                      </Label>
                      <Input
                        id="markets"
                        defaultValue="US Equities, Futures"
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Confirm Deployment</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="optimization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Model Optimization</CardTitle>
              <CardDescription>
                Train and optimize quantum-enhanced neural networks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="mb-2 block">Model Architecture</Label>
                  <Select defaultValue="quantum-lstm">
                    <SelectTrigger>
                      <SelectValue placeholder="Select model architecture" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quantum-lstm">Quantum-enhanced LSTM</SelectItem>
                      <SelectItem value="transformer">Transformer with Attention</SelectItem>
                      <SelectItem value="hybrid">Hybrid Classical-Quantum</SelectItem>
                      <SelectItem value="gan">Generative Adversarial Network</SelectItem>
                      <SelectItem value="ensemble">Ensemble of Models</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="mb-2 block">Training Dataset</Label>
                  <Select defaultValue="market-data">
                    <SelectTrigger>
                      <SelectValue placeholder="Select training dataset" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="market-data">Market Data (L1 & L2)</SelectItem>
                      <SelectItem value="order-flow">Order Flow Imbalance</SelectItem>
                      <SelectItem value="news">News & Social Sentiment</SelectItem>
                      <SelectItem value="alternative">Alternative Data</SelectItem>
                      <SelectItem value="synthetic">Synthetic Data</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Training Parameters</Label>
                <div className="rounded-md border p-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="learning-rate">Learning Rate</Label>
                      <Input id="learning-rate" type="number" defaultValue="0.001" step="0.0\
