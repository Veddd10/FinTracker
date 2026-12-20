"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLanguage, type Language } from "@/lib/language-context"
import { Globe, Check } from "lucide-react"

const LANGUAGE_OPTIONS: { value: Language; labelKey: string }[] = [
  { value: "en", labelKey: "prefs.english" },
  { value: "hi", labelKey: "prefs.hindi" },
]

// Header control: globe icon that opens the language list. Choosing one switches the whole app.
export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("prefs.language")}
          title={t("prefs.language")}
          className="h-9 w-9 rounded-full text-muted-foreground hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-300"
        >
          <Globe className="h-4 w-4" />
          <span className="sr-only">{t("prefs.language")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="rounded-2xl border-border/60 bg-background/80 backdrop-blur-xl">
        <DropdownMenuLabel>{t("prefs.language")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {LANGUAGE_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => setLanguage(option.value)}
            className="flex items-center justify-between rounded-xl"
          >
            <span>{t(option.labelKey)}</span>
            {language === option.value && <Check className="h-4 w-4 text-violet-500" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}