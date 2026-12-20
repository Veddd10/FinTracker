// GST rate categories in India
export const GST_RATES = [0, 5, 12, 18, 28] as const
export type GSTRate = (typeof GST_RATES)[number]

// HSN/SAC code database (simplified version with common codes)
export interface HSNCode {
  code: string
  description: string
  defaultRate: GSTRate
}

export const HSN_CODES: HSNCode[] = [
  { code: "1001", description: "Wheat", defaultRate: 0 },
  { code: "1006", description: "Rice", defaultRate: 0 },
  { code: "2201", description: "Water", defaultRate: 0 },
  { code: "3004", description: "Medicaments", defaultRate: 12 },
  { code: "3306", description: "Oral/dental hygiene preparations", defaultRate: 18 },
  { code: "3401", description: "Soap", defaultRate: 18 },
  { code: "3926", description: "Plastic articles", defaultRate: 18 },
  { code: "4901", description: "Printed books", defaultRate: 0 },
  { code: "6101", description: "Men's overcoats, jackets", defaultRate: 5 },
  { code: "6201", description: "Women's overcoats, jackets", defaultRate: 5 },
  { code: "7113", description: "Jewelry", defaultRate: 5 },
  { code: "8415", description: "Air conditioning machines", defaultRate: 28 },
  { code: "8517", description: "Telephones, smartphones", defaultRate: 18 },
  { code: "8528", description: "Monitors and projectors", defaultRate: 28 },
  { code: "9403", description: "Furniture", defaultRate: 18 },
  { code: "9503", description: "Toys", defaultRate: 12 },
  { code: "9504", description: "Video game consoles", defaultRate: 18 },
  { code: "9985", description: "Support services", defaultRate: 18 },
  { code: "9986", description: "IT/ITeS services", defaultRate: 18 },
  { code: "9987", description: "Maintenance & repair services", defaultRate: 18 },
]

export type TransactionType = "intra-state" | "inter-state" | "export" | "import"

export interface GSTCalculationResult {
  baseAmount: number
  cgst: number
  sgst: number
  igst: number
  totalGST: number
  totalAmount: number
  hsnCode?: string
  transactionType: TransactionType
  gstRate: GSTRate
  isReverseCharge: boolean
}

export function calculateGST(
  baseAmount: number,
  gstRate: GSTRate,
  transactionType: TransactionType,
  isReverseCharge = false,
): GSTCalculationResult {
  // For exports, GST is zero
  if (transactionType === "export") {
    return {
      baseAmount,
      cgst: 0,
      sgst: 0,
      igst: 0,
      totalGST: 0,
      totalAmount: baseAmount,
      transactionType,
      gstRate: 0,
      isReverseCharge,
    }
  }

  const gstAmount = (baseAmount * gstRate) / 100

  let cgst = 0
  let sgst = 0
  let igst = 0

  // For intra-state transactions, split GST into CGST and SGST
  if (transactionType === "intra-state") {
    cgst = gstAmount / 2
    sgst = gstAmount / 2
  }
  // For inter-state and import transactions, apply IGST
  else {
    igst = gstAmount
  }

  const totalGST = cgst + sgst + igst
  const totalAmount = baseAmount + totalGST

  return {
    baseAmount,
    cgst,
    sgst,
    igst,
    totalGST,
    totalAmount,
    transactionType,
    gstRate,
    isReverseCharge,
  }
}

// Format currency in Indian format (e.g., 1,00,000)
export function formatIndianCurrency(amount: number): string {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return formatter.format(amount)
}

// Calculate input tax credit
export function calculateITC(purchases: GSTCalculationResult[]): {
  cgstCredit: number
  sgstCredit: number
  igstCredit: number
  totalCredit: number
} {
  const cgstCredit = purchases.reduce((sum, purchase) => sum + purchase.cgst, 0)
  const sgstCredit = purchases.reduce((sum, purchase) => sum + purchase.sgst, 0)
  const igstCredit = purchases.reduce((sum, purchase) => sum + purchase.igst, 0)

  return {
    cgstCredit,
    sgstCredit,
    igstCredit,
    totalCredit: cgstCredit + sgstCredit + igstCredit,
  }
}

// Generate invoice number (simplified)
export function generateInvoiceNumber(): string {
  const prefix = "INV"
  const timestamp = Date.now().toString().slice(-8)
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")

  return `${prefix}/${timestamp}/${random}`
}
