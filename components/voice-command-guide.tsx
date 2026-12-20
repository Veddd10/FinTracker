import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { HelpCircle, Mic } from "lucide-react"

export function VoiceCommandGuide() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="flex items-center gap-1">
          <HelpCircle className="h-4 w-4" />
          <span>Voice Commands</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5" />
            Voice Command Guide
          </DialogTitle>
          <DialogDescription>
            Speak naturally to your AI Financial Assistant. Here are some commands and questions you can try.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div>
            <h3 className="mb-2 text-sm font-medium">General Commands</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>"Enable voice responses" - Turn on text-to-speech</li>
              <li>"Disable voice responses" - Turn off text-to-speech</li>
              <li>"Hello" or "Hi" - Start a conversation</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium">Financial Questions</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>"How am I doing with my budget?"</li>
              <li>"What's my savings rate?"</li>
              <li>"Give me investment advice"</li>
              <li>"How are my financial goals progressing?"</li>
              <li>"What's my biggest spending category?"</li>
              <li>"Help me with my debt"</li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Tip: Click the microphone icon, speak your question, and release. The assistant will automatically process
          your voice input.
        </p>
      </DialogContent>
    </Dialog>
  )
}
