"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RefreshCw } from "lucide-react"

// Sample data for portfolio optimization
const SAMPLE_ASSETS = [
  { id: "asset_1", name: "US Large Cap Equities", ticker: "SPY", currentWeight: 0.25, optimizedWeight: 0.2 },
  { id: "asset_2", name: "US Small Cap Equities", ticker: "IWM", currentWeight: 0.15, optimizedWeight: 0.1 },
  { id: "asset_3", name: "International Developed Equities", ticker: "EFA", currentWeight: 0.1, optimizedWeight: 0.15 },
  { id: "asset_4", name: "Emerging Markets Equities", ticker: "EEM", currentWeight: 0.05, optimizedWeight: 0.1 },
  { id: "asset_5", name: "US Aggregate Bonds", ticker: "AGG", currentWeight: 0.2, optimizedWeight: 0.15 },
  { id: "asset_6", name: "US Treasury Bonds", ticker: "IEF", currentWeight: 0.15, optimizedWeight: 0.1 },
  { id: "asset_7", name: "Corporate Bonds", ticker: "LQD", currentWeight: 0.05, optimizedWeight: 0.1 },
  { id: "asset_8", name: "Real Estate", ticker: "VNQ", currentWeight: 0.05, optimizedWeight: 0.1 },
]

const OPTIMIZATION_RESULTS = {
  currentPortfolio: {
    expectedReturn: 0.085,
    risk: 0.125,
    sharpeRatio: 0.68,
  },
  optimizedPortfolio: {
    expectedReturn: 0.095,
    risk: 0.115,
    sharpeRatio: 0.83,
  },
}

