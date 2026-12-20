"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { User, LogOut, Settings } from "lucide-react"

export function UserNav() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [avatarUrl, setAvatarUrl] = useState<string>("")

  // Load the photo saved on the Profile page. This runs again on every page change,
  // so a new photo shows here as soon as you move to another page.
  useEffect(() => {
    if (!user) {
      setAvatarUrl("")
      return
    }
    setAvatarUrl(localStorage.getItem(`fintrack_avatar_${user.id}`) || "")
  }, [user?.id, pathname])

  if (!user)
    return (
      <Button variant="ghost" size="icon" className="rounded-full">
        <User className="h-5 w-5" />
        <span className="sr-only">User menu</span>
      </Button>
    )

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 p-0 shadow-lg shadow-violet-500/30 hover:opacity-90"
        >
          <Avatar className="h-9 w-9">
            <AvatarImage src={avatarUrl || undefined} alt={user.name} className="object-cover" />
            <AvatarFallback className="bg-transparent font-bold text-white">{initials || "?"}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-64 overflow-hidden rounded-3xl border-border/60 bg-background/80 p-2 shadow-2xl shadow-violet-500/10 backdrop-blur-xl"
      >
        <DropdownMenuLabel className="rounded-2xl bg-gradient-to-r from-violet-500/10 to-cyan-500/10 font-normal">
          <div className="flex flex-col space-y-1 p-1">
            <p className="text-sm font-semibold leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => router.push("/dashboard/profile")}
          className="cursor-pointer rounded-xl transition-colors hover:bg-violet-500/10 focus:bg-violet-500/10"
        >
          <User className="mr-2 h-4 w-4 text-violet-500" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => router.push("/dashboard/profile/preferences")}
          className="cursor-pointer rounded-xl transition-colors hover:bg-cyan-500/10 focus:bg-cyan-500/10"
        >
          <Settings className="mr-2 h-4 w-4 text-cyan-500" />
          <span>Settings</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer rounded-xl text-rose-500 transition-colors hover:bg-rose-500/10 focus:bg-rose-500/10 focus:text-rose-500"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}