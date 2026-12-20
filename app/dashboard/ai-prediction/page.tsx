import type { Metadata } from "next"
import { AIMarketPrediction } from "@/components/ai-market-prediction"

export const metadata: Metadata = {
  title: "AI Market Prediction | FinTrack",
  description: "Advanced AI-powered market prediction and analysis for Indian and global markets",
}

export default function AIMarketPredictionPage() {
  return <AIMarketPrediction />
}
