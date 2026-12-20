"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  calculateGST,
  formatIndianCurrency,
  generateInvoiceNumber,
  type GSTRate,
  HSN_CODES,
  type TransactionType,
} from "@/lib/gst-utils"
import { PlusCircle, Trash2, Printer, Download } from "lucide-react"

interface InvoiceItem {
  id: string
  description: string
  hsnCode: string
  quantity: number
  rate: number
  amount: number
  gstRate: GSTRate
  cgst: number
  sgst: number
  igst: number
  total: number
}

interface InvoiceDetails {
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  sellerName: string
  sellerAddress: string
  sellerGSTIN: string
  buyerName: string
  buyerAddress: string
  buyerGSTIN: string
  placeOfSupply: string
  transactionType: TransactionType
}

export function GSTInvoiceGenerator() {
  const [invoiceDetails, setInvoiceDetails] = useState<InvoiceDetails>({
    invoiceNumber: generateInvoiceNumber(),
    invoiceDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    sellerName: "",
    sellerAddress: "",
    sellerGSTIN: "",
    buyerName: "",
    buyerAddress: "",
    buyerGSTIN: "",
    placeOfSupply: "",
    transactionType: "intra-state",
  })

  const [items, setItems] = useState<InvoiceItem[]>([])
  const [newItem, setNewItem] = useState<Partial<InvoiceItem>>({
    description: "",
    hsnCode: "",
    quantity: 1,
    rate: 0,
    gstRate: 18,
  })

  const handleInvoiceDetailChange = (field: keyof InvoiceDetails, value: string) => {
    setInvoiceDetails({
      ...invoiceDetails,
      [field]: value,
    })

    // If transaction type changes, recalculate all items
    if (field === "transactionType") {
      recalculateAllItems(value as TransactionType)
    }
  }

  const recalculateAllItems = (newTransactionType: TransactionType) => {
    const updatedItems = items.map((item) => {
      const baseAmount = item.quantity * item.rate
      const result = calculateGST(baseAmount, item.gstRate, newTransactionType)

      return {
        ...item,
        amount: baseAmount,
        cgst: result.cgst,
        sgst: result.sgst,
        igst: result.igst,
        total: result.totalAmount,
      }
    })

    setItems(updatedItems)
  }

  const handleNewItemChange = (field: keyof InvoiceItem, value: any) => {
    setNewItem({
      ...newItem,
      [field]: value,
    })

    // If HSN code changes, update GST rate
    if (field === "hsnCode") {
      const hsnItem = HSN_CODES.find((item) => item.code === value)
      if (hsnItem) {
        setNewItem({
          ...newItem,
          hsnCode: value,
          gstRate: hsnItem.defaultRate,
        })
      }
    }
  }

  const addItem = () => {
    if (!newItem.description || !newItem.hsnCode) {
      return
    }

    const quantity = newItem.quantity || 1
    const rate = newItem.rate || 0
    const baseAmount = quantity * rate
    const gstRate = newItem.gstRate || 18

    const result = calculateGST(baseAmount, gstRate, invoiceDetails.transactionType)

    const item: InvoiceItem = {
      id: Date.now().toString(),
      description: newItem.description || "",
      hsnCode: newItem.hsnCode || "",
      quantity,
      rate,
      amount: baseAmount,
      gstRate,
      cgst: result.cgst,
      sgst: result.sgst,
      igst: result.igst,
      total: result.totalAmount,
    }

    setItems([...items, item])
    setNewItem({
      description: "",
      hsnCode: "",
      quantity: 1,
      rate: 0,
      gstRate: 18,
    })
  }

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
    const totalCGST = items.reduce((sum, item) => sum + item.cgst, 0)
    const totalSGST = items.reduce((sum, item) => sum + item.sgst, 0)
    const totalIGST = items.reduce((sum, item) => sum + item.igst, 0)
    const grandTotal = items.reduce((sum, item) => sum + item.total, 0)

    return { subtotal, totalCGST, totalSGST, totalIGST, grandTotal }
  }

  const { subtotal, totalCGST, totalSGST, totalIGST, grandTotal } = calculateTotals()

  const printInvoice = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>GST Invoice Generator</CardTitle>
          <CardDescription>Create GST-compliant invoices for your business</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Invoice Details Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Invoice Details</h3>

              <div className="space-y-2">
                <Label htmlFor="invoiceNumber">Invoice Number</Label>
                <Input
                  id="invoiceNumber"
                  value={invoiceDetails.invoiceNumber}
                  onChange={(e) => handleInvoiceDetailChange("invoiceNumber", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="invoiceDate">Invoice Date</Label>
                <Input
                  id="invoiceDate"
                  type="date"
                  value={invoiceDetails.invoiceDate}
                  onChange={(e) => handleInvoiceDetailChange("invoiceDate", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={invoiceDetails.dueDate}
                  onChange={(e) => handleInvoiceDetailChange("dueDate", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="transactionType">Transaction Type</Label>
                <Select
                  value={invoiceDetails.transactionType}
                  onValueChange={(value) => handleInvoiceDetailChange("transactionType", value)}
                >
                  <SelectTrigger id="transactionType">
                    <SelectValue placeholder="Select Transaction Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="intra-state">Intra-State (Within State)</SelectItem>
                    <SelectItem value="inter-state">Inter-State (Between States)</SelectItem>
                    <SelectItem value="export">Export</SelectItem>
                    <SelectItem value="import">Import</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="placeOfSupply">Place of Supply</Label>
                <Input
                  id="placeOfSupply"
                  value={invoiceDetails.placeOfSupply}
                  onChange={(e) => handleInvoiceDetailChange("placeOfSupply", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Seller Details</h3>

                <div className="space-y-2">
                  <Label htmlFor="sellerName">Business Name</Label>
                  <Input
                    id="sellerName"
                    value={invoiceDetails.sellerName}
                    onChange={(e) => handleInvoiceDetailChange("sellerName", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sellerGSTIN">GSTIN</Label>
                  <Input
                    id="sellerGSTIN"
                    value={invoiceDetails.sellerGSTIN}
                    onChange={(e) => handleInvoiceDetailChange("sellerGSTIN", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sellerAddress">Address</Label>
                  <Textarea
                    id="sellerAddress"
                    value={invoiceDetails.sellerAddress}
                    onChange={(e) => handleInvoiceDetailChange("sellerAddress", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Buyer Details</h3>

                <div className="space-y-2">
                  <Label htmlFor="buyerName">Business Name</Label>
                  <Input
                    id="buyerName"
                    value={invoiceDetails.buyerName}
                    onChange={(e) => handleInvoiceDetailChange("buyerName", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="buyerGSTIN">GSTIN</Label>
                  <Input
                    id="buyerGSTIN"
                    value={invoiceDetails.buyerGSTIN}
                    onChange={(e) => handleInvoiceDetailChange("buyerGSTIN", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="buyerAddress">Address</Label>
                  <Textarea
                    id="buyerAddress"
                    value={invoiceDetails.buyerAddress}
                    onChange={(e) => handleInvoiceDetailChange("buyerAddress", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Items Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Invoice Items</h3>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>HSN/SAC</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>GST %</TableHead>
                  {invoiceDetails.transactionType === "intra-state" ? (
                    <>
                      <TableHead>CGST</TableHead>
                      <TableHead>SGST</TableHead>
                    </>
                  ) : (
                    <TableHead>IGST</TableHead>
                  )}
                  <TableHead>Total</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.description}</TableCell>
                    <TableCell>{item.hsnCode}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{formatIndianCurrency(item.rate)}</TableCell>
                    <TableCell>{formatIndianCurrency(item.amount)}</TableCell>
                    <TableCell>{item.gstRate}%</TableCell>
                    {invoiceDetails.transactionType === "intra-state" ? (
                      <>
                        <TableCell>{formatIndianCurrency(item.cgst)}</TableCell>
                        <TableCell>{formatIndianCurrency(item.sgst)}</TableCell>
                      </>
                    ) : (
                      <TableCell>{formatIndianCurrency(item.igst)}</TableCell>
                    )}
                    <TableCell>{formatIndianCurrency(item.total)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

                {/* Add New Item Row */}
                <TableRow>
                  <TableCell>
                    <Input
                      placeholder="Item description"
                      value={newItem.description}
                      onChange={(e) => handleNewItemChange("description", e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <Select value={newItem.hsnCode} onValueChange={(value) => handleNewItemChange("hsnCode", value)}>
                      <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="HSN Code" />
                      </SelectTrigger>
                      <SelectContent>
                        {HSN_CODES.map((item) => (
                          <SelectItem key={item.code} value={item.code}>
                            {item.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="1"
                      value={newItem.quantity}
                      onChange={(e) => handleNewItemChange("quantity", Number.parseInt(e.target.value))}
                      className="w-[70px]"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={newItem.rate}
                      onChange={(e) => handleNewItemChange("rate", Number.parseFloat(e.target.value))}
                      className="w-[100px]"
                    />
                  </TableCell>
                  <TableCell colSpan={invoiceDetails.transactionType === "intra-state" ? 6 : 5}>
                    <Button onClick={addItem} className="w-full">
                      <PlusCircle className="h-4 w-4 mr-2" /> Add Item
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          {/* Invoice Totals */}
          <div className="flex justify-end">
            <div className="w-full md:w-1/3 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatIndianCurrency(subtotal)}</span>
              </div>

              {invoiceDetails.transactionType === "intra-state" ? (
                <>
                  <div className="flex justify-between">
                    <span>Total CGST:</span>
                    <span>{formatIndianCurrency(totalCGST)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total SGST:</span>
                    <span>{formatIndianCurrency(totalSGST)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between">
                  <span>Total IGST:</span>
                  <span>{formatIndianCurrency(totalIGST)}</span>
                </div>
              )}

              <div className="flex justify-between font-bold pt-2 border-t">
                <span>Grand Total:</span>
                <span>{formatIndianCurrency(grandTotal)}</span>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <p className="text-sm text-muted-foreground">
            Note: This is a computer-generated invoice and does not require a signature.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={printInvoice}>
              <Printer className="h-4 w-4 mr-2" /> Print
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" /> Download PDF
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
