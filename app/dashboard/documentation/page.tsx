"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "@/components/ui/use-toast"
import { useLanguage } from "@/lib/language-context"
import { Search, BookOpen, Code, FileText, Download, ArrowRight, Sparkles } from "lucide-react"

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

type TabKey = "guides" | "api" | "resources"

// Guide ids; their text lives in the language file under doc.<id>.*
const GUIDES = [
  { id: "g1", group: "start" },
  { id: "g2", group: "start" },
  { id: "g3", group: "start" },
  { id: "g4", group: "advanced" },
  { id: "g5", group: "advanced" },
  { id: "g6", group: "advanced" },
] as const

const API_ITEMS = [
  { id: "api1", method: "GET", path: "/api/transactions" },
  { id: "api2", method: "PUT", path: "/api/transactions" },
  { id: "api3", method: "GET", path: "/api/market-news" },
] as const

const RESOURCES = [
  { id: "r1", href: "/dashboard/transactions" },
  { id: "r2", href: "/dashboard/budget" },
  { id: "r3", href: "/dashboard/calculator" },
  { id: "r4", href: "/dashboard/market-news" },
  { id: "r5", href: "/dashboard/ai-assistant" },
  { id: "r6", href: "/dashboard/faq" },
] as const

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

export default function DocumentationPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [tab, setTab] = useState<TabKey>("guides")
  const [openGuideId, setOpenGuideId] = useState<string | null>(null)
  const { language, t } = useLanguage()

  const query = searchTerm.trim().toLowerCase()
  const matches = (...texts: string[]) => query === "" || texts.some((text) => text.toLowerCase().includes(query))

  const getGuide = (id: string) => ({
    id,
    title: t(`doc.${id}.title`),
    desc: t(`doc.${id}.desc`),
    steps: [1, 2, 3].map((n) => t(`doc.${id}.s${n}`)),
  })

  // Opens a printable page in a new tab; the browser's "Save as PDF" option then saves the guide
  const downloadPdf = (guide: { title: string; desc: string; steps: string[] }) => {
    const win = window.open("", "_blank")
    if (!win) {
      toast({
        title: t("doc.popupBlocked"),
        description: t("doc.popupBlockedDesc"),
        variant: "destructive",
      })
      return
    }

    const items = guide.steps.map((step, i) => `<li><strong>${i + 1}.</strong> ${escapeHtml(step)}</li>`).join("")

    win.document.write(`<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(guide.title)}</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 20px; color: #111; }
  h1 { font-size: 26px; margin-bottom: 4px; }
  p.desc { color: #555; margin-top: 0; }
  h2 { font-size: 18px; margin-top: 28px; }
  li { margin: 12px 0; font-size: 15px; line-height: 1.5; list-style: none; }
  footer { margin-top: 40px; color: #888; font-size: 12px; }
</style>
</head>
<body>
  <h1>${escapeHtml(guide.title)}</h1>
  <p class="desc">${escapeHtml(guide.desc)}</p>
  <h2>${escapeHtml(t("doc.steps"))}</h2>
  <ol>${items}</ol>
  <footer>${escapeHtml(t("doc.generated"))}</footer>
</body>
</html>`)
    win.document.close()
    win.focus()
    setTimeout(() => win.print(), 300)
  }

  const renderGuideCard = (id: string) => {
    const guide = getGuide(id)
    return (
      <Card key={id} className={`${glassCard} flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}>
        <CardHeader className="pb-2">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <CardTitle className="text-lg font-black">{guide.title}</CardTitle>
          <CardDescription>{guide.desc}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between gap-4">
          <p className="text-sm text-muted-foreground">{guide.steps[0]}</p>
          <div className="flex justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full bg-transparent hover:bg-violet-500/10"
              onClick={() => setOpenGuideId(id)}
            >
              <FileText className="mr-2 h-4 w-4 text-violet-500" />
              {t("doc.readGuide")}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full hover:bg-cyan-500/10"
              onClick={() => downloadPdf(guide)}
            >
              <Download className="mr-2 h-4 w-4 text-cyan-500" />
              {t("doc.pdf")}
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const guideSection = (group: "start" | "advanced", title: string, description: string) => {
    const visible = GUIDES.filter((g) => g.group === group).filter((g) => {
      const guide = getGuide(g.id)
      return matches(guide.title, guide.desc, ...guide.steps)
    })
    if (visible.length === 0) return null

    return (
      <Card className={glassCard}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visible.map((g) => renderGuideCard(g.id))}</div>
        </CardContent>
      </Card>
    )
  }

  const visibleApi = API_ITEMS.filter((item) => matches(t(`doc.${item.id}.title`), t(`doc.${item.id}.desc`), item.path))
  const visibleResources = RESOURCES.filter((item) =>
    matches(t(`doc.${item.id}.title`), t(`doc.${item.id}.desc`)),
  )

  const hasResults =
    (tab === "guides" &&
      GUIDES.some((g) => {
        const guide = getGuide(g.id)
        return matches(guide.title, guide.desc, ...guide.steps)
      })) ||
    (tab === "api" && visibleApi.length > 0) ||
    (tab === "resources" && visibleResources.length > 0)

  const openGuide = openGuideId ? getGuide(openGuideId) : null

  const tabs: { key: TabKey; label: string; icon: React.ElementType }[] = [
    { key: "guides", label: t("doc.tabGuides"), icon: BookOpen },
    { key: "api", label: t("doc.tabApi"), icon: Code },
    { key: "resources", label: t("doc.tabResources"), icon: FileText },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <BookOpen className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            {t("doc.title")}{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("doc.titleHighlight")}
            </span>
          </h1>
          <p className="text-muted-foreground">{t("doc.desc")}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500" />
        <Input
          type="search"
          placeholder={t("doc.search")}
          className="rounded-full border-border/60 bg-background/70 pl-10 backdrop-blur-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <div className="inline-flex flex-wrap gap-1 rounded-full border border-border/60 bg-background/70 p-1 backdrop-blur-md">
        {tabs.map((item) => {
          const Icon = item.icon
          const active = tab === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                active
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30"
                  : "text-muted-foreground hover:bg-violet-500/10"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          )
        })}
      </div>

      {/* User guides */}
      {tab === "guides" && (
        <div className="space-y-6">
          {guideSection("start", t("doc.gettingStarted"), t("doc.gettingStartedDesc"))}
          {guideSection("advanced", t("doc.advanced"), t("doc.advancedDesc"))}
        </div>
      )}

      {/* API reference */}
      {tab === "api" && (
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                <Code className="h-4 w-4 text-white" />
              </div>
              {t("doc.tabApi")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {visibleApi.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-background/50 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-semibold">{t(`doc.${item.id}.title`)}</p>
                  <p className="text-sm text-muted-foreground">{t(`doc.${item.id}.desc`)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${
                      item.method === "GET" ? "bg-gradient-to-r from-emerald-500 to-green-600" : "bg-gradient-to-r from-amber-400 to-orange-500"
                    }`}
                  >
                    {item.method}
                  </span>
                  <code className="rounded-lg bg-muted px-2 py-1 text-xs">{item.path}</code>
                </div>
              </div>
            ))}
            {visibleApi.length === 0 && (
              <p className="py-6 text-center text-muted-foreground">{t("doc.noResults").replace("{query}", searchTerm)}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Resources */}
      {tab === "resources" && (
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                <FileText className="h-4 w-4 text-white" />
              </div>
              {t("doc.tabResources")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {visibleResources.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {visibleResources.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="group flex items-center justify-between rounded-2xl border border-border/60 bg-background/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div>
                      <p className="font-semibold">{t(`doc.${item.id}.title`)}</p>
                      <p className="text-sm text-muted-foreground">{t(`doc.${item.id}.desc`)}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-violet-500 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-muted-foreground">{t("doc.noResults").replace("{query}", searchTerm)}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Search with no results in the active tab */}
      {query !== "" && !hasResults && tab === "guides" && (
        <p className="py-6 text-center text-muted-foreground">{t("doc.noResults").replace("{query}", searchTerm)}</p>
      )}

      {/* Read Guide dialog */}
      <Dialog open={openGuideId !== null} onOpenChange={(open) => !open && setOpenGuideId(null)}>
        <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:max-w-[520px]">
          {openGuide && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight">{openGuide.title}</DialogTitle>
                <DialogDescription>{openGuide.desc}</DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <p className="text-sm font-semibold text-violet-600 dark:text-violet-300">{t("doc.steps")}</p>
                <ol className="space-y-3">
                  {openGuide.steps.map((step, i) => (
                    <li key={i} className="flex gap-3 rounded-2xl border border-border/60 bg-background/50 p-3">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <DialogFooter className="gap-2 sm:justify-between">
                <Button
                  variant="ghost"
                  className="rounded-full hover:bg-cyan-500/10"
                  onClick={() => downloadPdf(openGuide)}
                >
                  <Download className="mr-2 h-4 w-4 text-cyan-500" />
                  {t("doc.pdf")}
                </Button>
                <Button
                  onClick={() => setOpenGuideId(null)}
                  className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
                >
                  {t("doc.close")}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}