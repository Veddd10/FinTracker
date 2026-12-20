// Types for GST transaction data
export interface GSTTransaction {
  id: string
  date: string
  type: "sales" | "purchase"
  invoiceNo: string
  partyName: string
  partyGSTIN: string
  hsnCode: string
  taxableValue: number
  cgst: number
  sgst: number
  igst: number
  total: number
  category: string
  isITCEligible?: boolean
}

// Types for GST summary data
export interface GSTSummary {
  totalSales: number
  totalPurchases: number
  totalOutputGST: number
  totalInputGST: number
  netGSTPayable: number
  itcUtilizationRate: number
}

// Types for GST category breakdown
export interface CategoryBreakdown {
  category: string
  salesAmount: number
  salesGST: number
  purchaseAmount: number
  purchaseGST: number
}

// Types for HSN code breakdown
export interface HSNBreakdown {
  hsnCode: string
  description: string
  salesAmount: number
  salesGST: number
  purchaseAmount: number
  purchaseGST: number
}

// Types for monthly trend data
export interface MonthlyTrend {
  month: string
  outputGST: number
  inputGST: number
  netGST: number
}

// Types for optimization suggestion
export interface OptimizationSuggestion {
  id: string
  title: string
  description: string
  potentialSaving: number
  priority: "high" | "medium" | "low"
  implementationSteps: string[]
}

// Calculate GST summary
export function calculateGSTSummary(transactions: GSTTransaction[]): GSTSummary {
  const sales = transactions.filter((t) => t.type === "sales")
  const purchases = transactions.filter((t) => t.type === "purchase")
  const eligiblePurchases = purchases.filter((p) => p.isITCEligible !== false)

  const totalSales = sales.reduce((sum, t) => sum + t.taxableValue, 0)
  const totalPurchases = purchases.reduce((sum, t) => sum + t.taxableValue, 0)

  const totalOutputGST = sales.reduce((sum, t) => sum + t.cgst + t.sgst + t.igst, 0)
  const totalInputGST = eligiblePurchases.reduce((sum, t) => sum + t.cgst + t.sgst + t.igst, 0)

  const netGSTPayable = Math.max(0, totalOutputGST - totalInputGST)

  const itcUtilizationRate = totalOutputGST > 0 ? Math.min(100, (totalInputGST / totalOutputGST) * 100) : 0

  return {
    totalSales,
    totalPurchases,
    totalOutputGST,
    totalInputGST,
    netGSTPayable,
    itcUtilizationRate,
  }
}

// Calculate category breakdown
export function calculateCategoryBreakdown(transactions: GSTTransaction[]): CategoryBreakdown[] {
  const categories = new Map<string, CategoryBreakdown>()

  transactions.forEach((t) => {
    if (!categories.has(t.category)) {
      categories.set(t.category, {
        category: t.category,
        salesAmount: 0,
        salesGST: 0,
        purchaseAmount: 0,
        purchaseGST: 0,
      })
    }

    const category = categories.get(t.category)!

    if (t.type === "sales") {
      category.salesAmount += t.taxableValue
      category.salesGST += t.cgst + t.sgst + t.igst
    } else {
      category.purchaseAmount += t.taxableValue
      category.purchaseGST += t.cgst + t.sgst + t.igst
    }
  })

  return Array.from(categories.values())
}

// Calculate HSN breakdown
export function calculateHSNBreakdown(transactions: GSTTransaction[]): HSNBreakdown[] {
  const hsnCodes = new Map<string, HSNBreakdown>()

  transactions.forEach((t) => {
    if (!hsnCodes.has(t.hsnCode)) {
      hsnCodes.set(t.hsnCode, {
        hsnCode: t.hsnCode,
        description: getHSNDescription(t.hsnCode),
        salesAmount: 0,
        salesGST: 0,
        purchaseAmount: 0,
        purchaseGST: 0,
      })
    }

    const hsn = hsnCodes.get(t.hsnCode)!

    if (t.type === "sales") {
      hsn.salesAmount += t.taxableValue
      hsn.salesGST += t.cgst + t.sgst + t.igst
    } else {
      hsn.purchaseAmount += t.taxableValue
      hsn.purchaseGST += t.cgst + t.sgst + t.igst
    }
  })

  return Array.from(hsnCodes.values())
}