export function PortfolioOptimization() {
  const [assets, setAssets] = useState(SAMPLE_ASSETS)
  const [results, setResults] = useState(OPTIMIZATION_RESULTS)
  const [riskTolerance, setRiskTolerance] = useState(50)
  const [optimizationMethod, setOptimizationMethod] = useState("meanVariance")

  const handleOptimize = () => {
    // Simulate optimization by slightly adjusting the weights
    const updatedAssets = assets.map((asset) => ({
      ...asset,
      optimizedWeight: Math.max(0.05, asset.optimizedWeight + (Math.random() - 0.5) * 0.05),
    }))

    // Normalize weights to sum to 1
    const totalWeight = updatedAssets.reduce((sum, asset) => sum + asset.optimizedWeight, 0)
    const normalizedAssets = updatedAssets.map((asset) => ({
      ...asset,
      optimizedWeight: asset.optimizedWeight / totalWeight,
    }))

    setAssets(normalizedAssets)

    // Update results
    setResults({
      ...results,
      optimizedPortfolio: {
        expectedReturn: results.optimizedPortfolio.expectedReturn + (Math.random() - 0.5) * 0.01,
        risk: results.optimizedPortfolio.risk + (Math.random() - 0.5) * 0.01,
        sharpeRatio: results.optimizedPortfolio.sharpeRatio + (Math.random() - 0.5) * 0.05,
      },
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Optimization</CardTitle>
          <CardDescription>
            Optimize your portfolio allocation to maximize returns for your risk tolerance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="optimizer" className="space-y-4" storageKey="portfolio-optimization-tabs">
            <TabsList>
              <TabsTrigger value="optimizer">Optimizer</TabsTrigger>
              <TabsTrigger value="efficient-frontier">Efficient Frontier</TabsTrigger>
              <TabsTrigger value="constraints">Constraints</TabsTrigger>
            </TabsList>

            <TabsContent value="optimizer" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Optimization Method</Label>
                    <select
                      className="w-full rounded-md border border-input bg-background px-3 py-2"
                      value={optimizationMethod}
                      onChange={(e) => setOptimizationMethod(e.target.value)}
                    >
                      <option value="meanVariance">Mean-Variance Optimization</option>
                      <option value="blackLitterman">Black-Litterman Model</option>
                      <option value="riskParity">Risk Parity</option>
                      <option value="minVariance">Minimum Variance</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Risk Tolerance</Label>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm">Conservative</span>
                      <Slider
                        value={[riskTolerance]}
                        min={0}
                        max={100}
                        step={1}
                        onValueChange={(value) => setRiskTolerance(value[0])}
                        className="flex-1"
                      />
                      <span className="text-sm">Aggressive</span>
                    </div>
                  </div>

                  <Button onClick={handleOptimize} className="w-full">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Run Optimization
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="rounded-md border p-4">
                    <h3 className="text-sm font-medium mb-2">Optimization Results</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Expected Return</div>
                        <div className="text-lg font-bold">
                          {(results.optimizedPortfolio.expectedReturn * 100).toFixed(1)}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          vs {(results.currentPortfolio.expectedReturn * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Risk (Volatility)</div>
                        <div className="text-lg font-bold">{(results.optimizedPortfolio.risk * 100).toFixed(1)}%</div>
                        <div className="text-xs text-muted-foreground">
                          vs {(results.currentPortfolio.risk * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Sharpe Ratio</div>
                        <div className="text-lg font-bold">{results.optimizedPortfolio.sharpeRatio.toFixed(2)}</div>
                        <div className="text-xs text-muted-foreground">
                          vs {results.currentPortfolio.sharpeRatio.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-[200px] w-full rounded-md border p-4">
                    <div className="text-sm font-semibold mb-4">Efficient Frontier</div>
                    <div className="flex h-[140px] items-center justify-center">
                      <div className="text-center text-sm text-muted-foreground">
                        [Efficient Frontier Chart Placeholder]
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset</TableHead>
                      <TableHead>Ticker</TableHead>
                      <TableHead className="text-right">Current Weight</TableHead>
                      <TableHead className="text-right">Optimized Weight</TableHead>
                      <TableHead className="text-right">Change</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assets.map((asset) => (
                      <TableRow key={asset.id}>
                        <TableCell className="font-medium">{asset.name}</TableCell>
                        <TableCell>{asset.ticker}</TableCell>
                        <TableCell className="text-right">{(asset.currentWeight * 100).toFixed(1)}%</TableCell>
                        <TableCell className="text-right">{(asset.optimizedWeight * 100).toFixed(1)}%</TableCell>
                        <TableCell className="text-right">
                          <span
                            className={
                              asset.optimizedWeight > asset.currentWeight
                                ? "text-green-500"
                                : asset.optimizedWeight < asset.currentWeight
                                  ? "text-red-500"
                                  : ""
                            }
                          >
                            {((asset.optimizedWeight - asset.currentWeight) * 100).toFixed(1)}%
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="efficient-frontier" className="space-y-4">
              <div className="h-[400px] w-full rounded-md border p-4">
                <div className="text-sm font-semibold mb-4">Efficient Frontier</div>
                <div className="flex h-[340px] items-center justify-center">
                  <div className="text-center text-sm text-muted-foreground">
                    [Detailed Efficient Frontier Chart Placeholder]
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Maximum Sharpe Ratio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0.83</div>
                    <p className="text-xs text-muted-foreground">Expected Return: 9.5%, Risk: 11.5%</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Minimum Variance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0.65</div>
                    <p className="text-xs text-muted-foreground">Expected Return: 6.5%, Risk: 10.0%</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Maximum Return</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0.72</div>
                    <p className="text-xs text-muted-foreground">Expected Return: 12.0%, Risk: 16.7%</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="constraints" className="space-y-4">
              <div className="rounded-md border p-4">
                <h3 className="text-sm font-medium mb-4">Portfolio Constraints</h3>

                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Minimum Asset Weight</Label>
                      <Input type="number" placeholder="0.05" min="0" max="1" step="0.01" defaultValue="0.05" />
                    </div>
                    <div className="space-y-2">
                      <Label>Maximum Asset Weight</Label>
                      <Input type="number" placeholder="0.30" min="0" max="1" step="0.01" defaultValue="0.30" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Asset Class Constraints</Label>
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Asset Class</TableHead>
                            <TableHead className="text-right">Min Weight</TableHead>
                            <TableHead className="text-right">Max Weight</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>Equities</TableCell>
                            <TableCell className="text-right">
                              <Input
                                type="number"
                                className="w-20 h-8 inline-block"
                                min="0"
                                max="1"
                                step="0.05"
                                defaultValue="0.40"
                              />
                            </TableCell>
                            <TableCell className="text-right">
                              <Input
                                type="number"
                                className="w-20 h-8 inline-block"
                                min="0"
                                max="1"
                                step="0.05"
                                defaultValue="0.70"
                              />
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Fixed Income</TableCell>
                            <TableCell className="text-right">
                              <Input
                                type="number"
                                className="w-20 h-8 inline-block"
                                min="0"
                                max="1"
                                step="0.05"
                                defaultValue="0.20"
                              />
                            </TableCell>
                            <TableCell className="text-right">
                              <Input
                                type="number"
                                className="w-20 h-8 inline-block"
                                min="0"
                                max="1"
                                step="0.05"
                                defaultValue="0.50"
                              />
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Alternatives</TableCell>
                            <TableCell className="text-right">
                              <Input
                                type="number"
                                className="w-20 h-8 inline-block"
                                min="0"
                                max="1"
                                step="0.05"
                                defaultValue="0.05"
                              />
                            </TableCell>
                            <TableCell className="text-right">
                              <Input
                                type="number"
                                className="w-20 h-8 inline-block"
                                min="0"
                                max="1"
                                step="0.05"
                                defaultValue="0.15"
                              />
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  <Button className="w-full">Apply Constraints</Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
