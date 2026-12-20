"use client"

import { useState, useEffect } from "react"
import { useCurrency } from "@/lib/currency-context"
import { useAuth } from "@/lib/auth"
import { getAppDataPath, readJsonFile, writeJsonFile } from "@/lib/storage"
import { toast } from "@/components/ui/use-toast"

// Define debt types
type Debt = {
  id: string
  name: string
  balance: number
  interestRate: number
  minimumPayment: number
  type: "credit_card" | "student_loan" | "mortgage" | "auto_loan" | "personal_loan" | "medical" | "other"
  userId: string
  createdAt: string
}

// Define payoff strategies
type PayoffStrategy = "avalanche" | "snowball" | "highest_interest" | "lowest_balance" | "custom"

export function DebtPayoffPlanner() {
  const { user } = useAuth()
  const { formatCurrency } = useCurrency()
  const [debts, setDebts] = useState<Debt[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedDebt, setSelectedDebt] = useState<Debt | null>(null)
  
  // Payoff plan state
  const [payoffStrategy, setPayoffStrategy] = useState<PayoffStrategy>("avalanche")
  const [monthlyPayment, setMonthlyPayment] = useState<number>(500)
  const [payoffPlan, setPayoffPlan] = useState<any[]>([])
  const [payoffProjection, setPayoffProjection] = useState<any[]>([])
  const [totalInterestPaid, setTotalInterestPaid] = useState<number>(0)
  const [payoffTimeMonths, setPayoffTimeMonths] = useState<number>(0)
  
  // Form state for adding/editing debts
  const [formData, setFormData] = useState({
    name: "",
    balance: 0,
    interestRate: 0,
    minimumPayment: 0,
    type: "credit_card" as Debt["type"],
  })
  
  // Load debts when user changes
  useEffect(() => {
    if (user) {
      loadDebts()
    } else {
      setDebts([])
      setIsLoading(false)
    }
  }, [user])
  
  // Generate payoff plan when debts or strategy changes
  useEffect(() => {
    if (debts.length > 0) {
      generatePayoffPlan()
    }
  }, [debts, payoffStrategy, monthlyPayment])
  
  // Load debts from storage
  const loadDebts = async () => {
    setIsLoading(true)
    try {
      let userDebts: Debt[] = []

      // Try to load from file system first
      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const debtsPath = `${appDataPath}/data/debts/${user.id}.json`
          const fileDebts = await readJsonFile(debtsPath)
          if (fileDebts) {
            userDebts = fileDebts
            console.log("Loaded debts from file system:", userDebts)
          }
        }
      } catch (fsError) {
        console.error("Failed to read debts from file system:", fsError)
      }

      // If no debts found in file system, try localStorage
      if (userDebts.length === 0) {
        const storageKey = `fintrack_debts_${user.id}`
        const storedDebts = localStorage.getItem(storageKey)

        if (storedDebts) {
          try {
            userDebts = JSON.parse(storedDebts)
            console.log("Loaded debts from localStorage:", userDebts)
          } catch (parseError) {
            console.error("Failed to parse stored debts:", parseError)
          }
        }
      }

      setDebts(userDebts)
      
      // Set initial monthly payment based on minimum payments
      if (userDebts.length > 0) {
        const totalMinPayment = userDebts.reduce((sum, debt) => sum + debt.minimumPayment, 0)
        setMonthlyPayment(Math.max(totalMinPayment, 500))
      }
    } catch (error) {
      console.error("Error accessing storage:", error)
      setDebts([])
    } finally {
      setIsLoading(false)
    }
  }

  // Save debts to storage
  const saveDebts = async (updatedDebts: Debt[]) => {
    if (!user) return

    try {
      // Save to localStorage for backward compatibility
      const storageKey = `fintrack_debts_${user.id}`
      localStorage.setItem(storageKey, JSON.stringify(updatedDebts))

      // Also save to file system if possible
      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const debtsPath = `${appDataPath}/data/debts/${user.id}.json`
          await writeJsonFile(debtsPath, updatedDebts)
        }
      } catch (fsError) {
        console.error("Failed to save debts to file system:", fsError)
      }
    } catch (error) {
      console.error("Error saving debts:", error)
    }
  }

  // Add a new debt
  const addDebt = async () => {
    if (!user) return

    try {
      // Validate form data
      if (!formData.name || formData.balance <= 0 || formData.interestRate < 0 || formData.minimumPayment <= 0) {
        toast({
          title: "Invalid input",
          description: "Please fill in all required fields with valid values.",
          variant: "destructive",
        })
        return
      }

      // Create new debt
      const newDebt: Debt = {
        id: `debt_${Date.now()}`,
        name: formData.name,
        balance: formData.balance,
        interestRate: formData.interestRate,
        minimumPayment: formData.minimumPayment,
        type: formData.type,
        userId: user.id,
        createdAt: new Date().toISOString(),
      }

      const updatedDebts = [...debts, newDebt]
      setDebts(updatedDebts)
      await saveDebts(updatedDebts)

      toast({
        title: "Debt added",
        description: `Added ${formData.name} to your debt tracker`,
      })

      // Reset form and close dialog
      resetForm()
      setIsAddDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add debt. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Update an existing debt
  const updateDebt = async () => {
    if (!user || !selectedDebt) return

    try {
      // Validate form data
      if (!formData.name || formData.balance <= 0 || formData.interestRate < 0 || formData.minimumPayment <= 0) {
        toast({
          title: "Invalid input",
          description: "Please fill in all required fields with valid values.",
          variant: "destructive",
        })
        return
      }

      // Update debt
      const updatedDebts = debts.map((debt) =>
        debt.id === selectedDebt.id
          ? {
              ...debt,
              name: formData.name,
              balance: formData.balance,
              interestRate: formData.interestRate,
              minimumPayment: formData.minimumPayment,
              type: formData.type,
            }
          : debt
      )

      setDebts(updatedDebts)
      await saveDebts(updatedDebts)

      toast({
        title: "Debt updated",
        description: `Updated ${formData.name} details`,
      })

      // Reset form and close dialog
      setSelectedDebt(null)
      setIsEditDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update debt. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Delete a debt
  const deleteDebt = async () => {
    if (!user || !selectedDebt) return

    try {
      const updatedDebts = debts.filter((debt) => debt.id !== selectedDebt.id)
      setDebts(updatedDebts)
      await saveDebts(updatedDebts)

      toast({
        title: "Debt deleted",
        description: `Removed ${selectedDebt.name} from your debt tracker`,
      })

      // Reset selection and close dialog
      setSelectedDebt(null)
      setIsDeleteDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete debt. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Handle edit button click
  const handleEditClick = (debt: Debt) => {
    setSelectedDebt(debt)
    setFormData({
      name: debt.name,
      balance: debt.balance,
      interestRate: debt.interestRate,
      minimumPayment: debt.minimumPayment,
      type: debt.type,
    })
    setIsEditDialogOpen(true)
  }

  // Handle delete button click
  const handleDeleteClick = (debt: Debt) => {
    setSelectedDebt(debt)
    setIsDeleteDialogOpen(true)
  }

  // Reset form data
  const resetForm = () => {
    setFormData({
      name: "",
      balance: 0,
      interestRate: 0,
      minimumPayment: 0,
      type: "credit_card",
    })
  }

  // Format debt type for display
  const formatDebtType = (type: Debt["type"]): string => {
    switch (type) {
      case "credit_card": return "Credit Card"
      case "student_loan": return "Student Loan"
      case "mortgage": return "Mortgage"
      case "auto_loan": return "Auto Loan"
      case "personal_loan": return "Personal Loan"
      case "medical": return "Medical Debt"
      case "other": return "Other"
    }
  }

  // Generate payoff plan based on selected strategy
  const generatePayoffPlan = () => {
    if (debts.length === 0 || monthlyPayment <= 0) return
    
    // Make a deep copy of debts to work with
    const workingDebts = debts.map(debt => ({
      ...debt,
      balance: debt.balance,
      paid: false,
      payments: [] as { month: number; payment: number; interestPaid: number; principalPaid: number; remainingBalance: number }[],
    }))
    
    // Sort debts based on strategy
    switch (payoffStrategy) {
      case "avalanche":
        // Highest interest rate first
        workingDebts.sort((a, b) => b.interestRate - a.interestRate)
        break
      case "snowball":
        // Lowest balance first
        workingDebts.sort((a, b) => a.balance - b.balance)
        break
      case "highest_interest":
        // Highest interest rate first
        workingDebts.sort((a, b) => b.interestRate - a.interestRate)
        break
      case "lowest_balance":
        // Lowest balance first
        workingDebts.sort((a, b) => a.balance - b.balance)
        break
      case "custom":
        // Keep current order
        break
    }
    
    // Calculate minimum payment total
    const totalMinPayment = workingDebts.reduce((sum, debt) => sum + debt.minimumPayment, 0)
    
    // Ensure monthly payment is at least the total minimum payment
    const effectiveMonthlyPayment = Math.max(monthlyPayment, totalMinPayment)
    
    // Simulate payments month by month
    let month = 1
    let totalInterest = 0
    let allPaidOff = false
    const projectionData = []
    
    while (!allPaidOff && month <= 600) { // Cap at 50 years to prevent infinite loop
      let remainingPayment = effectiveMonthlyPayment
      let monthTotalBalance = 0
      let monthTotalInterest = 0
      
      // First, make minimum payments on all debts
      for (const debt of workingDebts) {
        if (debt.paid) continue
        
        // Calculate interest for this month
        const monthlyInterestRate = debt.interestRate / 100 / 12
        const interestAmount = debt.balance * monthlyInterestRate
        
        // Apply minimum payment
        const minimumPayment = Math.min(debt.minimumPayment, debt.balance + interestAmount)
        const paymentToInterest = Math.min(interestAmount, minimumPayment)
        const paymentToPrincipal = minimumPayment - paymentToInterest
        
        // Update debt
        debt.balance -= paymentToPrincipal
        remainingPayment -= minimumPayment
        totalInterest += paymentToInterest
        monthTotalInterest += paymentToInterest
        
        // Record payment
        debt.payments.push({
          month,
          payment: minimumPayment,
          interestPaid: paymentToInterest,
          principalPaid: paymentToPrincipal,
          remainingBalance: debt.balance,
        })
        
        // Check if debt is paid off
        if (debt.balance <= 0.01) {
          debt.balance = 0
          debt.paid = true
        } else {
          monthTotalBalance += debt.balance
        }
      }
      
      // Apply remaining payment to the highest priority debt
      if (remainingPayment > 0) {
        for (const debt of workingDebts) {
          if (debt.paid) continue
          
          // Calculate additional payment
          const additionalPayment = Math.min(remainingPayment, debt.balance)
          
          // Update debt
          debt.balance -= additionalPayment
          remainingPayment -= additionalPayment
          
          // Update last payment record
          const lastPayment = debt.payments[debt.payments.length - 1]
          lastPayment.payment += additionalPayment
          lastPayment.principalPaid += additionalPayment
          lastPayment.remainingBalance = debt.balance
          
          // Check if debt is paid off
          if (debt.balance <= 0.01) {
            debt.balance = 0
            debt.paid = true
          }
          
          // If no more remaining payment, break
          if (remainingPayment <= 0) break
        }
      }
      
      // Check if all debts are paid off
      allPaidOff = workingDebts.every(debt => debt.paid)
      
      // Add to projection data
      projectionData.push({
        month,
        totalBalance: monthTotalBalance,
        totalInterest: monthTotalInterest,
      })
      
      // Increment month
      month++
    }
