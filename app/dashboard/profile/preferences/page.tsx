"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth"
import { useCurrency } from "@/lib/currency-context"
import { useLanguage, type Language } from "@/lib/language-context"
import { Settings, User, Save } from "lucide-react"

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

// Dark mode is stored by the theme system, not here, so it is not part of these preferences
const DEFAULT_PREFERENCES = {
  twoFactorEnabled: true,
  emailNotifications: true,
  pushNotifications: false,
  marketingEmails: false,
  publicProfile: false,
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",
}

type Preferences = typeof DEFAULT_PREFERENCES

function SettingRow({
  id,
  title,
  description,
  checked,
  onCheckedChange,
}: {
  id: string
  title: string
  description: string
  checked: boolean
  onCheckedChange: (value: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-background/50 p-4">
      <div>
        <Label htmlFor={id} className="font-medium">
          {title}
        </Label>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}

export default function PreferencesPage() {
  const { user } = useAuth()
  const { currency, setCurrency } = useCurrency()
  const { language, setLanguage, t } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES)

  // Load this user's saved preferences once the user is known
  useEffect(() => {
    if (!user) return
    try {
      const saved = localStorage.getItem(`fintrack_prefs_${user.id}`)
      if (saved) {
        const { darkMode: _ignored, ...rest } = JSON.parse(saved)
        setPreferences({ ...DEFAULT_PREFERENCES, ...rest })
      }
    } catch (error) {
      console.error("Could not read saved preferences:", error)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  const persist = (next: Preferences): boolean => {
    if (!user) return false
    try {
      localStorage.setItem(`fintrack_prefs_${user.id}`, JSON.stringify(next))
      return true
    } catch (error) {
      console.error("Preferences save failed:", error)
      return false
    }
  }

  // Every switch and dropdown saves straight away, so it works without pressing Save
  const handlePreferenceChange = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    if (!user) {
      toast({ title: t("prefs.notSignedIn"), description: t("prefs.loginToSave"), variant: "destructive" })
      return
    }
    const next = { ...preferences, [key]: value }
    setPreferences(next)
    if (persist(next)) {
      toast({ title: t("prefs.updated") })
    } else {
      toast({ title: t("prefs.saveFailed"), description: t("prefs.saveFailedDesc"), variant: "destructive" })
    }
  }

  // Push notifications need the browser's permission, so ask for it before switching on
  const handlePushToggle = async (checked: boolean) => {
    if (!checked) {
      handlePreferenceChange("pushNotifications", false)
      return
    }

    if (typeof window === "undefined" || !("Notification" in window)) {
      toast({ title: t("prefs.pushUnsupported"), description: t("prefs.pushUnsupportedDesc"), variant: "destructive" })
      return
    }

    let permission = Notification.permission
    if (permission === "default") {
      permission = await Notification.requestPermission()
    }

    if (permission !== "granted") {
      toast({ title: t("prefs.pushBlocked"), description: t("prefs.pushBlockedDesc"), variant: "destructive" })
      return
    }

    handlePreferenceChange("pushNotifications", true)
    try {
      new Notification("FinTrack", { body: t("prefs.pushOnDesc") })
    } catch (error) {
      console.error("Could not show test notification:", error)
    }
  }

  const handleDarkModeChange = (checked: boolean) => {
    setTheme(checked ? "dark" : "light")
    toast({ title: t("prefs.updated") })
  }

  // Language applies immediately, so the whole app switches as soon as you pick it
  const handleLanguageChange = (value: string) => {
    setLanguage(value as Language)
  }

  const handleSave = () => {
    if (!user) {
      toast({ title: t("prefs.notSignedIn"), description: t("prefs.loginToSave"), variant: "destructive" })
      return
    }
    if (persist(preferences)) {
      toast({ title: t("prefs.saved"), description: t("prefs.updated") })
    } else {
      toast({ title: t("prefs.saveFailed"), description: t("prefs.saveFailedDesc"), variant: "destructive" })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <Settings className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("prefs.title")}
            </span>
          </h1>
          <p className="text-muted-foreground">{t("prefs.desc")}</p>
        </div>
      </div>

      <Tabs defaultValue="preferences">
        <TabsList className="inline-flex rounded-full bg-background/70 p-1 backdrop-blur-md">
          <TabsTrigger value="personal" asChild className="rounded-full">
            <Link href="/dashboard/profile">
              <User className="mr-2 h-4 w-4" />
              {t("prefs.tabPersonal")}
            </Link>
          </TabsTrigger>
          <TabsTrigger value="preferences" className="rounded-full">
            <Settings className="mr-2 h-4 w-4" />
            {t("prefs.tabPrefs")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-6">
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-xl font-black">{t("prefs.security")}</CardTitle>
            <CardDescription>{t("prefs.securityDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SettingRow
              id="twoFactorEnabled"
              title={t("prefs.twoFactor")}
              description={t("prefs.twoFactorDesc")}
              checked={preferences.twoFactorEnabled}
              onCheckedChange={(checked) => handlePreferenceChange("twoFactorEnabled", checked)}
            />
            <SettingRow
              id="publicProfile"
              title={t("prefs.publicProfile")}
              description={t("prefs.publicProfileDesc")}
              checked={preferences.publicProfile}
              onCheckedChange={(checked) => handlePreferenceChange("publicProfile", checked)}
            />
          </CardContent>
        </Card>

        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-xl font-black">{t("prefs.notifications")}</CardTitle>
            <CardDescription>{t("prefs.notificationsDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SettingRow
              id="emailNotifications"
              title={t("prefs.emailNotif")}
              description={t("prefs.emailNotifDesc")}
              checked={preferences.emailNotifications}
              onCheckedChange={(checked) => handlePreferenceChange("emailNotifications", checked)}
            />
            <SettingRow
              id="pushNotifications"
              title={t("prefs.pushNotif")}
              description={t("prefs.pushNotifDesc")}
              checked={preferences.pushNotifications}
              onCheckedChange={handlePushToggle}
            />
            <SettingRow
              id="marketingEmails"
              title={t("prefs.marketing")}
              description={t("prefs.marketingDesc")}
              checked={preferences.marketingEmails}
              onCheckedChange={(checked) => handlePreferenceChange("marketingEmails", checked)}
            />
          </CardContent>
        </Card>

        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-xl font-black">{t("prefs.display")}</CardTitle>
            <CardDescription>{t("prefs.displayDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>{t("prefs.language")}</Label>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="en">{t("prefs.english")}</SelectItem>
                    <SelectItem value="hi">{t("prefs.hindi")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t("prefs.currency")}</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="INR">Indian Rupee (₹)</SelectItem>
                    <SelectItem value="USD">US Dollar ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t("prefs.timezone")}</Label>
                <Select
                  value={preferences.timezone}
                  onValueChange={(value) => handlePreferenceChange("timezone", value)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                    <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                    <SelectItem value="Europe/London">Europe/London (GMT)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t("prefs.dateFormat")}</Label>
                <Select
                  value={preferences.dateFormat}
                  onValueChange={(value) => handlePreferenceChange("dateFormat", value)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Separator />
            <SettingRow
              id="darkMode"
              title={t("prefs.darkMode")}
              description={t("prefs.darkModeDesc")}
              checked={resolvedTheme === "dark"}
              onCheckedChange={handleDarkModeChange}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
          >
            <Save className="mr-2 h-4 w-4" />
            {t("prefs.saveAll")}
          </Button>
        </div>
      </div>
    </div>
  )
}