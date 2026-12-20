"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth"
import { useRealtimeSync } from "@/lib/realtime-sync"
import { exportUserData, importUserData, cleanupStorage } from "@/lib/storage"
import { toast } from "@/components/ui/use-toast"
import { Download, Trash2, Database, Shield, RefreshCw } from "lucide-react"
import { SyncStatus } from "./sync-status"

export function DataManagement() {
  const { user } = useAuth()
  const { syncData } = useRealtimeSync()
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const [isCleaning, setIsCleaning] = useState(false)

  const handleExportData = async () => {
    if (!user) return

    setIsExporting(true)
    try {
      const exportData = exportUserData(user.id)

      // Create and download file
      const blob = new Blob([exportData], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `fintrack-backup-${user.email}-${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: "Data Exported",
        description: "Your financial data has been exported successfully. Keep this file safe!",
      })
    } catch (error) {
      console.error("Export failed:", error)
      toast({
        title: "Export Failed",
        description: "Failed to export your data. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsExporting(false)
    }
  }

  const handleImportData = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!user || !event.target.files?.[0]) return

    setIsImporting(true)
    try {
      const file = event.target.files[0]
      const text = await file.text()

      const success = importUserData(text, user.id)

      if (success) {
        // Trigger a sync to refresh all components
        await syncData()

        toast({
          title: "Data Imported",
          description:
            "Your financial data has been imported successfully. Please refresh the page to see all changes.",
        })

        // Refresh the page to reload all data
        setTimeout(() => {
          window.location.reload()
        }, 2000)
      } else {
        throw new Error("Import validation failed")
      }
    } catch (error) {
      console.error("Import failed:", error)
      toast({
        title: "Import Failed",
        description: "Failed to import data. Please check the file format and try again.",
        variant: "destructive",
      })
    } finally {
      setIsImporting(false)
      // Reset file input
      event.target.value = ""
    }
  }

  const handleCleanupStorage = async () => {
    setIsCleaning(true)
    try {
      cleanupStorage()
      await syncData()

      toast({
        title: "Storage Cleaned",
        description: "Orphaned data has been removed and storage optimized.",
      })
    } catch (error) {
      console.error("Cleanup failed:", error)
      toast({
        title: "Cleanup Failed",
        description: "Failed to clean up storage. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsCleaning(false)
    }
  }

  const getStorageUsage = () => {
    if (typeof window === "undefined") return "Unknown"

    try {
      let totalSize = 0
      for (const key in localStorage) {
        if (key.startsWith("fintrack_")) {
          totalSize += localStorage[key].length
        }
      }

      const sizeInKB = Math.round(totalSize / 1024)
      const sizeInMB = (sizeInKB / 1024).toFixed(2)

      return sizeInKB > 1024 ? `${sizeInMB} MB` : `${sizeInKB} KB`
    } catch (error) {
      return "Unknown"
    }
  }

  if (!user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="mr-2 h-5 w-5" />
            Data Management
          </CardTitle>
          <CardDescription>Please log in to manage your data</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Sync Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <RefreshCw className="mr-2 h-5 w-5" />
                Sync Status
              </CardTitle>
              <CardDescription>Real-time data synchronization status</CardDescription>
            </div>
            <SyncStatus />
          </div>
        </CardHeader>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="mr-2 h-5 w-5" />
            Data Management
          </CardTitle>
          <CardDescription>
            Export, import, and manage your financial data. All data is stored locally on your device.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Storage Info */}
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="font-medium">Local Storage Usage</p>
              <p className="text-sm text-muted-foreground">Data stored for {user.email}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-lg">{getStorageUsage()}</p>
              <p className="text-xs text-muted-foreground">of ~5MB limit</p>
            </div>
          </div>

          {/* Export Data */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Export Data</Label>
            <p className="text-sm text-muted-foreground">
              Download a backup of all your financial data as a JSON file.
            </p>
            <Button onClick={handleExportData} disabled={isExporting} className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              {isExporting ? "Exporting..." : "Export Data"}
            </Button>
          </div>

          {/* Import Data */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Import Data</Label>
            <p className="text-sm text-muted-foreground">
              Restore your financial data from a previously exported backup file.
            </p>
            <div className="flex items-center space-x-2">
              <Input
                type="file"
                accept=".json"
                onChange={handleImportData}
                disabled={isImporting}
                className="file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:bg-primary file:text-primary-foreground"
              />
              {isImporting && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
                  Importing...
                </div>
              )}
            </div>
          </div>

          {/* Storage Cleanup */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Storage Cleanup</Label>
            <p className="text-sm text-muted-foreground">Remove orphaned data and optimize local storage usage.</p>
            <Button
              onClick={handleCleanupStorage}
              disabled={isCleaning}
              variant="outline"
              className="w-full sm:w-auto bg-transparent"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              {isCleaning ? "Cleaning..." : "Cleanup Storage"}
            </Button>
          </div>

          {/* Privacy Notice */}
          <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900 dark:text-blue-100">Privacy & Security</p>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                  All your financial data is stored locally on your device. No data is sent to external servers. Your
                  Gmail address is only used for account identification and remains private.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