// Helper function to get HSN description (simplified)
function getHSNDescription(hsnCode: string): string {
  const descriptions: Record<string, string> = {
    "1001": "Wheat",
    "1006": "Rice",
    "2201": "Water",
    "3004": "Medicaments",
    "3306": "Oral/dental hygiene preparations",
    "3401": "Soap",
    "3926": "Plastic articles",
    "4901": "Printed books",
    "6101": "Men's overcoats, jackets",
    "6201": "Women's overcoats, jackets",
    "7113": "Jewelry",
    "8415": "Air conditioning machines",
    "8517": "Telephones, smartphones",
    "8528": "Monitors and projectors",
    "9403": "Furniture",
    "9503": "Toys",
    "9504": "Video game consoles",
    "9985": "Support services",
    "9986": "IT/ITeS services",
    "9987": "Maintenance & repair services",
  }

  return descriptions[hsnCode] || "Unknown"
}

// Calculate monthly trends
export function calculateMonthlyTrends(transactions: GSTTransaction[]): MonthlyTrend[] {
  const monthlyData = new Map<string, MonthlyTrend>()

  transactions.forEach((t) => {
    const date = new Date(t.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
    const monthName = date.toLocaleString("default", { month: "short", year: "numeric" })

    if (!monthlyData.has(monthKey)) {
      monthlyData.set(monthKey, {
        month: monthName,
        outputGST: 0,
        inputGST: 0,
        netGST: 0,
      })
    }

    const monthData = monthlyData.get(monthKey)!

    if (t.type === "sales") {
      monthData.outputGST += t.cgst + t.sgst + t.igst
    } else if (t.type === "purchase" && t.isITCEligible !== false) {
      monthData.inputGST += t.cgst + t.sgst + t.igst
    }

    monthData.netGST = monthData.outputGST - monthData.inputGST
  })

  // Sort by date
  return Array.from(monthlyData.values()).sort((a, b) => {
    const dateA = new Date(a.month)
    const dateB = new Date(b.month)
    return dateA.getTime() - dateB.getTime()
  })
}

// Generate optimization suggestions
export function generateOptimizationSuggestions(
  transactions: GSTTransaction[],
  summary: GSTSummary,
): OptimizationSuggestion[] {
  const suggestions: OptimizationSuggestion[] = []

  // Check ITC utilization
  if (summary.itcUtilizationRate < 80) {
    suggestions.push({
      id: "itc-utilization",
      title: "Improve Input Tax Credit Utilization",
      description:
        "Your ITC utilization rate is below 80%. Consider reviewing your purchase patterns to maximize eligible ITC.",
      potentialSaving: summary.totalOutputGST * 0.1, // Estimate 10% potential saving
      priority: "high",
      implementationSteps: [
        "Review purchases without ITC eligibility",
        "Ensure all eligible purchases have proper documentation",
        "Consider consolidating purchases from GST-registered vendors",
      ],
    })
  }

  // Check for high-value non-ITC purchases
  const nonITCPurchases = transactions.filter((t) => t.type === "purchase" && t.isITCEligible === false)
  const highValueNonITC = nonITCPurchases.filter((t) => t.taxableValue > 10000)

  if (highValueNonITC.length > 0) {
    const totalPotentialITC = highValueNonITC.reduce((sum, t) => sum + t.cgst + t.sgst + t.igst, 0)

    suggestions.push({
      id: "high-value-non-itc",
      title: "Review High-Value Non-ITC Purchases",
      description: `You have ${highValueNonITC.length} high-value purchases without ITC. Consider switching to GST-registered vendors.`,
      potentialSaving: totalPotentialITC,
      priority: "medium",
      implementationSteps: [
        "Identify alternative GST-registered vendors",
        "Request proper GST invoices for all purchases",
        "Maintain proper documentation for ITC claims",
      ],
    })
  }

  // Check for B2C vs B2B sales mix
  const b2cSales = transactions.filter((t) => t.type === "sales" && (!t.partyGSTIN || t.partyGSTIN.trim() === ""))
  const totalB2CSalesValue = b2cSales.reduce((sum, t) => sum + t.taxableValue, 0)
  const b2cRatio = totalB2CSalesValue / summary.totalSales

  if (b2cRatio > 0.7 && summary.totalSales > 100000) {
    suggestions.push({
      id: "b2b-focus",
      title: "Increase B2B Sales Ratio",
      description:
        "Over 70% of your sales are to consumers (B2C). Consider expanding your B2B customer base to improve cash flow.",
      potentialSaving: summary.totalOutputGST * 0.15, // Estimate 15% potential improvement
      priority: "medium",
      implementationSteps: [
        "Identify potential B2B customers in your industry",
        "Develop special pricing or terms for B2B customers",
        "Ensure timely filing of GST returns to avoid vendor verification issues",
      ],
    })
  }

  // Check for composition scheme eligibility
  if (summary.totalSales < 15000000 && summary.itcUtilizationRate < 50) {
    suggestions.push({
      id: "composition-scheme",
      title: "Evaluate Composition Scheme Eligibility",
      description: "Your business may be eligible for the GST Composition Scheme, which could simplify compliance.",
      potentialSaving: summary.totalOutputGST * 0.3, // Rough estimate
      priority: "low",
      implementationSteps: [
        "Check detailed eligibility criteria for Composition Scheme",
        "Calculate potential tax impact under Composition Scheme",
        "Consult with a tax professional before switching",
      ],
    })
  }

  return suggestions
}

// Format percentage
export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`
}

// Generate mock data for testing
export function generateMockGSTData(months = 6): GSTTransaction[] {
  const categories = ["Services", "Goods", "Raw Materials", "Office Supplies", "Capital Goods"]
  const hsnCodes = ["9986", "8517", "3926", "4901", "9403"]
  const partyNames = ["ABC Ltd.", "XYZ Corp", "123 Enterprises", "Tech Solutions", "Global Traders"]

  const transactions: GSTTransaction[] = []
  const today = new Date()

  for (let i = 0; i < months; i++) {
    const month = new Date(today)
    month.setMonth(month.getMonth() - i)

    // Generate 10-15 transactions per month
    const transactionsCount = 10 + Math.floor(Math.random() * 6)

    for (let j = 0; j < transactionsCount; j++) {
      const date = new Date(month)
      date.setDate(1 + Math.floor(Math.random() * 28))

      const type = Math.random() > 0.4 ? "sales" : "purchase"
      const category = categories[Math.floor(Math.random() * categories.length)]
      const hsnCode = hsnCodes[Math.floor(Math.random() * hsnCodes.length)]
      const partyName = partyNames[Math.floor(Math.random() * partyNames.length)]
      const hasGSTIN = Math.random() > 0.2
      const partyGSTIN = hasGSTIN
        ? `27AAAAA${Math.floor(Math.random() * 10000)
            .toString()
            .padStart(4, "0")}1Z${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`
        : ""

      const taxableValue = 1000 + Math.floor(Math.random() * 50000)
      const gstRate = [5, 12, 18, 28][Math.floor(Math.random() * 4)]
      const gstAmount = (taxableValue * gstRate) / 100

      const isInterState = Math.random() > 0.7
      let cgst = 0
      let sgst = 0
      let igst = 0

      if (isInterState) {
        igst = gstAmount
      } else {
        cgst = gstAmount / 2
        sgst = gstAmount / 2
      }

      const isITCEligible = type === "purchase" ? Math.random() > 0.15 : undefined

      transactions.push({
        id: `TRX${i}${j}${Date.now()}`,
        date: date.toISOString().split("T")[0],
        type,
        invoiceNo: `INV-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}-${String(j + 1).padStart(3, "0")}`,
        partyName,
        partyGSTIN,
        hsnCode,
        taxableValue,
        cgst,
        sgst,
        igst,
        total: taxableValue + cgst + sgst + igst,
        category,
        isITCEligible,
      })
    }
  }

  return transactions
}
