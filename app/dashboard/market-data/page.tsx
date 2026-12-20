"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function MarketDataPage() {
  // Sample market data
  const marketData = [
    { symbol: "AAPL", last: 182.63, change: 1.25, changePercent: 0.69, volume: 52436789, bid: 182.62, ask: 182.64 },
    { symbol: "MSFT", last: 337.22, change: 2.87, changePercent: 0.86, volume: 18765432, bid: 337.2, ask: 337.24 },
    { symbol: "GOOGL", last: 131.86, change: -0.54, changePercent: -0.41, volume: 12345678, bid: 131.85, ask: 131.87 },
    { symbol: "AMZN", last: 127.74, change: 0.92, changePercent: 0.73, volume: 23456789, bid: 127.73, ask: 127.75 },
    { symbol: "META", last: 326.49, change: 3.21, changePercent: 0.99, volume: 15678901, bid: 326.48, ask: 326.5 },
    { symbol: "TSLA", last: 237.01, change: -1.85, changePercent: -0.77, volume: 34567890, bid: 237.0, ask: 237.02 },
    { symbol: "NVDA", last: 437.53, change: 5.67, changePercent: 1.31, volume: 45678901, bid: 437.52, ask: 437.54 },
    { symbol: "JPM", last: 153.22, change: 0.45, changePercent: 0.29, volume: 8765432, bid: 153.21, ask: 153.23 },
    { symbol: "V", last: 235.41, change: 1.12, changePercent: 0.48, volume: 7654321, bid: 235.4, ask: 235.42 },
  ]

  return (
    <DashboardShell>
      <DashboardHeader heading="Market Data" text="Real-time market data and quotes" />

      <Tabs defaultValue="quotes" className="space-y-4">
        <TabsList>
          <TabsTrigger value="quotes">Quotes</TabsTrigger>
          <TabsTrigger value="charts">Charts</TabsTrigger>
          <TabsTrigger value="news">News</TabsTrigger>
          <TabsTrigger value="screener">Screener</TabsTrigger>
        </TabsList>

        <TabsContent value="quotes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Market Quotes</CardTitle>
              <CardDescription>Real-time stock quotes and market data</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Symbol</TableHead>
                    <TableHead>Last</TableHead>
                    <TableHead>Change</TableHead>
                    <TableHead className="hidden md:table-cell">Volume</TableHead>
                    <TableHead className="hidden lg:table-cell">Bid</TableHead>
                    <TableHead className="hidden lg:table-cell">Ask</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {marketData.map((stock) => (
                    <TableRow key={stock.symbol}>
                      <TableCell className="font-medium">{stock.symbol}</TableCell>
                      <TableCell>${stock.last.toFixed(2)}</TableCell>
                      <TableCell>
                        <span className={stock.change >= 0 ? "text-green-500" : "text-red-500"}>
                          {stock.change >= 0 ? "+" : ""}
                          {stock.change.toFixed(2)} ({stock.change >= 0 ? "+" : ""}
                          {stock.changePercent.toFixed(2)}%)
                        </span>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{(stock.volume / 1000000).toFixed(2)}M</TableCell>
                      <TableCell className="hidden lg:table-cell">${stock.bid.toFixed(2)}</TableCell>
                      <TableCell className="hidden lg:table-cell">${stock.ask.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>S&P 500</CardTitle>
                <CardDescription>Index</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4,783.45</div>
                <div className="text-sm text-green-500">+12.37 (+0.26%)</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Nasdaq</CardTitle>
                <CardDescription>Index</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">16,742.39</div>
                <div className="text-sm text-green-500">+87.36 (+0.53%)</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Dow Jones</CardTitle>
                <CardDescription>Index</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">37,986.40</div>
                <div className="text-sm text-red-500">-32.17 (-0.08%)</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Russell 2000</CardTitle>
                <CardDescription>Index</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,042.51</div>
                <div className="text-sm text-green-500">+8.74 (+0.43%)</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="charts">
          <Card>
            <CardHeader>
              <CardTitle>Market Charts</CardTitle>
              <CardDescription>Interactive price charts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[500px]">
                <p className="text-muted-foreground">Interactive charts will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="news">
          <Card>
            <CardHeader>
              <CardTitle>Market News</CardTitle>
              <CardDescription>Latest financial news and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[500px]">
                <p className="text-muted-foreground">Market news will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="screener">
          <Card>
            <CardHeader>
              <CardTitle>Stock Screener</CardTitle>
              <CardDescription>Find stocks based on custom criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[500px]">
                <p className="text-muted-foreground">Stock screener will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
