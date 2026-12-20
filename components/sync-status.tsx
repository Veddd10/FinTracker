"use client"

import { useRealtimeSync } from "@/lib/realtime-sync"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Wifi, WifiOff, RefreshCw, CheckCircle, Clock } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

export function SyncStatus() {
  const { isOnline, lastSync, pendingChanges, syncData } = useRealtimeSync()

  const handleManualSync = async () => {
    try {
      await syncData()
      toast({
        title: "Sync Complete",
        description: "Your data has been synchronized successfully.",
      })
    } catch (error) {
      toast({
        title: "Sync Failed",
        description: "Failed to synchronize data. Please try again.",
        variant: "destructive",
      })
    }
  }

  const formatLastSync = (date: Date | null) => {
    if (!date) return "Never"

    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`

    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`

    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  }

  return (
    <div className="flex items-center space-x-2">
      {/* Online/Offline Status */}
      <Badge variant={isOnline ? "default" : "destructive"} className="flex items-center space-x-1">
        {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
        <span>{isOnline ? "Online" : "Offline"}</span>
      </Badge>

      {/* Pending Changes */}
      {pendingChanges > 0 && (
        <Badge variant="outline" className="flex items-center space-x-1">
          <Clock className="h-3 w-3" />
          <span>{pendingChanges} pending</span>
        </Badge>
      )}

      {/* Last Sync */}
      {lastSync && (
        <Badge variant="outline" className="flex items-center space-x-1">
          <CheckCircle className="h-3 w-3" />
          <span>Synced {formatLastSync(lastSync)}</span>
        </Badge>
      )}

      {/* Manual Sync Button */}
      <Button variant="ghost" size="sm" onClick={handleManualSync} disabled={!isOnline} className="h-6 px-2">
        <RefreshCw className="h-3 w-3" />
      </Button>
    </div>
  )
}
