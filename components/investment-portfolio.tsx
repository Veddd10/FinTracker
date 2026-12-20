"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCurrency } from "@/lib/currency-context"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Chart } from "@/components/ui/chart"
import { useAuth } from "@/lib/auth"
import { getAppDataPath, readJsonFile, writeJsonFile } from "@/lib/storage"
import { toast } from "@/components/ui/use-toast"
import { Plus, Trash2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"

// Define investment types
type InvestmentAsset = {
  id: string
  symbol: string
  name: string
  type: "stock" | "etf" | "crypto" | "bond" | "mutual_fund" | "other"
  shares: number
  purchasePrice: number
  currentPrice: number
  purchaseDate: string
  notes?: string
  userId: string
}

// Mock stock data (in a real app, this would come from an API)
const MOCK_STOCK_PRICES: Record<string, number> = {
  AAPL: 187.32,
  MSFT: 378.85,
  GOOGL: 142.17,
  AMZN: 153.42,
  META: 334.92,
  TSLA: 237.49,
  NVDA: 493.1,
  "BRK.B": 351.81,
  JPM: 146.37,
  JNJ: 158.88,
  V: 257.89,
  PG: 156.12,
  UNH: 515.76,
  HD: 345.23,
  BAC: 33.62,
  XOM: 114.94,
  DIS: 90.35,
  VZ: 40.23,
  KO: 59.67,
  PFE: 29.48,
  BTC: 43250.75,
  ETH: 2350.18,
  SPY: 456.78,
  QQQ: 387.45,
  VTI: 225.67,
  AGG: 98.23,
  VGT: 467.89,
  VYM: 112.34,
}

// Sample data
const portfolioData = [
  { name: "Jan", Stocks: 4000, Bonds: 2400, Cash: 1000 },
  { name: "Feb", Stocks: 4500, Bonds: 2200, Cash: 1100 },
  { name: "Mar", Stocks: 5000, Bonds: 2000, Cash: 1200 },
  { name: "Apr", Stocks: 4800, Bonds: 2100, Cash: 1300 },
  { name: "May", Stocks: 5200, Bonds: 2300, Cash: 1400 },
  { name: "Jun", Stocks: 5500, Bonds: 2400, Cash: 1500 },
]

const allocationData = [
  { name: "Stocks", value: 60 },
  { name: "Bonds", value: 30 },
  { name: "Cash", value: 10 },
]

export function InvestmentPortfolio() {
  const { user } = useAuth()
  const { formatCurrency } = useCurrency()
  const [investments, setInvestments] = useState<InvestmentAsset[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedInvestment, setSelectedInvestment] = useState<InvestmentAsset | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [timeRange, setTimeRange] = useState<"1m" | "3m" | "6m" | "1y" | "all">("all")
  const [timeframe, setTimeframe] = useState("6m")
  const [selectedAsset, setSelectedAsset] = useState<InvestmentAsset | null>(null)

  // Form state for adding/editing investments
  const [formData, setFormData] = useState({
    symbol: "",
    name: "",
    type: "stock" as InvestmentAsset["type"],
    shares: 0,
    purchasePrice: 0,
    currentPrice: 0,
    purchaseDate: new Date().toISOString().split("T")[0],
    notes: "",
  })

  // Portfolio metrics
  const [portfolioValue, setPortfolioValue] = useState(0)
  const [totalCost, setTotalCost] = useState(0)
  const [totalGain, setTotalGain] = useState(0)
  const [totalGainPercent, setTotalGainPercent] = useState(0)

  // Load investments when user changes
  useEffect(() => {
    if (user) {
      loadInvestments()
    } else {
      setInvestments([])
      setIsLoading(false)
    }
  }, [user])

  // Calculate portfolio metrics when investments change
  useEffect(() => {
    if (investments.length > 0) {
      const value = investments.reduce((sum, inv) => sum + inv.shares * inv.currentPrice, 0)
      const cost = investments.reduce((sum, inv) => sum + inv.shares * inv.purchasePrice, 0)
      const gain = value - cost
      const gainPercent = cost > 0 ? (gain / cost) * 100 : 0

      setPortfolioValue(value)
      setTotalCost(cost)
      setTotalGain(gain)
      setTotalGainPercent(gainPercent)
    } else {
      setPortfolioValue(0)
      setTotalCost(0)
      setTotalGain(0)
      setTotalGainPercent(0)
    }
  }, [investments])

  // Load investments from storage
  const loadInvestments = async () => {
    setIsLoading(true)
    try {
      let userInvestments: InvestmentAsset[] = []

      // Try to load from file system first
      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const investmentsPath = `${appDataPath}/data/investments/${user.id}.json`
          const fileInvestments = await readJsonFile(investmentsPath)
          if (fileInvestments) {
            userInvestments = fileInvestments
            console.log("Loaded investments from file system:", userInvestments)
          }
        }
      } catch (fsError) {
        console.error("Failed to read investments from file system:", fsError)
      }

      // If no investments found in file system, try localStorage
      if (userInvestments.length === 0) {
        const storageKey = `fintrack_investments_${user.id}`
        const storedInvestments = localStorage.getItem(storageKey)

        if (storedInvestments) {
          try {
            userInvestments = JSON.parse(storedInvestments)
            console.log("Loaded investments from localStorage:", userInvestments)
          } catch (parseError) {
            console.error("Failed to parse stored investments:", parseError)
          }
        }
      }

      setInvestments(userInvestments)
    } catch (error) {
      console.error("Error accessing storage:", error)
      setInvestments([])
    } finally {
      setIsLoading(false)
    }
  }

  // Save investments to storage
  const saveInvestments = async (updatedInvestments: InvestmentAsset[]) => {
    if (!user) return

    try {
      // Save to localStorage for backward compatibility
      const storageKey = `fintrack_investments_${user.id}`
      localStorage.setItem(storageKey, JSON.stringify(updatedInvestments))

      // Also save to file system if possible
      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const investmentsPath = `${appDataPath}/data/investments/${user.id}.json`
          await writeJsonFile(investmentsPath, updatedInvestments)
        }
      } catch (fsError) {
        console.error("Failed to save investments to file system:", fsError)
      }
    } catch (error) {
      console.error("Error saving investments:", error)
    }
  }

  // Add a new investment
  const addInvestment = async () => {
    if (!user) return

    try {
      // Validate form data
      if (!formData.symbol || !formData.name || formData.shares <= 0 || formData.purchasePrice <= 0) {
        toast({
          title: "Invalid input",
          description: "Please fill in all required fields with valid values.",
          variant: "destructive",
        })
        return
      }

      // Create new investment
      const newInvestment: InvestmentAsset = {
        id: `inv_${Date.now()}`,
        symbol: formData.symbol.toUpperCase(),
        name: formData.name,
        type: formData.type,
        shares: formData.shares,
        purchasePrice: formData.purchasePrice,
        currentPrice: formData.currentPrice || formData.purchasePrice,
        purchaseDate: formData.purchaseDate,
        notes: formData.notes,
        userId: user.id,
      }

      const updatedInvestments = [...investments, newInvestment]
      setInvestments(updatedInvestments)
      await saveInvestments(updatedInvestments)

      toast({
        title: "Investment added",
        description: `Added ${formData.shares} shares of ${formData.symbol}`,
      })

      // Reset form and close dialog
      setFormData({
        symbol: "",
        name: "",
        type: "stock",
        shares: 0,
        purchasePrice: 0,
        currentPrice: 0,
        purchaseDate: new Date().toISOString().split("T")[0],
        notes: "",
      })
      setIsAddDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add investment. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Update an existing investment
  const updateInvestment = async () => {
    if (!user || !selectedInvestment) return

    try {
      // Validate form data
      if (!formData.symbol || !formData.name || formData.shares <= 0 || formData.purchasePrice <= 0) {
        toast({
          title: "Invalid input",
          description: "Please fill in all required fields with valid values.",
          variant: "destructive",
        })
        return
      }

      // Update investment
      const updatedInvestments = investments.map((inv) =>
        inv.id === selectedInvestment.id
          ? {
              ...inv,
              symbol: formData.symbol.toUpperCase(),
              name: formData.name,
              type: formData.type,
              shares: formData.shares,
              purchasePrice: formData.purchasePrice,
              currentPrice: formData.currentPrice,
              purchaseDate: formData.purchaseDate,
              notes: formData.notes,
            }
          : inv,
      )

      setInvestments(updatedInvestments)
      await saveInvestments(updatedInvestments)

      toast({
        title: "Investment updated",
        description: `Updated ${formData.symbol} investment details`,
      })

      // Reset form and close dialog
      setSelectedInvestment(null)
      setIsEditDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update investment. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Delete an investment
  const deleteInvestment = async () => {
    if (!user || !selectedInvestment) return

    try {
      const updatedInvestments = investments.filter((inv) => inv.id !== selectedInvestment.id)
      setInvestments(updatedInvestments)
      await saveInvestments(updatedInvestments)

      toast({
        title: "Investment deleted",
        description: `Removed ${selectedInvestment.symbol} from your portfolio`,
      })

      // Reset selection and close dialog
      setSelectedInvestment(null)
      setIsDeleteDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete investment. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Refresh investment prices
  const refreshPrices = async () => {
    if (investments.length === 0) return

    setIsRefreshing(true)

    try {
      // In a real app, this would call a financial API
      // Here we're using mock data for demonstration
      const updatedInvestments = investments.map((inv) => {
        // Get price from mock data or generate a random change
        let newPrice = MOCK_STOCK_PRICES[inv.symbol]

        if (!newPrice) {
          // Generate a random price change (-5% to +5%)
          const changePercent = Math.random() * 10 - 5
          newPrice = inv.currentPrice * (1 + changePercent / 100)
        }

        return {
          ...inv,
          currentPrice: newPrice,
        }
      })

      setInvestments(updatedInvestments)
      await saveInvestments(updatedInvestments)

      toast({
        title: "Prices updated",
        description: "Investment prices have been refreshed",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to refresh prices. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsRefreshing(false)
    }
  }

  // Handle edit button click
  const handleEditClick = (investment: InvestmentAsset) => {
    setSelectedInvestment(investment)
    setFormData({
      symbol: investment.symbol,
      name: investment.name,
      type: investment.type,
      shares: investment.shares,
      purchasePrice: investment.purchasePrice,
      currentPrice: investment.currentPrice,
      purchaseDate: investment.purchaseDate,
      notes: investment.notes || "",
    })
    setIsEditDialogOpen(true)
  }

  // Handle delete button click
  const handleDeleteClick = (investment: InvestmentAsset) => {
    setSelectedInvestment(investment)
    setIsDeleteDialogOpen(true)
  }

  // Handle symbol lookup
  const handleSymbolLookup = () => {
    const symbol = formData.symbol.toUpperCase()

    if (symbol && MOCK_STOCK_PRICES[symbol]) {
      // In a real app, this would call a financial API
      const price = MOCK_STOCK_PRICES[symbol]

      setFormData({
        ...formData,
        currentPrice: price,
        name: getStockName(symbol) || formData.name,
      })

      toast({
        title: "Symbol found",
        description: `Current price: ${formatCurrency(price)}`,
      })
    } else {
      toast({
        title: "Symbol not found",
        description: "Please enter a valid stock symbol",
        variant: "destructive",
      })
    }
  }

  // Helper function to get stock name from symbol
  const getStockName = (symbol: string): string => {
    const stockNames: Record<string, string> = {
      AAPL: "Apple Inc.",
      MSFT: "Microsoft Corporation",
      GOOGL: "Alphabet Inc.",
      AMZN: "Amazon.com, Inc.",
      META: "Meta Platforms, Inc.",
      TSLA: "Tesla, Inc.",
      NVDA: "NVIDIA Corporation",
      "BRK.B": "Berkshire Hathaway Inc.",
      JPM: "JPMorgan Chase & Co.",
      JNJ: "Johnson & Johnson",
      V: "Visa Inc.",
      PG: "Procter & Gamble Co.",
      UNH: "UnitedHealth Group Inc.",
      HD: "Home Depot Inc.",
      BAC: "Bank of America Corp.",
      XOM: "Exxon Mobil Corporation",
      DIS: "Walt Disney Co.",
      VZ: "Verizon Communications Inc.",
      KO: "Coca-Cola Co.",
      PFE: "Pfizer Inc.",
      BTC: "Bitcoin",
      ETH: "Ethereum",
      SPY: "SPDR S&P 500 ETF Trust",
      QQQ: "Invesco QQQ Trust",
      VTI: "Vanguard Total Stock Market ETF",
      AGG: "iShares Core U.S. Aggregate Bond ETF",
      VGT: "Vanguard Information Technology ETF",
      VYM: "Vanguard High Dividend Yield ETF",
    }

    return stockNames[symbol] || ""
  }

  // Prepare data for asset allocation chart
  const assetAllocationData = investments.reduce(
    (acc, inv) => {
      const value = inv.shares * inv.currentPrice
      const existingType = acc.find((item) => item.name === inv.type)

      if (existingType) {
        existingType.value += value
      } else {
        acc.push({
          name: inv.type,
          value,
        })
      }

      return acc
    },
    [] as Array<{ name: string; value: number }>,
  )

  // Prepare data for performance chart
  const performanceData = investments
    .map((inv) => {
      const costBasis = inv.shares * inv.purchasePrice
      const currentValue = inv.shares * inv.currentPrice
      const gainLoss = currentValue - costBasis
      const gainLossPercent = (gainLoss / costBasis) * 100

      return {
        name: inv.symbol,
        value: gainLossPercent,
      }
    })
    .sort((a, b) => b.value - a.value)

  // Format asset type for display
  const formatAssetType = (type: InvestmentAsset["type"]): string => {
    switch (type) {
      case "stock":
        return "Stock"
      case "etf":
        return "ETF"
      case "crypto":
        return "Cryptocurrency"
      case "bond":
        return "Bond"
      case "mutual_fund":
        return "Mutual Fund"
      case "other":
        return "Other"
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Portfolio Performance</CardTitle>
            <CardDescription>Track your investment performance over time</CardDescription>
          </div>
          <Select value={timeframe} onValueChange={(value) => setTimeframe(value)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">1 Month</SelectItem>
              <SelectItem value="3m">3 Months</SelectItem>
              <SelectItem value="6m">6 Months</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
              <SelectItem value="5y">5 Years</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <Chart
              type="line"
              data={portfolioData}
              index="name"
              categories={["Stocks", "Bonds", "Cash"]}
              colors={["#2563eb", "#16a34a", "#d97706"]}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Asset Allocation</CardTitle>
          <CardDescription>Current distribution of your assets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <Chart
              type="pie"
              data={allocationData}
              index="name"
              categories={["value"]}
              colors={["#2563eb", "#16a34a", "#d97706"]}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="col-span-2">
        <CardHeader>
          <CardTitle>Holdings</CardTitle>
          <CardDescription>Your current investment holdings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-4 font-medium">
              <div>Asset</div>
              <div>Value</div>
              <div>Allocation</div>
              <div>Performance</div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <div className="font-medium">AAPL</div>
              <div>$10,250</div>
              <div>15.2%</div>
              <div>
                <Badge variant="success">+12.4%</Badge>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <div className="font-medium">MSFT</div>
              <div>$8,750</div>
              <div>13.0%</div>
              <div>
                <Badge variant="success">+8.7%</Badge>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <div className="font-medium">GOOGL</div>
              <div>$7,500</div>
              <div>11.1%</div>
              <div>
                <Badge variant="success">+5.2%</Badge>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <div className="font-medium">AMZN</div>
              <div>$6,800</div>
              <div>10.1%</div>
              <div>
                <Badge variant="warning">-2.1%</Badge>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <div className="font-medium">US Treasury</div>
              <div>$15,000</div>
              <div>22.3%</div>
              <div>
                <Badge variant="info">+3.1%</Badge>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (selectedAsset) {
                setIsDeleteDialogOpen(true)
              } else {
                toast({
                  title: "No asset selected",
                  description: "Please select an asset to delete",
                  variant: "destructive",
                })
              }
            }}
            disabled={!selectedAsset}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Remove
          </Button>
          <Button size="sm" onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
          <CardDescription>Overall portfolio metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Value</span>
              <span className="font-medium">$67,300</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">YTD Return</span>
              <span className="font-medium text-green-600">+8.4%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">1Y Return</span>
              <span className="font-medium text-green-600">+12.7%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">3Y Return</span>
              <span className="font-medium text-green-600">+34.2%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Dividend Yield</span>
              <span className="font-medium">2.1%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Risk Level</span>
              <span className="font-medium">Moderate</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Investment Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add Investment</DialogTitle>
            <DialogDescription>Add a new investment to your portfolio. Enter the details below.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="symbol" className="text-right">
                Symbol
              </Label>
              <div className="col-span-3 flex gap-2">
                <Input
                  id="symbol"
                  value={formData.symbol}
                  onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                  placeholder="e.g., AAPL"
                  className="flex-1"
                />
                <Button type="button" variant="outline" onClick={handleSymbolLookup}>
                  Lookup
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Apple Inc."
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="type" className="text-right">
                Type
              </Label>
              <Select
                value={formData.type}
                onValueChange={(value: InvestmentAsset["type"]) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger id="type" className="col-span-3">
                  <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stock">Stock</SelectItem>
                  <SelectItem value="etf">ETF</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                  <SelectItem value="bond">Bond</SelectItem>
                  <SelectItem value="mutual_fund">Mutual Fund</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="shares" className="text-right">
                Shares
              </Label>
              <Input
                id="shares"
                type="number"
                step="0.0001"
                min="0"
                value={formData.shares || ""}
                onChange={(e) => setFormData({ ...formData, shares: Number(e.target.value) })}
                placeholder="0.00"
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="purchasePrice" className="text-right">
                Purchase Price
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">$</span>
                <Input
                  id="purchasePrice"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.purchasePrice || ""}
                  onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="currentPrice" className="text-right">
                Current Price
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">$</span>
                <Input
                  id="currentPrice"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.currentPrice || ""}
                  onChange={(e) => setFormData({ ...formData, currentPrice: Number(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="purchaseDate" className="text-right">
                Purchase Date
              </Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="notes" className="text-right">
                Notes
              </Label>
              <Input
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Optional notes"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={addInvestment}>Add Investment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Investment Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Investment</DialogTitle>
            <DialogDescription>Update the details of your investment.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-symbol" className="text-right">
                Symbol
              </Label>
              <div className="col-span-3 flex gap-2">
                <Input
                  id="edit-symbol"
                  value={formData.symbol}
                  onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                  placeholder="e.g., AAPL"
                  className="flex-1"
                />
                <Button type="button" variant="outline" onClick={handleSymbolLookup}>
                  Lookup
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-name" className="text-right">
                Name
              </Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Apple Inc."
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-type" className="text-right">
                Type
              </Label>
              <Select
                value={formData.type}
                onValueChange={(value: InvestmentAsset["type"]) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger id="edit-type" className="col-span-3">
                  <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stock">Stock</SelectItem>
                  <SelectItem value="etf">ETF</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                  <SelectItem value="bond">Bond</SelectItem>
                  <SelectItem value="mutual_fund">Mutual Fund</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-shares" className="text-right">
                Shares
              </Label>
              <Input
                id="edit-shares"
                type="number"
                step="0.0001"
                min="0"
                value={formData.shares || ""}
                onChange={(e) => setFormData({ ...formData, shares: Number(e.target.value) })}
                placeholder="0.00"
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-purchasePrice" className="text-right">
                Purchase Price
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">$</span>
                <Input
                  id="edit-purchasePrice"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.purchasePrice || ""}
                  onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-currentPrice" className="text-right">
                Current Price
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">$</span>
                <Input
                  id="edit-currentPrice"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.currentPrice || ""}
                  onChange={(e) => setFormData({ ...formData, currentPrice: Number(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-purchaseDate" className="text-right">
                Purchase Date
              </Label>
              <Input
                id="edit-purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-notes" className="text-right">
                Notes
              </Label>
              <Input
                id="edit-notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Optional notes"
                className="col-span-3"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={updateInvestment}>Update Investment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the investment {selectedInvestment?.symbol} - {selectedInvestment?.name} from
              your portfolio. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={deleteInvestment} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
