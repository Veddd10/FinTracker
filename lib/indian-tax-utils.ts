// Indian Tax Slabs for FY 2023-24 (AY 2024-25)

// Old Tax Regime Slabs
export const OLD_TAX_SLABS = [
  { min: 0, max: 250000, rate: 0 },
  { min: 250001, max: 500000, rate: 0.05 },
  { min: 500001, max: 1000000, rate: 0.2 },
  { min: 1000001, max: Number.POSITIVE_INFINITY, rate: 0.3 },
]

// New Tax Regime Slabs
export const NEW_TAX_SLABS = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300001, max: 600000, rate: 0.05 },
  { min: 600001, max: 900000, rate: 0.1 },
  { min: 900001, max: 1200000, rate: 0.15 },
  { min: 1200001, max: 1500000, rate: 0.2 },
  { min: 1500001, max: Number.POSITIVE_INFINITY, rate: 0.3 },
]

// Standard Deduction
export const STANDARD_DEDUCTION = 50000

// Section 80C Limit
export const SECTION_80C_LIMIT = 150000

// Section 80D Limits
export const SECTION_80D_SELF_LIMIT = 25000
export const SECTION_80D_PARENTS_LIMIT = 50000 // For senior citizens
export const SECTION_80D_PARENTS_REGULAR_LIMIT = 25000 // For non-senior citizens

// Surcharge rates based on income
export const SURCHARGE_RATES = [
  { min: 0, max: 5000000, rate: 0 },
  { min: 5000001, max: 10000000, rate: 0.1 },
  { min: 10000001, max: 20000000, rate: 0.15 },
  { min: 20000001, max: 50000000, rate: 0.25 },
  { min: 50000001, max: Number.POSITIVE_INFINITY, rate: 0.37 },
]

// Health and Education Cess
export const CESS_RATE = 0.04

// Calculate tax for a given income and tax slabs
export function calculateTaxForSlabs(income: number, slabs: typeof OLD_TAX_SLABS): number {
  let tax = 0
  let remainingIncome = income

  for (const slab of slabs) {
    const { min, max, rate } = slab
    const slabWidth = max - min
    const incomeInSlab = Math.min(Math.max(remainingIncome - min, 0), slabWidth)

    if (incomeInSlab <= 0) break

    tax += incomeInSlab * rate
    remainingIncome -= incomeInSlab

    if (remainingIncome <= 0) break
  }

  return tax
}

// Calculate surcharge based on income
export function calculateSurcharge(income: number, tax: number): number {
  const applicableSurcharge = SURCHARGE_RATES.find((surcharge) => income > surcharge.min && income <= surcharge.max)

  return applicableSurcharge ? tax * applicableSurcharge.rate : 0
}

// Calculate cess
export function calculateCess(tax: number, surcharge: number): number {
  return (tax + surcharge) * CESS_RATE
}

// Calculate total tax liability
export function calculateTotalTax(
  income: number,
  deductions: number,
  useNewRegime: boolean,
): {
  taxableIncome: number
  basicTax: number
  surcharge: number
  cess: number
  totalTax: number
  effectiveRate: number
} {
  // Calculate taxable income
  const taxableIncome = Math.max(income - (useNewRegime ? STANDARD_DEDUCTION : deductions), 0)

  // Calculate basic tax
  const basicTax = calculateTaxForSlabs(taxableIncome, useNewRegime ? NEW_TAX_SLABS : OLD_TAX_SLABS)

  // Calculate surcharge
  const surcharge = calculateSurcharge(taxableIncome, basicTax)

  // Calculate cess
  const cess = calculateCess(basicTax, surcharge)

  // Calculate total tax
  const totalTax = basicTax + surcharge + cess

  // Calculate effective tax rate
  const effectiveRate = taxableIncome > 0 ? (totalTax / taxableIncome) * 100 : 0

  return {
    taxableIncome,
    basicTax,
    surcharge,
    cess,
    totalTax,
    effectiveRate,
  }
}

// Format currency in Indian format (e.g., 1,00,000)
export function formatIndianCurrency(amount: number): string {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

  return formatter.format(amount)
}

// Common deduction categories in India
export const DEDUCTION_CATEGORIES = [
  { id: "80c", name: "Section 80C (EPF, PPF, ELSS, etc.)", limit: 150000 },
  { id: "80d_self", name: "Section 80D - Health Insurance (Self & Family)", limit: 25000 },
  { id: "80d_parents", name: "Section 80D - Health Insurance (Parents)", limit: 50000 },
  { id: "80e", name: "Section 80E - Education Loan Interest", limit: Number.POSITIVE_INFINITY },
  { id: "80g", name: "Section 80G - Donations", limit: Number.POSITIVE_INFINITY },
  { id: "80tta", name: "Section 80TTA - Savings Interest", limit: 10000 },
  { id: "80ttb", name: "Section 80TTB - Senior Citizens Interest", limit: 50000 },
  { id: "24b", name: "Section 24(b) - Home Loan Interest", limit: 200000 },
  { id: "nps", name: "NPS Additional Deduction", limit: 50000 },
]

// Income sources for Indian tax calculation
export const INCOME_SOURCES = [
  { id: "salary", name: "Salary Income" },
  { id: "house_property", name: "Income from House Property" },
  { id: "business", name: "Business & Profession" },
  { id: "capital_gains", name: "Capital Gains" },
  { id: "other_sources", name: "Other Sources" },
]

// Capital gains types
export const CAPITAL_GAINS_TYPES = [
  { id: "stcg_15", name: "STCG (15%) - Equity/Equity Mutual Funds", rate: 0.15 },
  { id: "stcg_normal", name: "STCG (Normal Rate) - Other Assets", rate: null },
  { id: "ltcg_10", name: "LTCG (10%) - Equity/Equity Mutual Funds", rate: 0.1, exemption: 100000 },
  { id: "ltcg_20", name: "LTCG (20%) - Other Assets with Indexation", rate: 0.2 },
]

// TDS rates for common payment types
export const TDS_RATES = [
  { id: "salary", name: "Salary", rate: "As per slab" },
  { id: "interest", name: "Interest from Bank", rate: "10%" },
  { id: "rent", name: "Rent Payment", rate: "10%" },
  { id: "professional", name: "Professional/Technical Services", rate: "10%" },
  { id: "commission", name: "Commission/Brokerage", rate: "5%" },
  { id: "dividend", name: "Dividend", rate: "10%" },
]

// ITR forms and their applicability
export const ITR_FORMS = [
  {
    id: "itr1",
    name: "ITR-1 (Sahaj)",
    applicability: "For individuals with income from salary, one house property, other sources (interest etc.)",
  },
  {
    id: "itr2",
    name: "ITR-2",
    applicability: "For individuals and HUFs with income from salary, house property, capital gains, other sources",
  },
  {
    id: "itr3",
    name: "ITR-3",
    applicability: "For individuals and HUFs having income from business or profession",
  },
  {
    id: "itr4",
    name: "ITR-4 (Sugam)",
    applicability: "For presumptive income from business or profession",
  },
]

// Financial year options
export const FINANCIAL_YEARS = [
  { id: "2023-24", name: "FY 2023-24 (AY 2024-25)" },
  { id: "2022-23", name: "FY 2022-23 (AY 2023-24)" },
  { id: "2021-22", name: "FY 2021-22 (AY 2022-23)" },
]
