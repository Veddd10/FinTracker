"use client"

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth"
import { useLanguage } from "@/lib/language-context"
import { FileText, HelpCircle, LifeBuoy, Mail, Phone, Clock, Upload, Copy, CheckCircle2, Trash2 } from "lucide-react"

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

const SUPPORT_EMAIL = "support@fintrack.com"
const SUPPORT_PHONE = "+9118001234567"
const SUPPORT_PHONE_DISPLAY = "+91 1800-123-4567"

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024
const ALLOWED_ATTACHMENT_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]

type SupportRequest = {
  ref: string
  subject: string
  message: string
  fileName: string | null
  createdAt: string
}

// Support is open Mon-Fri 9-8, Sat 10-6, Sun closed (India time)
const isSupportOpenNow = (): boolean => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date())

  const weekday = parts.find((p) => p.type === "weekday")?.value
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0)

  if (weekday === "Sun") return false
  if (weekday === "Sat") return hour >= 10 && hour < 18
  return hour >= 9 && hour < 20
}

export default function HelpPage() {
  const { user } = useAuth()
  const { language, t } = useLanguage()
  const locale = language === "hi" ? "hi-IN" : "en-US"

  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sentRef, setSentRef] = useState<string | null>(null)
  const [requests, setRequests] = useState<SupportRequest[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const storageKey = `fintrack_support_${user?.id ?? "guest"}`
  const supportOpen = isSupportOpenNow()

  // Load this user's saved requests from this browser
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      setRequests(saved ? JSON.parse(saved) : [])
    } catch (error) {
      console.error("Could not read saved support requests:", error)
      setRequests([])
    }
  }, [storageKey])

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const chosen = e.target.files?.[0]
    // Clear the input so choosing the same file again still triggers a change
    e.target.value = ""
    if (!chosen) return

    if (!ALLOWED_ATTACHMENT_TYPES.includes(chosen.type)) {
      toast({ title: t("help.errFileType"), variant: "destructive" })
      return
    }
    if (chosen.size > MAX_ATTACHMENT_BYTES) {
      toast({ title: t("help.errFileSize"), variant: "destructive" })
      return
    }
    setFile(chosen)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL)
      toast({ title: t("help.copied"), description: t("help.copiedDesc") })
    } catch (error) {
      console.error("Could not copy email:", error)
      toast({ title: t("help.copyFailed"), variant: "destructive" })
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedSubject = subject.trim()
    const trimmedMessage = message.trim()

    if (!trimmedSubject) {
      toast({ title: t("help.errSubject"), variant: "destructive" })
      return
    }
    if (trimmedMessage.length < 10) {
      toast({ title: t("help.errMessage"), variant: "destructive" })
      return
    }

    setIsSubmitting(true)
    try {
      const request: SupportRequest = {
        ref: `FT-${Date.now().toString(36).toUpperCase()}`,
        subject: trimmedSubject,
        message: trimmedMessage,
        fileName: file ? file.name : null,
        createdAt: new Date().toISOString(),
      }

      const updated = [request, ...requests]
      localStorage.setItem(storageKey, JSON.stringify(updated))
      setRequests(updated)
      setSentRef(request.ref)

      setSubject("")
      setMessage("")
      setFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ""

      toast({ title: t("help.sentTitle"), description: t("help.sentDesc").replace("{ref}", request.ref) })
    } catch (error) {
      console.error("Could not save support request:", error)
      toast({ title: t("help.saveFailed"), description: t("help.saveFailedDesc"), variant: "destructive" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <LifeBuoy className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            {t("help.title")}{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("help.titleHighlight")}
            </span>
          </h1>
          <p className="text-muted-foreground">{t("help.desc")}</p>
        </div>
      </div>

      <Tabs defaultValue="support" className="space-y-4">
        <TabsList className="inline-flex flex-wrap rounded-full bg-background/70 p-1 backdrop-blur-md">
          <TabsTrigger value="support" className="rounded-full">
            <LifeBuoy className="mr-2 h-4 w-4" />
            {t("help.tabSupport")}
          </TabsTrigger>
          <TabsTrigger value="documentation" asChild className="rounded-full">
            <Link href="/dashboard/documentation">
              <FileText className="mr-2 h-4 w-4" />
              {t("help.tabDocs")}
            </Link>
          </TabsTrigger>
          <TabsTrigger value="faq" asChild className="rounded-full">
            <Link href="/dashboard/faq">
              <HelpCircle className="mr-2 h-4 w-4" />
              {t("help.tabFaq")}
            </Link>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="support" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-6 md:col-span-2">
              {sentRef ? (
                <Card className={glassCard}>
                  <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                      <CheckCircle2 className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="text-2xl font-black">{t("help.sentTitle")}</h2>
                    <p className="text-muted-foreground">{t("help.sentDesc").replace("{ref}", sentRef)}</p>
                    <Button
                      onClick={() => setSentRef(null)}
                      className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
                    >
                      {t("help.newRequest")}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className={glassCard}>
                  <CardHeader>
                    <CardTitle className="text-xl font-black">{t("help.formTitle")}</CardTitle>
                    <CardDescription>{t("help.formDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                      <div className="space-y-2">
                        <Label htmlFor="subject">{t("help.subject")}</Label>
                        <Input
                          id="subject"
                          className="rounded-xl"
                          placeholder={t("help.subjectPh")}
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">{t("help.message")}</Label>
                        <Textarea
                          id="message"
                          className="rounded-xl"
                          placeholder={t("help.messagePh")}
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t("help.attachment")}</Label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => fileInputRef.current?.click()}
                            className="rounded-full bg-transparent hover:bg-violet-500/10"
                          >
                            <Upload className="mr-2 h-4 w-4 text-violet-500" />
                            {t("help.chooseFile")}
                          </Button>
                          {file && (
                            <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/50 py-1 pl-3 pr-1 text-sm">
                              <span className="max-w-[220px] truncate">{file.name}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => setFile(null)}
                                className="h-7 w-7 rounded-full text-rose-500 hover:bg-rose-500/10"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span className="sr-only">{t("prof.remove")}</span>
                              </Button>
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{t("help.attachHint")}</p>
                        <p className="text-xs text-muted-foreground">{t("help.attachLimit")}</p>
                      </div>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
                      >
                        {isSubmitting ? t("help.submitting") : t("help.submit")}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}

              {/* Requests saved in this browser */}
              <Card className={glassCard}>
                <CardHeader>
                  <CardTitle className="text-lg font-black">{t("help.myRequests")}</CardTitle>
                  <CardDescription>{t("help.myRequestsDesc")}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {requests.length === 0 ? (
                    <p className="py-6 text-center text-sm text-muted-foreground">{t("help.noRequests")}</p>
                  ) : (
                    requests.map((request) => (
                      <div
                        key={request.ref}
                        className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-background/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <div className="font-semibold">{request.subject}</div>
                          <div className="text-xs text-muted-foreground">
                            {request.ref} · {new Date(request.createdAt).toLocaleString(locale)}
                            {request.fileName ? ` · ${request.fileName}` : ""}
                          </div>
                        </div>
                        <span className="inline-flex w-fit rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-300">
                          {t("help.statusSaved")}
                        </span>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className={glassCard}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between gap-2 text-lg font-black">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-violet-500" />
                      {t("help.hoursTitle")}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        supportOpen
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                          : "bg-rose-500/15 text-rose-600 dark:text-rose-300"
                      }`}
                    >
                      {supportOpen ? t("help.openNow") : t("help.closedNow")}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>{t("help.monFri")}</span>
                    <span>{t("help.hoursWeekday")}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>{t("help.sat")}</span>
                    <span>{t("help.hoursSat")}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>{t("help.sun")}</span>
                    <span>{t("help.closed")}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className={glassCard}>
                <CardHeader>
                  <CardTitle className="text-lg font-black">{t("help.contactTitle")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-border/60 bg-background/50 p-3">
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="flex min-w-0 items-center gap-2 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-300"
                    >
                      <Mail className="h-4 w-4 flex-shrink-0 text-violet-500" />
                      <span className="truncate">{SUPPORT_EMAIL}</span>
                    </a>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopyEmail}
                      className="rounded-full hover:bg-cyan-500/10"
                    >
                      <Copy className="mr-1 h-3.5 w-3.5 text-cyan-500" />
                      {t("help.copy")}
                    </Button>
                  </div>
                  <a
                    href={`tel:${SUPPORT_PHONE}`}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-border/60 bg-background/50 p-3 text-sm font-medium hover:text-violet-600 dark:hover:text-violet-300"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-cyan-500" />
                      {SUPPORT_PHONE_DISPLAY}
                    </span>
                    <span className="text-xs text-muted-foreground">{t("help.callLabel")}</span>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}