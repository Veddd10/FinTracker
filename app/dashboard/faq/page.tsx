"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/language-context"
import { Search, HelpCircle, ChevronDown, Sparkles } from "lucide-react"

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

// Each question has a stable id, a category slug (translated on screen) and translation keys for its text
const FAQ_ITEMS = [
  { id: 1, category: "transactions" },
  { id: 2, category: "budget" },
  { id: 3, category: "calculators" },
  { id: 4, category: "payments" },
  { id: 5, category: "settings" },
  { id: 6, category: "market" },
  { id: 7, category: "security" },
  { id: 8, category: "account" },
]

const CATEGORY_ORDER = ["transactions", "budget", "calculators", "payments", "settings", "market", "security", "account"]

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedIds, setExpandedIds] = useState<number[]>([])
  const { t } = useLanguage()

  const toggleFAQ = (id: number) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  // Build the translated list each render, so switching language updates every question and answer
  const faqs = FAQ_ITEMS.map((item) => ({
    id: item.id,
    category: item.category,
    categoryLabel: t(`faq.cat.${item.category}`),
    question: t(`faq.q${item.id}`),
    answer: t(`faq.a${item.id}`),
    expanded: expandedIds.includes(item.id),
  }))

  const query = searchTerm.trim().toLowerCase()

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.categoryLabel.toLowerCase().includes(query),
  )

  const renderQuestion = (faq: (typeof faqs)[number], showCategory: boolean) => (
    <div
      key={faq.id}
      className="overflow-hidden rounded-2xl border border-border/60 bg-background/50 transition-all duration-300 hover:shadow-md"
    >
      <button
        type="button"
        onClick={() => toggleFAQ(faq.id)}
        aria-expanded={faq.expanded}
        className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-violet-500/5"
      >
        <div>
          <h3 className="font-semibold">{faq.question}</h3>
          {showCategory && (
            <p className="mt-1 text-xs text-muted-foreground">
              {t("faq.category").replace("{name}", faq.categoryLabel)}
            </p>
          )}
        </div>
        <div
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30 transition-transform duration-300 ${
            faq.expanded ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="h-4 w-4 text-white" />
        </div>
      </button>
      {faq.expanded && (
        <div className="border-t border-border/60 bg-violet-500/5 p-4">
          <p className="text-muted-foreground">{faq.answer}</p>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <HelpCircle className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            {t("faq.title")}{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("faq.titleHighlight")}
            </span>
          </h1>
          <p className="text-muted-foreground">{t("faq.desc")}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500" />
        <Input
          type="search"
          placeholder={t("faq.search")}
          className="rounded-full border-border/60 bg-background/70 pl-10 backdrop-blur-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {searchTerm.trim() === "" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {CATEGORY_ORDER.map((slug) => {
            const categoryFaqs = faqs.filter((faq) => faq.category === slug)
            if (categoryFaqs.length === 0) return null
            const label = t(`faq.cat.${slug}`)

            return (
              <Card key={slug} className={`${glassCard} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    {label}
                  </CardTitle>
                  <CardDescription>{t("faq.catDesc").replace("{category}", label)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {categoryFaqs.map((faq) => renderQuestion(faq, false))}
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-lg font-black">{t("faq.searchResults")}</CardTitle>
            <CardDescription>
              {t("faq.found").replace("{count}", String(filteredFAQs.length)).replace("{query}", searchTerm)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq) => renderQuestion(faq, true))
            ) : (
              <div className="py-6 text-center">
                <p className="text-muted-foreground">{t("faq.noResults").replace("{query}", searchTerm)}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}