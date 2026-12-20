"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, Filter, TrendingUp, TrendingDown, Star, BarChart3 } from "lucide-react"

interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  marketCap: number
  pe: number
  pb: number
  dividend: number
  sector: string
  rating: number
}

interface MutualFund {
  name: string
  category: string
  nav: number
  returns1Y: number
  returns3Y: number
  returns5Y: number
  expense: number
  aum: number
  rating: number
}

interface ScreenerFilters {
  minPrice: string
  maxPrice: string
  minPE: string
  maxPE: string
  minMarketCap: string
  sector: string
  minRating: string
}

export function FinanceScreener() {
  const [activeTab, setActiveTab] = useState("stocks")
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<ScreenerFilters>({
    minPrice: "",
    maxPrice: "",
    minPE: "",
    maxPE: "",
    minMarketCap: "",
    sector: "All Sectors",
    minRating: "",
  })
  const [stocks, setStocks] = useState<Stock[]>([])
  const [mutualFunds, setMutualFunds] = useState<MutualFund[]>([])
  const [filteredStocks, setFilteredStocks] = useState<Stock[]>([])
  const [filteredMutualFunds, setFilteredMutualFunds] = useState<MutualFund[]>([])

  // Mock data
  const mockStocks: Stock[] = [
    {
      symbol: "RELIANCE",
      name: "Reliance Industries Ltd",
      price: 2456.75,
      change: 23.45,
      changePercent: 0.96,
      marketCap: 1658000,
      pe: 24.5,
      pb: 1.8,
      dividend: 2.1,
      sector: "Oil & Gas",
      rating: 4.2,
    },
    {
      symbol: "TCS",
      name: "Tata Consultancy Services",
      price: 3789.2,
      change: -45.3,
      changePercent: -1.18,
      marketCap: 1385000,
      pe: 28.7,
      pb: 12.4,
      dividend: 1.8,
      sector: "IT",
      rating: 4.5,
    },
    {
      symbol: "HDFCBANK",
      name: "HDFC Bank Ltd",
      price: 1654.85,
      change: 12.75,
      changePercent: 0.78,
      marketCap: 1245000,
      pe: 18.9,
      pb: 2.1,
      dividend: 1.5,
      sector: "Banking",
      rating: 4.3,
    },
    {
      symbol: "INFY",
      name: "Infosys Ltd",
      price: 1456.3,
      change: 18.9,
      changePercent: 1.31,
      marketCap: 615000,
      pe: 25.6,
      pb: 8.7,
      dividend: 2.5,
      sector: "IT",
      rating: 4.1,
    },
    {
      symbol: "ICICIBANK",
      name: "ICICI Bank Ltd",
      price: 987.45,
      change: -8.25,
      changePercent: -0.83,
      marketCap: 695000,
      pe: 16.2,
      pb: 2.8,
      dividend: 1.2,
      sector: "Banking",
      rating: 4.0,
    },
  ]

  const mockMutualFunds: MutualFund[] = [
    {
      name: "SBI Bluechip Fund",
      category: "Large Cap",
      nav: 65.45,
      returns1Y: 18.5,
      returns3Y: 15.2,
      returns5Y: 12.8,
      expense: 0.65,
      aum: 25000,
      rating: 4.5,
    },
    {
      name: "HDFC Mid-Cap Opportunities Fund",
      category: "Mid Cap",
      nav: 89.75,
      returns1Y: 22.3,
      returns3Y: 18.7,
      returns5Y: 16.4,
      expense: 1.25,
      aum: 18500,
      rating: 4.2,
    },
    {
      name: "Axis Small Cap Fund",
      category: "Small Cap",
      nav: 45.2,
      returns1Y: 28.9,
      returns3Y: 21.5,
      returns5Y: 19.2,
      expense: 1.85,
      aum: 8900,
      rating: 4.0,
    },
    {
      name: "Mirae Asset Large Cap Fund",
      category: "Large Cap",
      nav: 78.9,
      returns1Y: 16.8,
      returns3Y: 14.5,
      returns5Y: 11.9,
      expense: 0.52,
      aum: 32000,
      rating: 4.3,
    },
  ]

  useEffect(() => {
    setStocks(mockStocks)
    setMutualFunds(mockMutualFunds)
    setFilteredStocks(mockStocks)
    setFilteredMutualFunds(mockMutualFunds)
  }, [])

  const applyFilters = () => {
    const filtered = stocks.filter((stock) => {
      const matchesSearch =
        stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesPrice =
        (!filters.minPrice || stock.price >= Number(filters.minPrice)) &&
        (!filters.maxPrice || stock.price <= Number(filters.maxPrice))

      const matchesPE =
        (!filters.minPE || stock.pe >= Number(filters.minPE)) && (!filters.maxPE || stock.pe <= Number(filters.maxPE))

      const matchesMarketCap = !filters.minMarketCap || stock.marketCap >= Number(filters.minMarketCap)

      const matchesSector = !filters.sector || stock.sector === filters.sector

      const matchesRating = !filters.minRating || stock.rating >= Number(filters.minRating)

      return matchesSearch && matchesPrice && matchesPE && matchesMarketCap && matchesSector && matchesRating
    })

    setFilteredStocks(filtered)

    // Filter mutual funds
    const filteredMF = mutualFunds.filter((fund) => {
      const matchesSearch = fund.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRating = !filters.minRating || fund.rating >= Number(filters.minRating)
      return matchesSearch && matchesRating
    })

    setFilteredMutualFunds(filteredMF)
  }

  useEffect(() => {
    applyFilters()
  }, [searchTerm, filters, stocks, mutualFunds])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount)
  }

  const formatMarketCap = (amount: number) => {
    return `₹${(amount / 1000).toFixed(0)}K Cr`
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <BarChart3 className="h-6 w-6" />
        <h1 className="text-3xl font-bold">Finance Screener</h1>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="search">Search Stocks/Funds</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by name or symbol..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div>
              <Label htmlFor="minPrice">Min Price</Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="maxPrice">Max Price</Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="minPE">Min P/E</Label>
              <Input
                id="minPE"
                type="number"
                placeholder="Min P/E"
                value={filters.minPE}
                onChange={(e) => setFilters({ ...filters, minPE: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="maxPE">Max P/E</Label>
              <Input
                id="maxPE"
                type="number"
                placeholder="Max P/E"
                value={filters.maxPE}
                onChange={(e) => setFilters({ ...filters, maxPE: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="sector">Sector</Label>
              <Select value={filters.sector} onValueChange={(value) => setFilters({ ...filters, sector: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="All Sectors" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Sectors">All Sectors</SelectItem>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="Banking">Banking</SelectItem>
                  <SelectItem value="Oil & Gas">Oil & Gas</SelectItem>
                  <SelectItem value="Pharma">Pharma</SelectItem>
                  <SelectItem value="Auto">Auto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="minRating">Min Rating</Label>
              <Select value={filters.minRating} onValueChange={(value) => setFilters({ ...filters, minRating: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Any Rating" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Any Rating</SelectItem>
                  <SelectItem value="3">3+ Stars</SelectItem>
                  <SelectItem value="4">4+ Stars</SelectItem>
                  <SelectItem value="4.5">4.5+ Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="stocks">Stocks ({filteredStocks.length})</TabsTrigger>
          <TabsTrigger value="mutual-funds">Mutual Funds ({filteredMutualFunds.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="stocks">
          <Card>
            <CardHeader>
              <CardTitle>Stock Screener Results</CardTitle>
              <CardDescription>Filtered stocks based on your criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Stock</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Change</TableHead>
                      <TableHead>Market Cap</TableHead>
                      <TableHead>P/E</TableHead>
                      <TableHead>P/B</TableHead>
                      <TableHead>Dividend %</TableHead>
                      <TableHead>Rating</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStocks.map((stock) => (
                      <TableRow key={stock.symbol}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{stock.symbol}</div>
                            <div className="text-sm text-muted-foreground">{stock.name}</div>
                            <Badge variant="outline" className="mt-1">
                              {stock.sector}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{formatCurrency(stock.price)}</TableCell>
                        <TableCell>
                          <div className={`flex items-center ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                            {stock.change >= 0 ? (
                              <TrendingUp className="mr-1 h-4 w-4" />
                            ) : (
                              <TrendingDown className="mr-1 h-4 w-4" />
                            )}
                            {stock.change >= 0 ? "+" : ""}
                            {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                          </div>
                        </TableCell>
                        <TableCell>{formatMarketCap(stock.marketCap)}</TableCell>
                        <TableCell>{stock.pe.toFixed(1)}</TableCell>
                        <TableCell>{stock.pb.toFixed(1)}</TableCell>
                        <TableCell>{stock.dividend.toFixed(1)}%</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {renderStars(stock.rating)}
                            <span className="ml-2 text-sm">{stock.rating.toFixed(1)}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mutual-funds">
          <Card>
            <CardHeader>
              <CardTitle>Mutual Fund Screener Results</CardTitle>
              <CardDescription>Filtered mutual funds based on your criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fund Name</TableHead>
                      <TableHead>NAV</TableHead>
                      <TableHead>1Y Return</TableHead>
                      <TableHead>3Y Return</TableHead>
                      <TableHead>5Y Return</TableHead>
                      <TableHead>Expense Ratio</TableHead>
                      <TableHead>AUM</TableHead>
                      <TableHead>Rating</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMutualFunds.map((fund, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{fund.name}</div>
                            <Badge variant="outline" className="mt-1">
                              {fund.category}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">₹{fund.nav.toFixed(2)}</TableCell>
                        <TableCell className="text-green-600">{fund.returns1Y.toFixed(1)}%</TableCell>
                        <TableCell className="text-green-600">{fund.returns3Y.toFixed(1)}%</TableCell>
                        <TableCell className="text-green-600">{fund.returns5Y.toFixed(1)}%</TableCell>
                        <TableCell>{fund.expense.toFixed(2)}%</TableCell>
                        <TableCell>₹{fund.aum.toLocaleString()} Cr</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {renderStars(fund.rating)}
                            <span className="ml-2 text-sm">{fund.rating.toFixed(1)}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
