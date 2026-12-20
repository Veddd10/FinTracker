"use client"

import { useState, useEffect, useRef, type ChangeEvent } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth"
import { useLanguage } from "@/lib/language-context"
import { Settings, User, Save, Camera, Trash2 } from "lucide-react"

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

type ProfileData = {
  name: string
  email: string
  phone: string
  bio: string
  occupation: string
  company: string
  location: string
}

const emptyProfile: ProfileData = {
  name: "",
  email: "",
  phone: "",
  bio: "",
  occupation: "",
  company: "",
  location: "",
}

const MAX_AVATAR_BYTES = 5 * 1024 * 1024
const AVATAR_SIZE = 256

// Crops the image to a centered square and shrinks it, so it stays small in storage
const resizeImage = (file: File, size: number): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      const img = new Image()

      img.onload = () => {
        const canvas = document.createElement("canvas")
        canvas.width = size
        canvas.height = size

        const ctx = canvas.getContext("2d")
        if (!ctx) {
          reject(new Error("Canvas is not supported in this browser"))
          return
        }

        const side = Math.min(img.width, img.height)
        const sx = (img.width - side) / 2
        const sy = (img.height - side) / 2
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)

        resolve(canvas.toDataURL("image/jpeg", 0.85))
      }

      img.onerror = () => reject(new Error("The selected file is not a valid image"))
      img.src = reader.result as string
    }

    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

