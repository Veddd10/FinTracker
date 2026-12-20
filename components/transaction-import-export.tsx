"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { useAuth } from "@/lib/auth"
import { toast } from "@/components/ui/use-toast"
import { Download, Upload, FileText, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export function TransactionImportExport() {
  const { transactions, addTransaction } = useTransactions()
  const { formatCurrency } = useCurrency()
  const { user } = useAuth()
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false)
  const [importFormat, setImportFormat] = useState<"csv" | "json">("csv")
  const [importData, setImportData] = useState("")
  const [importFile, setImportFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [importPreview, setImportPreview] = useState<any[]>([])
  const [importErrors, setImportErrors] = useState<string[]>([])

  const handleExportCSV = () => {
    if (transactions.length === 0) {
      toast({
        title: "No transactions to export",
        description: "Add some transactions first before exporting.",
        variant: "destructive",
      })
      return
    }

    // Create CSV content
    const headers = ["Date", "Description", "Category", "Amount"]
    const rows = transactions.map((t) => [t.date, t.description, t.category, t.amount.toString()])

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n")

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", `fintrack_transactions_${new Date().toISOString().split("T")[0]}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: "Export successful",
      description: `${transactions.length} transactions exported as CSV.`,
    })
  }

  const handleExportJSON = () => {
    if (transactions.length === 0) {
      toast({
        title: "No transactions to export",
        description: "Add some transactions first before exporting.",
        variant: "destructive",
      })
      return
    }

    // Create JSON content
    const jsonData = {
      transactions,
      exportDate: new Date().toISOString(),
      user: user ? { id: user.id, name: user.name } : null,
    }

    const jsonContent = JSON.stringify(jsonData, null, 2)

    // Create and download file
    const blob = new Blob([jsonContent], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", `fintrack_transactions_${new Date().toISOString().split("T")[0]}.json`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: "Export successful",
      description: `${transactions.length} transactions exported as JSON.`,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImportFile(file)

      // Read file content
      const reader = new FileReader()
      reader.onload = (event) => {
        const content = event.target?.result as string
        setImportData(content)
        previewImport(content)
      }

      if (importFormat === "csv") {
        reader.readAsText(file)
      } else {
        reader.readAsText(file)
      }
    }
  }

  const previewImport = (data: string) => {
    setImportErrors([])
    setImportPreview([])

    try {
      if (importFormat === "csv") {
        // Parse CSV
        const lines = data.split("\n").filter((line) => line.trim() !== "")
        const headers = lines[0].split(",").map((h) => h.trim())

        // Validate headers
        const requiredHeaders = ["date", "description", "amount"]
        const headerMap: Record<string, number> = {}

        headers.forEach((header, index) => {
          headerMap[header.toLowerCase()] = index
        })

        const missingHeaders = requiredHeaders.filter(
          (h) => !Object.keys(headerMap).some((key) => key.toLowerCase() === h.toLowerCase()),
        )

        if (missingHeaders.length > 0) {
          setImportErrors([`Missing required headers: ${missingHeaders.join(", ")}`])
          return
        }

        // Parse rows
        const parsedRows = []
        const errors = []

        for (let i = 1; i < lines.length; i++) {
          const line = lines[i]
          const values = line.split(",").map((v) => v.trim())

          if (values.length !== headers.length) {
            errors.push(`Line ${i + 1}: Invalid number of columns`)
            continue
          }

          const dateIndex = headerMap["date"]
          const descriptionIndex = headerMap["description"]
          const amountIndex = headerMap["amount"]
          const categoryIndex = headerMap["category"]

          const date = values[dateIndex]
          const description = values[descriptionIndex]
          const amountStr = values[amountIndex]
          const category = categoryIndex !== undefined ? values[categoryIndex] : "Uncategorized"

          // Validate date
          if (!isValidDate(date)) {
            errors.push(`Line ${i + 1}: Invalid date format (${date}). Use YYYY-MM-DD.`)
            continue
          }

          // Validate amount
          const amount = Number.parseFloat(amountStr)
          if (isNaN(amount)) {
            errors.push(`Line ${i + 1}: Invalid amount (${amountStr})`)
            continue
          }

          parsedRows.push({
            date,
            description,
            amount,
            category,
          })
        }

        setImportPreview(parsedRows)
        setImportErrors(errors)
      } else {
        // Parse JSON
        try {
          const jsonData = JSON.parse(data)

          if (!jsonData.transactions || !Array.isArray(jsonData.transactions)) {
            setImportErrors(["Invalid JSON format. Expected a 'transactions' array."])
            return
          }

          const parsedTransactions = []
          const errors = []

          for (let i = 0; i < jsonData.transactions.length; i++) {
            const t = jsonData.transactions[i]

            if (!t.date || !t.description || t.amount === undefined) {
              errors.push(`Transaction ${i + 1}: Missing required fields (date, description, amount)`)
              continue
            }

            if (!isValidDate(t.date)) {
              errors.push(`Transaction ${i + 1}: Invalid date format (${t.date}). Use YYYY-MM-DD.`)
              continue
            }

            if (typeof t.amount !== "number") {
              errors.push(`Transaction ${i + 1}: Amount must be a number`)
              continue
            }

            parsedTransactions.push({
              date: t.date,
              description: t.description,
              amount: t.amount,
              category: t.category || "Uncategorized",
            })
          }

          setImportPreview(parsedTransactions)
          setImportErrors(errors)
        } catch (error) {
          setImportErrors(["Invalid JSON format. Please check your file."])
        }
      }
    } catch (error) {
      setImportErrors([`Error parsing file: ${error instanceof Error ? error.message : String(error)}`])
    }
  }

  const isValidDate = (dateString: string) => {
    // Check if the date is in YYYY-MM-DD format
    const regex = /^\d{4}-\d{2}-\d{2}$/
    if (!regex.test(dateString)) return false

    // Check if it's a valid date
    const date = new Date(dateString)
    return !isNaN(date.getTime())
  }

  const handleImportSubmit = async () => {
    if (importPreview.length === 0) {
      toast({
        title: "No transactions to import",
        description: "Please upload a valid file with transactions.",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)

    try {
      // Import transactions one by one
      for (const transaction of importPreview) {
        await addTransaction({
          date: transaction.date,
          description: transaction.description,
          amount: transaction.amount,
          category: transaction.category || "Uncategorized",
        })
      }

      toast({
        title: "Import successful",
        description: `${importPreview.length} transactions imported.`,
      })

      setIsImportDialogOpen(false)
      setImportData("")
      setImportFile(null)
      setImportPreview([])
      setImportErrors([])
    } catch (error) {
      toast({
        title: "Import failed",
        description: `Error importing transactions: ${error instanceof Error ? error.message : String(error)}`,
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Import & Export</CardTitle>
          <CardDescription>Import transactions from CSV or JSON, or export your data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Import Transactions</CardTitle>
                <CardDescription>Add transactions from CSV or JSON files</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Import transactions from external sources to quickly populate your transaction history.
                </p>
              </CardContent>
              <CardFooter>
                <Button onClick={() => setIsImportDialogOpen(true)} className="w-full">
                  <Upload className="mr-2 h-4 w-4" />
                  Import Transactions
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Export Transactions</CardTitle>
                <CardDescription>Download your transaction data</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Export your transactions for backup or analysis in external tools.
                </p>
              </CardContent>
              <CardFooter className="flex justify-between gap-2">
                <Button onClick={handleExportCSV} variant="outline" className="flex-1">
                  <FileText className="mr-2 h-4 w-4" />
                  CSV
                </Button>
                <Button onClick={handleExportJSON} variant="outline" className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  JSON
                </Button>
              </CardFooter>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Import Transactions</DialogTitle>
            <DialogDescription>
              Import transactions from CSV or JSON files. Make sure your file has the required fields.
            </DialogDescription>
          </DialogHeader>

          <Tabs value={importFormat} onValueChange={(value: any) => setImportFormat(value)}>
            <TabsList className="mb-4">
              <TabsTrigger value="csv">CSV</TabsTrigger>
              <TabsTrigger value="json">JSON</TabsTrigger>
            </TabsList>

            <TabsContent value="csv">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="csv-file">Upload CSV File</Label>
                  <Input id="csv-file" type="file" accept=".csv" onChange={handleFileChange} className="mt-1" />
                  <p className="text-xs text-muted-foreground mt-1">
                    CSV should have headers: Date, Description, Amount, Category (optional)
                  </p>
                </div>

                {importData && (
                  <div>
                    <Label>Preview</Label>
                    <div className="mt-1 border rounded-md p-2 h-40 overflow-auto">
                      {importErrors.length > 0 ? (
                        <div className="space-y-2">
                          <p className="text-red-500 font-medium">Errors:</p>
                          {importErrors.map((error, i) => (
                            <div key={i} className="flex items-start text-sm">
                              <AlertTriangle className="h-4 w-4 text-red-500 mr-2 mt-0.5" />
                              <span>{error}</span>
                            </div>
                          ))}
                        </div>
                      ) : importPreview.length > 0 ? (
                        <div>
                          <p className="text-green-500 font-medium mb-2">
                            <CheckCircle2 className="h-4 w-4 inline-block mr-1" />
                            Found {importPreview.length} valid transactions
                          </p>
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left py-1">Date</th>
                                <th className="text-left py-1">Description</th>
                                <th className="text-left py-1">Category</th>
                                <th className="text-right py-1">Amount</th>
                              </tr>
                            </thead>
                            <tbody>
                              {importPreview.slice(0, 5).map((t, i) => (
                                <tr key={i} className="border-b border-dashed">
                                  <td className="py-1">{t.date}</td>
                                  <td className="py-1">{t.description}</td>
                                  <td className="py-1">{t.category || "Uncategorized"}</td>
                                  <td className="py-1 text-right">{formatCurrency(t.amount)}</td>
                                </tr>
                              ))}
                              {importPreview.length > 5 && (
                                <tr>
                                  <td colSpan={4} className="text-center py-1 text-muted-foreground">
                                    ...and {importPreview.length - 5} more transactions
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className="text-muted-foreground">No valid transactions found in file</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="json">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="json-file">Upload JSON File</Label>
                  <Input id="json-file" type="file" accept=".json" onChange={handleFileChange} className="mt-1" />
                  <p className="text-xs text-muted-foreground mt-1">
                    JSON should have a "transactions" array with objects containing date, description, and amount
                  </p>
                </div>

                {importData && (
                  <div>
                    <Label>Preview</Label>
                    <div className="mt-1 border rounded-md p-2 h-40 overflow-auto">
                      {importErrors.length > 0 ? (
                        <div className="space-y-2">
                          <p className="text-red-500 font-medium">Errors:</p>
                          {importErrors.map((error, i) => (
                            <div key={i} className="flex items-start text-sm">
                              <AlertTriangle className="h-4 w-4 text-red-500 mr-2 mt-0.5" />
                              <span>{error}</span>
                            </div>
                          ))}
                        </div>
                      ) : importPreview.length > 0 ? (
                        <div>
                          <p className="text-green-500 font-medium mb-2">
                            <CheckCircle2 className="h-4 w-4 inline-block mr-1" />
                            Found {importPreview.length} valid transactions
                          </p>
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left py-1">Date</th>
                                <th className="text-left py-1">Description</th>
                                <th className="text-left py-1">Category</th>
                                <th className="text-right py-1">Amount</th>
                              </tr>
                            </thead>
                            <tbody>
                              {importPreview.slice(0, 5).map((t, i) => (
                                <tr key={i} className="border-b border-dashed">
                                  <td className="py-1">{t.date}</td>
                                  <td className="py-1">{t.description}</td>
                                  <td className="py-1">{t.category || "Uncategorized"}</td>
                                  <td className="py-1 text-right">{formatCurrency(t.amount)}</td>
                                </tr>
                              ))}
                              {importPreview.length > 5 && (
                                <tr>
                                  <td colSpan={4} className="text-center py-1 text-muted-foreground">
                                    ...and {importPreview.length - 5} more transactions
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className="text-muted-foreground">No valid transactions found in file</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleImportSubmit} disabled={importPreview.length === 0 || isProcessing}>
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Import {importPreview.length} Transactions
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
