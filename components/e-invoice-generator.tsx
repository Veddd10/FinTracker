"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import {
  type DocumentType,
  type EInvoice,
  STATE_CODES,
  generateIRN,
  generateQRCodeUrl,
  validateGSTIN,
} from "@/lib/e-invoice-utils"
import { formatIndianCurrency } from "@/lib/gst-utils"
import { AlertCircle, CheckCircle2, Download, FileText, QrCode } from "lucide-react"

export function EInvoiceGenerator() {
  const [activeTab, setActiveTab] = useState("details")
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [generationStatus, setGenerationStatus] = useState<"idle" | "generating" | "success" | "error">("idle")

  const [invoice, setInvoice] = useState<Partial<EInvoice>>({
    documentType: "INV",
    invoiceDate: new Date().toISOString().split("T")[0],
    supplierGstin: "",
    supplierLegalName: "",
    supplierAddress: "",
    supplierPlace: "",
    supplierPincode: "",
    supplierStateCode: "",
    recipientGstin: "",
    recipientLegalName: "",
    recipientAddress: "",
    recipientPlace: "",
    recipientPincode: "",
    recipientStateCode: "",
    totalTaxableValue: 0,
    cgstAmount: 0,
    sgstAmount: 0,
    igstAmount: 0,
    totalInvoiceValue: 0,
  })

  const [generatedInvoice, setGeneratedInvoice] = useState<EInvoice | null>(null)

  const handleInputChange = (field: keyof EInvoice, value: string | number) => {
    setInvoice({
      ...invoice,
      [field]: value,
    })

    // Clear error for this field if it exists
    if (formErrors[field]) {
      const newErrors = { ...formErrors }
      delete newErrors[field]
      setFormErrors(newErrors)
    }

    // Auto-populate state code from GSTIN
    if (field === "supplierGstin" && typeof value === "string" && value.length >= 2) {
      setInvoice({
        ...invoice,
        supplierGstin: value,
        supplierStateCode: value.substring(0, 2),
      })
    }

    if (field === "recipientGstin" && typeof value === "string" && value.length >= 2) {
      setInvoice({
        ...invoice,
        recipientGstin: value,
        recipientStateCode: value.substring(0, 2),
      })
    }

    // Calculate tax amounts based on taxable value
    if (field === "totalTaxableValue") {
      const taxableValue = Number(value)
      const isInterState = invoice.supplierStateCode !== invoice.recipientStateCode

      // Assuming 18% GST for simplicity
      const gstRate = 18
      const gstAmount = (taxableValue * gstRate) / 100

      if (isInterState) {
        setInvoice({
          ...invoice,
          totalTaxableValue: taxableValue,
          igstAmount: gstAmount,
          cgstAmount: 0,
          sgstAmount: 0,
          totalInvoiceValue: taxableValue + gstAmount,
        })
      } else {
        const halfGst = gstAmount / 2
        setInvoice({
          ...invoice,
          totalTaxableValue: taxableValue,
          igstAmount: 0,
          cgstAmount: halfGst,
          sgstAmount: halfGst,
          totalInvoiceValue: taxableValue + gstAmount,
        })
      }
    }
  }

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    // Required fields
    const requiredFields: (keyof EInvoice)[] = [
      "documentType",
      "invoiceDate",
      "supplierGstin",
      "supplierLegalName",
      "supplierAddress",
      "supplierPlace",
      "supplierPincode",
      "supplierStateCode",
      "recipientGstin",
      "recipientLegalName",
      "recipientAddress",
      "recipientPlace",
      "recipientPincode",
      "recipientStateCode",
      "totalTaxableValue",
    ]

    requiredFields.forEach((field) => {
      if (!invoice[field]) {
        errors[field] = "This field is required"
      }
    })

    // Validate GSTIN format
    if (invoice.supplierGstin && !validateGSTIN(invoice.supplierGstin as string)) {
      errors.supplierGstin = "Invalid GSTIN format"
    }

    if (invoice.recipientGstin && !validateGSTIN(invoice.recipientGstin as string)) {
      errors.recipientGstin = "Invalid GSTIN format"
    }

    // Validate pincode
    if (invoice.supplierPincode && !/^\d{6}$/.test(invoice.supplierPincode as string)) {
      errors.supplierPincode = "Pincode must be 6 digits"
    }

    if (invoice.recipientPincode && !/^\d{6}$/.test(invoice.recipientPincode as string)) {
      errors.recipientPincode = "Pincode must be 6 digits"
    }

    // Validate amount
    if (invoice.totalTaxableValue && Number(invoice.totalTaxableValue) <= 0) {
      errors.totalTaxableValue = "Amount must be greater than zero"
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const generateEInvoice = () => {
    if (!validateForm()) {
      return
    }

    setGenerationStatus("generating")

    // Simulate API call to IRP (Invoice Registration Portal)
    setTimeout(() => {
      try {
        const irn = generateIRN()
        const qrCodeUrl = generateQRCodeUrl(irn)

        const newInvoice: EInvoice = {
          id: `EI${Date.now()}`,
          irn,
          invoiceNumber: `INV/${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}/${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
          invoiceDate: invoice.invoiceDate as string,
          documentType: invoice.documentType as DocumentType,
          supplierGstin: invoice.supplierGstin as string,
          supplierLegalName: invoice.supplierLegalName as string,
          supplierTradeName: invoice.supplierTradeName,
          supplierAddress: invoice.supplierAddress as string,
          supplierPlace: invoice.supplierPlace as string,
          supplierPincode: invoice.supplierPincode as string,
          supplierStateCode: invoice.supplierStateCode as string,
          recipientGstin: invoice.recipientGstin as string,
          recipientLegalName: invoice.recipientLegalName as string,
          recipientTradeName: invoice.recipientTradeName,
          recipientAddress: invoice.recipientAddress as string,
          recipientPlace: invoice.recipientPlace as string,
          recipientPincode: invoice.recipientPincode as string,
          recipientStateCode: invoice.recipientStateCode as string,
          totalTaxableValue: Number(invoice.totalTaxableValue),
          cgstAmount: Number(invoice.cgstAmount),
          sgstAmount: Number(invoice.sgstAmount),
          igstAmount: Number(invoice.igstAmount),
          totalInvoiceValue: Number(invoice.totalInvoiceValue),
          status: "generated",
          acknowledgedOn: new Date().toISOString(),
          qrCodeUrl,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }

        setGeneratedInvoice(newInvoice)
        setGenerationStatus("success")
        setActiveTab("preview")
      } catch (error) {
        console.error("Error generating e-invoice:", error)
        setGenerationStatus("error")
      }
    }, 2000)
  }

  const resetForm = () => {
    setInvoice({
      documentType: "INV",
      invoiceDate: new Date().toISOString().split("T")[0],
      supplierGstin: "",
      supplierLegalName: "",
      supplierAddress: "",
      supplierPlace: "",
      supplierPincode: "",
      supplierStateCode: "",
      recipientGstin: "",
      recipientLegalName: "",
      recipientAddress: "",
      recipientPlace: "",
      recipientPincode: "",
      recipientStateCode: "",
      totalTaxableValue: 0,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      totalInvoiceValue: 0,
    })
    setFormErrors({})
    setGenerationStatus("idle")
    setGeneratedInvoice(null)
    setActiveTab("details")
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>E-Invoice Generator</CardTitle>
        <CardDescription>Generate GST e-invoices for businesses with turnover above ₹5 crore</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Invoice Details</TabsTrigger>
            <TabsTrigger value="parties">Supplier & Recipient</TabsTrigger>
            <TabsTrigger value="preview" disabled={!generatedInvoice}>
              Preview & Download
            </TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="documentType">Document Type</Label>
                  <Select
                    value={invoice.documentType as string}
                    onValueChange={(value) => handleInputChange("documentType", value)}
                  >
                    <SelectTrigger id="documentType">
                      <SelectValue placeholder="Select Document Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INV">Invoice</SelectItem>
                      <SelectItem value="CRN">Credit Note</SelectItem>
                      <SelectItem value="DBN">Debit Note</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.documentType && <p className="text-sm text-red-500">{formErrors.documentType}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="invoiceDate">Invoice Date</Label>
                  <Input
                    id="invoiceDate"
                    type="date"
                    value={invoice.invoiceDate}
                    onChange={(e) => handleInputChange("invoiceDate", e.target.value)}
                  />
                  {formErrors.invoiceDate && <p className="text-sm text-red-500">{formErrors.invoiceDate}</p>}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="totalTaxableValue">Taxable Value (₹)</Label>
                  <Input
                    id="totalTaxableValue"
                    type="number"
                    min="0"
                    step="0.01"
                    value={invoice.totalTaxableValue || ""}
                    onChange={(e) => handleInputChange("totalTaxableValue", Number.parseFloat(e.target.value))}
                  />
                  {formErrors.totalTaxableValue && (
                    <p className="text-sm text-red-500">{formErrors.totalTaxableValue}</p>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="cgstAmount">CGST (₹)</Label>
                    <Input
                      id="cgstAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={invoice.cgstAmount || ""}
                      readOnly
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sgstAmount">SGST (₹)</Label>
                    <Input
                      id="sgstAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={invoice.sgstAmount || ""}
                      readOnly
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="igstAmount">IGST (₹)</Label>
                    <Input
                      id="igstAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={invoice.igstAmount || ""}
                      readOnly
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="totalInvoiceValue">Total Invoice Value (₹)</Label>
                  <Input
                    id="totalInvoiceValue"
                    type="number"
                    min="0"
                    step="0.01"
                    value={invoice.totalInvoiceValue || ""}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={resetForm}>
                Reset
              </Button>
              <Button onClick={() => setActiveTab("parties")}>Next: Supplier & Recipient</Button>
            </div>
          </TabsContent>

          <TabsContent value="parties" className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Supplier Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Supplier Details</h3>

                <div className="space-y-2">
                  <Label htmlFor="supplierGstin">GSTIN</Label>
                  <Input
                    id="supplierGstin"
                    value={invoice.supplierGstin || ""}
                    onChange={(e) => handleInputChange("supplierGstin", e.target.value)}
                    placeholder="e.g., 27AAAAA0000A1Z5"
                  />
                  {formErrors.supplierGstin && <p className="text-sm text-red-500">{formErrors.supplierGstin}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="supplierLegalName">Legal Name</Label>
                  <Input
                    id="supplierLegalName"
                    value={invoice.supplierLegalName || ""}
                    onChange={(e) => handleInputChange("supplierLegalName", e.target.value)}
                  />
                  {formErrors.supplierLegalName && (
                    <p className="text-sm text-red-500">{formErrors.supplierLegalName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="supplierTradeName">Trade Name (Optional)</Label>
                  <Input
                    id="supplierTradeName"
                    value={invoice.supplierTradeName || ""}
                    onChange={(e) => handleInputChange("supplierTradeName", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="supplierAddress">Address</Label>
                  <Textarea
                    id="supplierAddress"
                    value={invoice.supplierAddress || ""}
                    onChange={(e) => handleInputChange("supplierAddress", e.target.value)}
                  />
                  {formErrors.supplierAddress && <p className="text-sm text-red-500">{formErrors.supplierAddress}</p>}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="supplierPlace">Place</Label>
                    <Input
                      id="supplierPlace"
                      value={invoice.supplierPlace || ""}
                      onChange={(e) => handleInputChange("supplierPlace", e.target.value)}
                    />
                    {formErrors.supplierPlace && <p className="text-sm text-red-500">{formErrors.supplierPlace}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="supplierPincode">Pincode</Label>
                    <Input
                      id="supplierPincode"
                      value={invoice.supplierPincode || ""}
                      onChange={(e) => handleInputChange("supplierPincode", e.target.value)}
                    />
                    {formErrors.supplierPincode && <p className="text-sm text-red-500">{formErrors.supplierPincode}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="supplierStateCode">State</Label>
                  <Select
                    value={invoice.supplierStateCode as string}
                    onValueChange={(value) => handleInputChange("supplierStateCode", value)}
                  >
                    <SelectTrigger id="supplierStateCode">
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      {STATE_CODES.map((state) => (
                        <SelectItem key={state.code} value={state.code}>
                          {state.name} ({state.code})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formErrors.supplierStateCode && (
                    <p className="text-sm text-red-500">{formErrors.supplierStateCode}</p>
                  )}
                </div>
              </div>

              {/* Recipient Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Recipient Details</h3>

                <div className="space-y-2">
                  <Label htmlFor="recipientGstin">GSTIN</Label>
                  <Input
                    id="recipientGstin"
                    value={invoice.recipientGstin || ""}
                    onChange={(e) => handleInputChange("recipientGstin", e.target.value)}
                    placeholder="e.g., 29BBBBB0000B1Z5"
                  />
                  {formErrors.recipientGstin && <p className="text-sm text-red-500">{formErrors.recipientGstin}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recipientLegalName">Legal Name</Label>
                  <Input
                    id="recipientLegalName"
                    value={invoice.recipientLegalName || ""}
                    onChange={(e) => handleInputChange("recipientLegalName", e.target.value)}
                  />
                  {formErrors.recipientLegalName && (
                    <p className="text-sm text-red-500">{formErrors.recipientLegalName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recipientTradeName">Trade Name (Optional)</Label>
                  <Input
                    id="recipientTradeName"
                    value={invoice.recipientTradeName || ""}
                    onChange={(e) => handleInputChange("recipientTradeName", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recipientAddress">Address</Label>
                  <Textarea
                    id="recipientAddress"
                    value={invoice.recipientAddress || ""}
                    onChange={(e) => handleInputChange("recipientAddress", e.target.value)}
                  />
                  {formErrors.recipientAddress && <p className="text-sm text-red-500">{formErrors.recipientAddress}</p>}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="recipientPlace">Place</Label>
                    <Input
                      id="recipientPlace"
                      value={invoice.recipientPlace || ""}
                      onChange={(e) => handleInputChange("recipientPlace", e.target.value)}
                    />
                    {formErrors.recipientPlace && <p className="text-sm text-red-500">{formErrors.recipientPlace}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recipientPincode">Pincode</Label>
                    <Input
                      id="recipientPincode"
                      value={invoice.recipientPincode || ""}
                      onChange={(e) => handleInputChange("recipientPincode", e.target.value)}
                    />
                    {formErrors.recipientPincode && (
                      <p className="text-sm text-red-500">{formErrors.recipientPincode}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recipientStateCode">State</Label>
                  <Select
                    value={invoice.recipientStateCode as string}
                    onValueChange={(value) => handleInputChange("recipientStateCode", value)}
                  >
                    <SelectTrigger id="recipientStateCode">
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      {STATE_CODES.map((state) => (
                        <SelectItem key={state.code} value={state.code}>
                          {state.name} ({state.code})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formErrors.recipientStateCode && (
                    <p className="text-sm text-red-500">{formErrors.recipientStateCode}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-2 mt-6">
              <Button variant="outline" onClick={() => setActiveTab("details")}>
                Back: Invoice Details
              </Button>
              <Button onClick={generateEInvoice} disabled={generationStatus === "generating"}>
                {generationStatus === "generating" ? "Generating..." : "Generate E-Invoice"}
              </Button>
            </div>

            {generationStatus === "error" && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Failed to generate e-invoice. Please check your inputs and try again.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>

          <TabsContent value="preview" className="space-y-6 mt-4">
            {generatedInvoice && (
              <>
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertTitle className="text-green-800">E-Invoice Generated Successfully</AlertTitle>
                  <AlertDescription className="text-green-700">
                    Your e-invoice has been generated and acknowledged by the Invoice Registration Portal (IRP).
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="md:col-span-2">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">E-Invoice Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">IRN</TableCell>
                            <TableCell className="font-mono text-sm break-all">{generatedInvoice.irn}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Invoice Number</TableCell>
                            <TableCell>{generatedInvoice.invoiceNumber}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Invoice Date</TableCell>
                            <TableCell>{generatedInvoice.invoiceDate}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Document Type</TableCell>
                            <TableCell>
                              {generatedInvoice.documentType === "INV" && "Invoice"}
                              {generatedInvoice.documentType === "CRN" && "Credit Note"}
                              {generatedInvoice.documentType === "DBN" && "Debit Note"}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Acknowledged On</TableCell>
                            <TableCell>{new Date(generatedInvoice.acknowledgedOn || "").toLocaleString()}</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">QR Code</CardTitle>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                      {generatedInvoice.qrCodeUrl && (
                        <img
                          src={generatedInvoice.qrCodeUrl || "/placeholder.svg"}
                          alt="E-Invoice QR Code"
                          className="w-32 h-32 border rounded"
                        />
                      )}
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Supplier Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p>
                          <span className="font-medium">Name:</span> {generatedInvoice.supplierLegalName}
                        </p>
                        {generatedInvoice.supplierTradeName && (
                          <p>
                            <span className="font-medium">Trade Name:</span> {generatedInvoice.supplierTradeName}
                          </p>
                        )}
                        <p>
                          <span className="font-medium">GSTIN:</span> {generatedInvoice.supplierGstin}
                        </p>
                        <p>
                          <span className="font-medium">Address:</span> {generatedInvoice.supplierAddress}
                        </p>
                        <p>
                          <span className="font-medium">Place:</span> {generatedInvoice.supplierPlace},{" "}
                          {generatedInvoice.supplierPincode}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Recipient Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p>
                          <span className="font-medium">Name:</span> {generatedInvoice.recipientLegalName}
                        </p>
                        {generatedInvoice.recipientTradeName && (
                          <p>
                            <span className="font-medium">Trade Name:</span> {generatedInvoice.recipientTradeName}
                          </p>
                        )}
                        <p>
                          <span className="font-medium">GSTIN:</span> {generatedInvoice.recipientGstin}
                        </p>
                        <p>
                          <span className="font-medium">Address:</span> {generatedInvoice.recipientAddress}
                        </p>
                        <p>
                          <span className="font-medium">Place:</span> {generatedInvoice.recipientPlace},{" "}
                          {generatedInvoice.recipientPincode}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Invoice Value Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Taxable Value</TableCell>
                          <TableCell>{formatIndianCurrency(generatedInvoice.totalTaxableValue)}</TableCell>
                        </TableRow>
                        {generatedInvoice.cgstAmount > 0 && (
                          <TableRow>
                            <TableCell className="font-medium">CGST</TableCell>
                            <TableCell>{formatIndianCurrency(generatedInvoice.cgstAmount)}</TableCell>
                          </TableRow>
                        )}
                        {generatedInvoice.sgstAmount > 0 && (
                          <TableRow>
                            <TableCell className="font-medium">SGST</TableCell>
                            <TableCell>{formatIndianCurrency(generatedInvoice.sgstAmount)}</TableCell>
                          </TableRow>
                        )}
                        {generatedInvoice.igstAmount > 0 && (
                          <TableRow>
                            <TableCell className="font-medium">IGST</TableCell>
                            <TableCell>{formatIndianCurrency(generatedInvoice.igstAmount)}</TableCell>
                          </TableRow>
                        )}
                        <TableRow>
                          <TableCell className="font-medium">Total Invoice Value</TableCell>
                          <TableCell className="font-bold">
                            {formatIndianCurrency(generatedInvoice.totalInvoiceValue)}
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <div className="flex justify-between gap-2">
                  <Button variant="outline" onClick={resetForm}>
                    Create New E-Invoice
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <FileText className="h-4 w-4 mr-2" /> View JSON
                    </Button>
                    <Button variant="outline">
                      <QrCode className="h-4 w-4 mr-2" /> Download QR
                    </Button>
                    <Button>
                      <Download className="h-4 w-4 mr-2" /> Download E-Invoice
                    </Button>
                  </div>
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <p className="text-sm text-muted-foreground">
          Note: E-invoicing is mandatory for businesses with turnover above ₹5 crore.
        </p>
      </CardFooter>
    </Card>
  )
}