export default function ProfilePage() {
  const { user, updateUserProfile } = useAuth()
  const { t } = useLanguage()
  const [profileData, setProfileData] = useState<ProfileData>(emptyProfile)
  const [avatarUrl, setAvatarUrl] = useState<string>("")
  const [isSaving, setIsSaving] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Load this user's saved details and avatar. Name and email come from the account.
  useEffect(() => {
    if (!user) return

    let extra: Partial<ProfileData> = {}
    try {
      const saved = localStorage.getItem(`fintrack_profile_${user.id}`)
      if (saved) extra = JSON.parse(saved)
    } catch (error) {
      console.error("Could not read saved profile:", error)
    }

    setProfileData({
      ...emptyProfile,
      ...extra,
      name: user.name || "",
      email: user.email || "",
    })

    setAvatarUrl(localStorage.getItem(`fintrack_avatar_${user.id}`) || "")
    // Only run when the logged-in user changes, so typing is not overwritten
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleAvatarChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    // Clear the input so choosing the same file again still triggers a change
    e.target.value = ""

    if (!file || !user) return

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please choose an image file (JPG or PNG).",
        variant: "destructive",
      })
      return
    }

    if (file.size > MAX_AVATAR_BYTES) {
      toast({
        title: "File too large",
        description: "Please choose an image under 5 MB.",
        variant: "destructive",
      })
      return
    }

    try {
      const dataUrl = await resizeImage(file, AVATAR_SIZE)
      localStorage.setItem(`fintrack_avatar_${user.id}`, dataUrl)
      setAvatarUrl(dataUrl)

      toast({
        title: "Avatar updated",
        description: "Your new profile picture has been saved.",
      })
    } catch (error) {
      console.error("Avatar upload failed:", error)
      toast({
        title: "Upload failed",
        description: "Could not use that image. Please try another one.",
        variant: "destructive",
      })
    }
  }

  const handleRemoveAvatar = () => {
    if (!user) return

    localStorage.removeItem(`fintrack_avatar_${user.id}`)
    setAvatarUrl("")

    toast({
      title: "Avatar removed",
      description: "Your profile picture has been removed.",
    })
  }

  const handleSave = async () => {
    if (!user) return

    const name = profileData.name.trim()
    const email = profileData.email.trim()

    if (!name) {
      toast({
        title: "Name required",
        description: "Please enter your full name.",
        variant: "destructive",
      })
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)

    try {
      // Updates the account (name and email), so the navbar and avatar change too
      const accountSaved = await updateUserProfile(name, email)
      if (!accountSaved) {
        throw new Error("Account update failed")
      }

      // Saves the extra details for this user in this browser
      localStorage.setItem(
        `fintrack_profile_${user.id}`,
        JSON.stringify({
          phone: profileData.phone,
          bio: profileData.bio,
          occupation: profileData.occupation,
          company: profileData.company,
          location: profileData.location,
        }),
      )

      toast({
        title: "Profile saved",
        description: "Your profile details have been updated.",
      })
    } catch (error) {
      console.error("Profile save failed:", error)
      toast({
        title: "Save failed",
        description: "Could not save your profile. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const initials = profileData.name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
          <User className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("prof.title")}
            </span>
          </h1>
          <p className="text-muted-foreground">{t("prof.desc")}</p>
        </div>
      </div>

      <Tabs defaultValue="personal" className="space-y-4">
        <TabsList className="inline-flex rounded-full bg-background/70 p-1 backdrop-blur-md">
          <TabsTrigger value="personal" className="rounded-full">
            {t("prefs.tabPersonal")}
          </TabsTrigger>
          <TabsTrigger value="preferences" asChild className="rounded-full">
            <Link href="/dashboard/profile/preferences">
              <Settings className="mr-2 h-4 w-4" />
              {t("prefs.tabPrefs")}
            </Link>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="text-xl font-black">{t("prof.info")}</CardTitle>
              <CardDescription>{t("prof.infoDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="flex flex-col items-center space-y-4">
                  <Avatar className="h-24 w-24 shadow-lg shadow-violet-500/30">
                    <AvatarImage src={avatarUrl || undefined} alt={profileData.name} className="object-cover" />
                    <AvatarFallback className="bg-gradient-to-br from-violet-500 to-cyan-500 text-2xl font-black text-white">
                      {initials || "?"}
                    </AvatarFallback>
                  </Avatar>

                  {/* Hidden file picker, opened by the Change Avatar button */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />

                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={!user}
                      className="rounded-full bg-transparent hover:bg-violet-500/10"
                    >
                      <Camera className="mr-2 h-4 w-4 text-violet-500" />
                      {t("prof.changeAvatar")}
                    </Button>
                    {avatarUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRemoveAvatar}
                        className="rounded-full bg-transparent text-rose-500 hover:bg-rose-500/10 hover:text-rose-600"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {t("prof.remove")}
                      </Button>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{t("prof.avatarHint")}</p>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t("prof.fullName")}</Label>
                      <Input
                        id="name"
                        className="rounded-xl"
                        placeholder={t("prof.fullName")}
                        value={profileData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t("prof.email")}</Label>
                      <Input
                        id="email"
                        type="email"
                        className="rounded-xl"
                        placeholder={t("prof.email")}
                        value={profileData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t("prof.phone")}</Label>
                      <Input
                        id="phone"
                        className="rounded-xl"
                        placeholder={t("prof.phone")}
                        value={profileData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">{t("prof.location")}</Label>
                      <Input
                        id="location"
                        className="rounded-xl"
                        placeholder={t("prof.location")}
                        value={profileData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="occupation">{t("prof.occupation")}</Label>
                      <Input
                        id="occupation"
                        className="rounded-xl"
                        placeholder={t("prof.occupation")}
                        value={profileData.occupation}
                        onChange={(e) => handleInputChange("occupation", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">{t("prof.company")}</Label>
                      <Input
                        id="company"
                        className="rounded-xl"
                        placeholder={t("prof.company")}
                        value={profileData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="bio">{t("prof.bio")}</Label>
                      <Textarea
                        id="bio"
                        rows={3}
                        className="rounded-xl"
                        placeholder={t("prof.bio")}
                        value={profileData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={handleSave}
                  disabled={isSaving || !user}
                  className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
                >
                  <Save className="mr-2 h-4 w-4" />
                  {isSaving ? t("prof.saving") : t("prof.save")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}