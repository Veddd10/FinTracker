"use client"

import type React from "react"

import { useState, useCallback, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/components/ui/use-toast"
import {
  Bell,
  Brain,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  RefreshCw,
  Settings,
  TrendingDown,
  TrendingUp,
  BarChart,
  ShoppingCart,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useCurrency } from "@/lib/currency-context"
import {
  LineChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"

// Currency options
const CURRENCY_OPTIONS = [
  { value: "INR", label: "Indian Rupee (₹)", symbol: "₹" },
  { value: "USD", label: "US Dollar ($)", symbol: "$" },
  { value: "EUR", label: "Euro (€)", symbol: "€" },
  { value: "GBP", label: "British Pound (£)", symbol: "£" },
  { value: "JPY", label: "Japanese Yen (¥)", symbol: "¥" },
  { value: "AUD", label: "Australian Dollar (A$)", symbol: "A$" },
  { value: "CAD", label: "Canadian Dollar (C$)", symbol: "C$" },
  { value: "CHF", label: "Swiss Franc (Fr)", symbol: "Fr" },
  { value: "CNY", label: "Chinese Yuan (¥)", symbol: "¥" },
  { value: "SGD", label: "Singapore Dollar (S$)", symbol: "S$" },
]

// Market types
const MARKET_TYPES = [
  { value: "indian", label: "Indian Stock Market" },
  { value: "us", label: "US Stock Market" },
  { value: "forex", label: "Forex Market" },
  { value: "crypto", label: "Cryptocurrency" },
  { value: "commodity", label: "Commodities" },
]

// Indian stock market symbols
const INDIAN_MARKET_SYMBOLS = [
  { value: "RELIANCE", label: "Reliance Industries Ltd. (RELIANCE)" },
  { value: "TCS", label: "Tata Consultancy Services Ltd. (TCS)" },
  { value: "HDFCBANK", label: "HDFC Bank Ltd. (HDFCBANK)" },
  { value: "INFY", label: "Infosys Ltd. (INFY)" },
  { value: "HINDUNILVR", label: "Hindustan Unilever Ltd. (HINDUNILVR)" },
  { value: "ICICIBANK", label: "ICICI Bank Ltd. (ICICIBANK)" },
  { value: "SBIN", label: "State Bank of India (SBIN)" },
  { value: "BHARTIARTL", label: "Bharti Airtel Ltd. (BHARTIARTL)" },
  { value: "KOTAKBANK", label: "Kotak Mahindra Bank Ltd. (KOTAKBANK)" },
  { value: "ITC", label: "ITC Ltd. (ITC)" },
  { value: "BAJFINANCE", label: "Bajaj Finance Ltd. (BAJFINANCE)" },
  { value: "HCLTECH", label: "HCL Technologies Ltd. (HCLTECH)" },
  { value: "ASIANPAINT", label: "Asian Paints Ltd. (ASIANPAINT)" },
  { value: "MARUTI", label: "Maruti Suzuki India Ltd. (MARUTI)" },
  { value: "WIPRO", label: "Wipro Ltd. (WIPRO)" },
]

// US stock market symbols
const US_MARKET_SYMBOLS = [
  { value: "AAPL", label: "Apple Inc. (AAPL)" },
  { value: "MSFT", label: "Microsoft Corp. (MSFT)" },
  { value: "AMZN", label: "Amazon.com Inc. (AMZN)" },
  { value: "GOOGL", label: "Alphabet Inc. (GOOGL)" },
  { value: "META", label: "Meta Platforms Inc. (META)" },
  { value: "TSLA", label: "Tesla Inc. (TSLA)" },
  { value: "NVDA", label: "NVIDIA Corp. (NVDA)" },
  { value: "JPM", label: "JPMorgan Chase & Co. (JPM)" },
  { value: "V", label: "Visa Inc. (V)" },
  { value: "JNJ", label: "Johnson & Johnson (JNJ)" },
]

// Forex market symbols
const FOREX_MARKET_SYMBOLS = [
  { value: "USDINR", label: "USD/INR - US Dollar / Indian Rupee" },
  { value: "EURINR", label: "EUR/INR - Euro / Indian Rupee" },
  { value: "GBPINR", label: "GBP/INR - British Pound / Indian Rupee" },
  { value: "JPYINR", label: "JPY/INR - Japanese Yen / Indian Rupee" },
  { value: "EURUSD", label: "EUR/USD - Euro / US Dollar" },
  { value: "GBPUSD", label: "GBP/USD - British Pound / US Dollar" },
  { value: "USDJPY", label: "USD/JPY - US Dollar / Japanese Yen" },
  { value: "AUDUSD", label: "AUD/USD - Australian Dollar / US Dollar" },
  { value: "USDCAD", label: "USD/CAD - US Dollar / Canadian Dollar" },
  { value: "USDCHF", label: "USD/CHF - US Dollar / Swiss Franc" },
]

// Cryptocurrency market symbols
const CRYPTO_MARKET_SYMBOLS = [
  { value: "BTCUSDT", label: "Bitcoin / Tether (BTC/USDT)" },
  { value: "ETHUSDT", label: "Ethereum / Tether (ETH/USDT)" },
  { value: "BNBUSDT", label: "Binance Coin / Tether (BNB/USDT)" },
  { value: "XRPUSDT", label: "Ripple / Tether (XRP/USDT)" },
  { value: "ADAUSDT", label: "Cardano / Tether (ADA/USDT)" },
  { value: "DOGEUSDT", label: "Dogecoin / Tether (DOGE/USDT)" },
  { value: "DOTUSDT", label: "Polkadot / Tether (DOT/USDT)" },
  { value: "SOLUSDT", label: "Solana / Tether (SOL/USDT)" },
  { value: "SHIBUSDT", label: "Shiba Inu / Tether (SHIB/USDT)" },
  { value: "MATICUSDT", label: "Polygon / Tether (MATIC/USDT)" },
]

// Commodity market symbols
const COMMODITY_MARKET_SYMBOLS = [
  { value: "GOLD", label: "Gold Futures (GOLD)" },
  { value: "SILVER", label: "Silver Futures (SILVER)" },
  { value: "CRUDEOIL", label: "Crude Oil Futures (CRUDEOIL)" },
  { value: "NATURALGAS", label: "Natural Gas Futures (NATURALGAS)" },
  { value: "COPPER", label: "Copper Futures (COPPER)" },
  { value: "ALUMINIUM", label: "Aluminium Futures (ALUMINIUM)" },
  { value: "ZINC", label: "Zinc Futures (ZINC)" },
  { value: "NICKEL", label: "Nickel Futures (NICKEL)" },
  { value: "COTTON", label: "Cotton Futures (COTTON)" },
  { value: "RUBBER", label: "Rubber Futures (RUBBER)" },
]

// Enhanced prediction models with more options
const PREDICTION_MODELS = [
  {
    id: "model_1",
    name: "Transformer-XL",
    type: "Deep Learning",
    accuracy: 0.78,
    latency: 120,
    specialization: "General",
  },
  {
    id: "model_2",
    name: "LSTM Ensemble",
    type: "Deep Learning",
    accuracy: 0.72,
    latency: 85,
    specialization: "General",
  },
  { id: "model_3", name: "XGBoost", type: "Gradient Boosting", accuracy: 0.69, latency: 45, specialization: "General" },
  { id: "model_4", name: "Prophet", type: "Statistical", accuracy: 0.65, latency: 60, specialization: "General" },
  { id: "model_5", name: "Hybrid ML/NLP", type: "Hybrid", accuracy: 0.81, latency: 150, specialization: "General" },
  // New models
  {
    id: "model_6",
    name: "NSE-BERT",
    type: "Deep Learning",
    accuracy: 0.83,
    latency: 180,
    specialization: "Indian Market",
  },
  { id: "model_7", name: "Forex-LSTM", type: "Deep Learning", accuracy: 0.76, latency: 95, specialization: "Forex" },
  {
    id: "model_8",
    name: "Wavelet Transform",
    type: "Signal Processing",
    accuracy: 0.71,
    latency: 70,
    specialization: "Volatility",
  },
  {
    id: "model_9",
    name: "Quantum RNN",
    type: "Quantum ML",
    accuracy: 0.85,
    latency: 210,
    specialization: "High Frequency",
  },
  {
    id: "model_10",
    name: "Attention-GRU",
    type: "Deep Learning",
    accuracy: 0.79,
    latency: 140,
    specialization: "Trend Detection",
  },
  {
    id: "model_11",
    name: "Sentiment-GAN",
    type: "Generative",
    accuracy: 0.77,
    latency: 160,
    specialization: "News Impact",
  },
  {
    id: "model_12",
    name: "Multi-Factor",
    type: "Statistical",
    accuracy: 0.74,
    latency: 55,
    specialization: "Fundamental",
  },
]

// Sample market predictions
const SAMPLE_PREDICTIONS = [
  {
    symbol: "RELIANCE",
    market: "indian",
    currentPrice: 2750.25,
    prediction: {
      direction: "up",
      probability: 0.78,
      targetPrice: 2850.5,
      timeframe: "1 week",
      confidence: "high",
    },
    signals: [
      { name: "RSI", value: "Oversold", sentiment: "bullish" },
      { name: "MACD", value: "Crossover", sentiment: "bullish" },
      { name: "Moving Averages", value: "Golden Cross", sentiment: "bullish" },
      { name: "Volume", value: "Increasing", sentiment: "bullish" },
      { name: "Sentiment", value: "Positive", sentiment: "bullish" },
    ],
  },
  {
    symbol: "TCS",
    market: "indian",
    currentPrice: 3432.15,
    prediction: {
      direction: "up",
      probability: 0.65,
      targetPrice: 3545.8,
      timeframe: "1 week",
      confidence: "medium",
    },
    signals: [
      { name: "RSI", value: "Neutral", sentiment: "neutral" },
      { name: "MACD", value: "Bullish", sentiment: "bullish" },
      { name: "Moving Averages", value: "Uptrend", sentiment: "bullish" },
      { name: "Volume", value: "Average", sentiment: "neutral" },
      { name: "Sentiment", value: "Slightly Positive", sentiment: "bullish" },
    ],
  },
  {
    symbol: "HDFCBANK",
    market: "indian",
    currentPrice: 1632.4,
    prediction: {
      direction: "down",
      probability: 0.58,
      targetPrice: 1598.75,
      timeframe: "1 week",
      confidence: "low",
    },
    signals: [
      { name: "RSI", value: "Overbought", sentiment: "bearish" },
      { name: "MACD", value: "Bearish", sentiment: "bearish" },
      { name: "Moving Averages", value: "Downtrend", sentiment: "bearish" },
      { name: "Volume", value: "Decreasing", sentiment: "bearish" },
      { name: "Sentiment", value: "Mixed", sentiment: "neutral" },
    ],
  },
  {
    symbol: "INFY",
    market: "indian",
    currentPrice: 1425.3,
    prediction: {
      direction: "up",
      probability: 0.72,
      targetPrice: 1481.45,
      timeframe: "1 week",
      confidence: "medium",
    },
    signals: [
      { name: "RSI", value: "Neutral", sentiment: "neutral" },
      { name: "MACD", value: "Bullish", sentiment: "bullish" },
      { name: "Moving Averages", value: "Uptrend", sentiment: "bullish" },
      { name: "Volume", value: "Increasing", sentiment: "bullish" },
      { name: "Sentiment", value: "Positive", sentiment: "bullish" },
    ],
  },
  {
    symbol: "USDINR",
    market: "forex",
    currentPrice: 83.75,
    prediction: {
      direction: "up",
      probability: 0.81,
      targetPrice: 84.2,
      timeframe: "1 week",
      confidence: "high",
    },
    signals: [
      { name: "RSI", value: "Neutral", sentiment: "neutral" },
      { name: "MACD", value: "Strong Bullish", sentiment: "bullish" },
      { name: "Moving Averages", value: "Strong Uptrend", sentiment: "bullish" },
      { name: "Volume", value: "High", sentiment: "bullish" },
      { name: "Sentiment", value: "Very Positive", sentiment: "bullish" },
    ],
  },
]

// Sample news sentiment data
const SAMPLE_NEWS_SENTIMENT = [
  {
    symbol: "RELIANCE",
    overall: 0.65,
    sources: [
      { name: "Economic Times", sentiment: 0.72, articles: 5 },
      { name: "Business Standard", sentiment: 0.58, articles: 3 },
      { name: "Mint", sentiment: 0.68, articles: 7 },
      { name: "CNBC-TV18", sentiment: 0.62, articles: 4 },
      { name: "Financial Express", sentiment: 0.65, articles: 6 },
    ],
    recentHeadlines: [
      { title: "Reliance Retail's Digital Strategy Takes Shape", sentiment: 0.78 },
      { title: "Reliance Jio Subscriber Growth Exceeds Expectations", sentiment: 0.85 },
      { title: "Reliance Faces Regulatory Challenges in Retail Expansion", sentiment: 0.35 },
    ],
  },
]

// Sample historical accuracy data
const SAMPLE_HISTORICAL_ACCURACY = [
  { model: "Transformer-XL", timeframe: "1 Day", accuracy: 0.82, sampleSize: 120 },
  { model: "Transformer-XL", timeframe: "1 Week", accuracy: 0.78, sampleSize: 52 },
  { model: "Transformer-XL", timeframe: "1 Month", accuracy: 0.71, sampleSize: 24 },
  { model: "LSTM Ensemble", timeframe: "1 Day", accuracy: 0.76, sampleSize: 120 },
  { model: "LSTM Ensemble", timeframe: "1 Week", accuracy: 0.72, sampleSize: 52 },
  { model: "LSTM Ensemble", timeframe: "1 Month", accuracy: 0.68, sampleSize: 24 },
  { model: "XGBoost", timeframe: "1 Day", accuracy: 0.74, sampleSize: 120 },
  { model: "XGBoost", timeframe: "1 Week", accuracy: 0.69, sampleSize: 52 },
  { model: "XGBoost", timeframe: "1 Month", accuracy: 0.63, sampleSize: 24 },
  { model: "NSE-BERT", timeframe: "1 Day", accuracy: 0.85, sampleSize: 90 },
  { model: "NSE-BERT", timeframe: "1 Week", accuracy: 0.81, sampleSize: 40 },
  { model: "NSE-BERT", timeframe: "1 Month", accuracy: 0.76, sampleSize: 18 },
  { model: "Forex-LSTM", timeframe: "1 Day", accuracy: 0.79, sampleSize: 110 },
  { model: "Forex-LSTM", timeframe: "1 Week", accuracy: 0.75, sampleSize: 48 },
  { model: "Forex-LSTM", timeframe: "1 Month", accuracy: 0.7, sampleSize: 22 },
]

// Enhanced accuracy metrics
const ENHANCED_ACCURACY_METRICS = [
  {
    model: "NSE-BERT",
    metrics: {
      accuracy: 0.83,
      precision: 0.85,
      recall: 0.81,
      f1Score: 0.83,
      roc_auc: 0.89,
      sharpeRatio: 1.45,
      profitFactor: 1.78,
      maxDrawdown: 0.12,
    },
    marketConditions: [
      { condition: "Bull Market", accuracy: 0.87 },
      { condition: "Bear Market", accuracy: 0.79 },
      { condition: "Sideways", accuracy: 0.76 },
      { condition: "High Volatility", accuracy: 0.81 },
      { condition: "Low Volatility", accuracy: 0.85 },
    ],
    timeframes: [
      { timeframe: "1 Day", accuracy: 0.85 },
      { timeframe: "1 Week", accuracy: 0.81 },
      { timeframe: "1 Month", accuracy: 0.76 },
      { timeframe: "3 Months", accuracy: 0.72 },
    ],
  },
  {
    model: "Forex-LSTM",
    metrics: {
      accuracy: 0.76,
      precision: 0.79,
      recall: 0.74,
      f1Score: 0.76,
      roc_auc: 0.82,
      sharpeRatio: 1.28,
      profitFactor: 1.65,
      maxDrawdown: 0.15,
    },
    marketConditions: [
      { condition: "Bull Market", accuracy: 0.79 },
      { condition: "Bear Market", accuracy: 0.75 },
      { condition: "Sideways", accuracy: 0.72 },
      { condition: "High Volatility", accuracy: 0.77 },
      { condition: "Low Volatility", accuracy: 0.8 },
    ],
    timeframes: [
      { timeframe: "1 Day", accuracy: 0.79 },
      { timeframe: "1 Week", accuracy: 0.75 },
      { timeframe: "1 Month", accuracy: 0.7 },
      { timeframe: "3 Months", accuracy: 0.67 },
    ],
  },
]

// Sample alerts
const SAMPLE_ALERTS = [
  {
    id: "alert_1",
    symbol: "RELIANCE",
    market: "indian",
    condition: "price_above",
    value: 2800,
    active: true,
    createdAt: "2023-05-15T10:30:00Z",
  },
  {
    id: "alert_2",
    symbol: "TCS",
    market: "indian",
    condition: "price_below",
    value: 3400,
    active: true,
    createdAt: "2023-05-16T14:45:00Z",
  },
  {
    id: "alert_3",
    symbol: "USDINR",
    market: "forex",
    condition: "prediction_confidence_above",
    value: 0.8,
    active: true,
    createdAt: "2023-05-17T09:15:00Z",
  },
]

// Sample portfolio data
const SAMPLE_PORTFOLIO = [
  {
    symbol: "RELIANCE",
    market: "indian",
    quantity: 50,
    avgBuyPrice: 2650.75,
    currentPrice: 2750.25,
    value: 137512.5,
    pnl: 4975,
    pnlPercent: 3.75,
    allocation: 28.5,
  },
  {
    symbol: "TCS",
    market: "indian",
    quantity: 25,
    avgBuyPrice: 3350.5,
    currentPrice: 3432.15,
    value: 85803.75,
    pnl: 2041.25,
    pnlPercent: 2.44,
    allocation: 17.8,
  },
  {
    symbol: "HDFCBANK",
    market: "indian",
    quantity: 75,
    avgBuyPrice: 1580.25,
    currentPrice: 1632.4,
    value: 122430,
    pnl: 3911.25,
    pnlPercent: 3.3,
    allocation: 25.4,
  },
  {
    symbol: "INFY",
    market: "indian",
    quantity: 60,
    avgBuyPrice: 1390.8,
    currentPrice: 1425.3,
    value: 85518,
    pnl: 2070,
    pnlPercent: 2.48,
    allocation: 17.7,
  },
  {
    symbol: "USDINR",
    market: "forex",
    quantity: 10000,
    avgBuyPrice: 83.25,
    currentPrice: 83.75,
    value: 837500,
    pnl: 5000,
    pnlPercent: 0.6,
    allocation: 10.6,
  },
]

// Sample order types
const ORDER_TYPES = [
  { value: "market", label: "Market" },
  { value: "limit", label: "Limit" },
  { value: "stop", label: "Stop" },
  { value: "stop_limit", label: "Stop Limit" },
  { value: "trailing_stop", label: "Trailing Stop" },
  { value: "iceberg", label: "Iceberg" },
  { value: "twap", label: "TWAP" },
  { value: "vwap", label: "VWAP" },
]

// Sample time in force options
const TIME_IN_FORCE = [
  { value: "day", label: "Day" },
  { value: "gtc", label: "Good Till Cancelled" },
  { value: "ioc", label: "Immediate or Cancel" },
  { value: "fok", label: "Fill or Kill" },
  { value: "gtd", label: "Good Till Date" },
]

// Sample execution venues
const EXECUTION_VENUES = [
  { value: "nse", label: "National Stock Exchange (NSE)" },
  { value: "bse", label: "Bombay Stock Exchange (BSE)" },
  { value: "mcx", label: "Multi Commodity Exchange (MCX)" },
  { value: "forex_global", label: "Forex Global" },
  { value: "crypto_binance", label: "Binance" },
]

// Sample trading strategies
const TRADING_STRATEGIES = [
  { value: "manual", label: "Manual Execution" },
  { value: "momentum", label: "Momentum Strategy" },
  { value: "mean_reversion", label: "Mean Reversion" },
  { value: "breakout", label: "Breakout Trading" },
  { value: "trend_following", label: "Trend Following" },
  { value: "grid_trading", label: "Grid Trading" },
  { value: "arbitrage", label: "Arbitrage" },
  { value: "market_making", label: "Market Making" },
  { value: "ai_prediction", label: "AI Prediction Based" },
]

// Sample order history
const SAMPLE_ORDER_HISTORY = [
  {
    id: "order_1",
    symbol: "RELIANCE",
    market: "indian",
    type: "market",
    side: "buy",
    quantity: 10,
    price: 2745.5,
    status: "filled",
    timestamp: "2023-05-18T09:30:45Z",
    venue: "nse",
  },
  {
    id: "order_2",
    symbol: "TCS",
    market: "indian",
    type: "limit",
    side: "buy",
    quantity: 5,
    price: 3425.0,
    status: "filled",
    timestamp: "2023-05-18T10:15:22Z",
    venue: "nse",
  },
  {
    id: "order_3",
    symbol: "HDFCBANK",
    market: "indian",
    type: "stop",
    side: "sell",
    quantity: 15,
    price: 1630.0,
    status: "pending",
    timestamp: "2023-05-18T11:05:10Z",
    venue: "nse",
  },
  {
    id: "order_4",
    symbol: "USDINR",
    market: "forex",
    type: "market",
    side: "buy",
    quantity: 1000,
    price: 83.65,
    status: "filled",
    timestamp: "2023-05-18T11:45:30Z",
    venue: "forex_global",
  },
]

// Sample price chart data
const generatePriceChartData = (symbol: string, days = 30) => {
  const basePrice =
    symbol === "RELIANCE"
      ? 2750
      : symbol === "TCS"
        ? 3430
        : symbol === "HDFCBANK"
          ? 1630
          : symbol === "INFY"
            ? 1425
            : symbol === "USDINR"
              ? 83.75
              : 100

  const volatility = symbol === "USDINR" ? 0.05 : 1.5
  const trend = symbol === "HDFCBANK" ? -0.1 : 0.2

  const data = []
  let currentPrice = basePrice

  const now = new Date()
  for (let i = days; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)

    // Add some randomness and trend
    const change = (Math.random() - 0.5) * volatility + trend
    currentPrice = Math.max(0.1, currentPrice * (1 + change / 100))

    // Generate OHLC data
    const open = currentPrice
    const high = open * (1 + Math.random() * 0.01)
    const low = open * (1 - Math.random() * 0.01)
    const close = open * (1 + (Math.random() - 0.5) * 0.015)

    // Add volume
    const volume = Math.floor(Math.random() * 1000000) + 500000

    data.push({
      date: date.toISOString().split("T")[0],
      open,
      high,
      low,
      close,
      volume,
      sma20: null,
      ema50: null,
      prediction: null,
    })
  }

  // Calculate some indicators
  // Simple Moving Average (20-day)
  for (let i = 19; i < data.length; i++) {
    let sum = 0
    for (let j = 0; j < 20; j++) {
      sum += data[i - j].close
    }
    data[i].sma20 = sum / 20
  }

  // Exponential Moving Average (50-day)
  const k = 2 / (50 + 1)
  for (let i = 0; i < data.length; i++) {
    if (i === 0) {
      data[i].ema50 = data[i].close
    } else {
      data[i].ema50 = data[i].close * k + data[i - 1].ema50 * (1 - k)
    }
  }

  // Add prediction line for the last 7 days
  const prediction = symbol !== "HDFCBANK"
  for (let i = data.length - 7; i < data.length; i++) {
    if (prediction) {
      data[i].prediction = data[i].close * (1 + (i - (data.length - 7)) * 0.005)
    } else {
      data[i].prediction = data[i].close * (1 - (i - (data.length - 7)) * 0.003)
    }
  }

  return data
}

export function AIMarketPrediction() {
  const { toast } = useToast()
  const { currency: globalCurrency, formatCurrency: globalFormatCurrency } = useCurrency()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("predictions")
  const [selectedMarketType, setSelectedMarketType] = useState("indian")
  const [selectedSymbol, setSelectedSymbol] = useState("RELIANCE")
  const [selectedModel, setSelectedModel] = useState("model_6") // NSE-BERT for Indian market
  const [selectedTimeframe, setSelectedTimeframe] = useState("1 week")
  const [selectedCurrency, setSelectedCurrency] = useState("INR") // Default to INR
  const [predictions, setPredictions] = useState(SAMPLE_PREDICTIONS)
  const [expandedPrediction, setExpandedPrediction] = useState<string | null>("RELIANCE")
  const [newsSentiment, setNewsSentiment] = useState(SAMPLE_NEWS_SENTIMENT)
  const [historicalAccuracy, setHistoricalAccuracy] = useState(SAMPLE_HISTORICAL_ACCURACY)
  const [enhancedAccuracyMetrics, setEnhancedAccuracyMetrics] = useState(ENHANCED_ACCURACY_METRICS)
  const [isGeneratingPrediction, setIsGeneratingPrediction] = useState(false)
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false)
  const [alerts, setAlerts] = useState(SAMPLE_ALERTS)
  const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false)
  const [newAlert, setNewAlert] = useState({
    symbol: "",
    market: "",
    condition: "price_above",
    value: 0,
  })
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false)
  const [exportFormat, setExportFormat] = useState("csv")\
  const  = useState(false)
  const [exportFormat, setExportFormat] = useState("csv")
  const [exportOptions, setExportOptions] = useState({
    includeMetadata: true,
    includeTechnicalSignals: true,
    includeSentimentData: true,
    includeHistoricalPerformance: false,
  })
  const [aiSettings, setAiSettings] = useState({
    technicalWeight: 60,
    sentimentWeight: 25,
    fundamentalWeight: 15,
    confidenceThreshold: 65,
    useMarketRegime: true,
    includeMacroFactors: true,
    useSectorCorrelations: true,
    applyVolatilityAdjustment: true,
  })
  const [portfolio, setPortfolio] = useState(SAMPLE_PORTFOLIO)
  const [orderHistory, setOrderHistory] = useState(SAMPLE_ORDER_HISTORY)
  const [isPlaceOrderDialogOpen, setIsPlaceOrderDialogOpen] = useState(false)
  const [newOrder, setNewOrder] = useState({
    symbol: "RELIANCE",
    market: "indian",
    type: "market",
    side: "buy",
    quantity: 1,
    price: 0,
    stopPrice: 0,
    timeInForce: "day",
    venue: "nse",
    strategy: "manual",
  })
  const [chartTimeframe, setChartTimeframe] = useState("1M")
  const [chartType, setChartType] = useState("candle")
  const [showIndicators, setShowIndicators] = useState(true)
  const [showVolume, setShowVolume] = useState(true)
  const [showPrediction, setShowPrediction] = useState(true)
  const [chartData, setChartData] = useState<any[]>([])
  const [isFullScreenChart, setIsFullScreenChart] = useState(false)
  const [portfolioAllocation, setPortfolioAllocation] = useState<any[]>([])
  const [portfolioPerformance, setPortfolioPerformance] = useState<any[]>([])
  const [tradingStrategies, setTradingStrategies] = useState(TRADING_STRATEGIES)
  const [selectedTradingStrategy, setSelectedTradingStrategy] = useState("manual")
  const [isStrategyDialogOpen, setIsStrategyDialogOpen] = useState(false)
  const [strategySettings, setStrategySettings] = useState({
    name: "New Strategy",
    description: "Custom trading strategy",
    parameters: {
      entryThreshold: 0.75,
      exitThreshold: 0.25,
      stopLoss: 2,
      takeProfit: 5,
      trailingStop: false,
      positionSize: 10,
      maxPositions: 5,
    },
    active: false,
  })
  const chartContainerRef = useRef<HTMLDivElement>(null)

  // Initialize chart data
  useEffect(() => {
    setChartData(generatePriceChartData(selectedSymbol, chartTimeframe === "1M" ? 30 : chartTimeframe === "3M" ? 90 : chartTimeframe === "6M" ? 180 : 365));
  }, [selectedSymbol, chartTimeframe]);

  // Initialize portfolio allocation data
  useEffect(() => {
    const allocData = portfolio.map(item => ({
      name: item.symbol,
      value: item.allocation
    }));
    setPortfolioAllocation(allocData);

    // Generate portfolio performance data (30 days)
    const now = new Date();
    const perfData = [];
    let cumulativeReturn = 0;
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      // Simulate daily return between -1% and +1.5% with slight upward bias
      const dailyReturn = (Math.random() * 2.5 - 1) + 0.2;
      cumulativeReturn += dailyReturn;
      
      perfData.push({
        date: date.toISOString().split('T')[0],
        return: cumulativeReturn,
        benchmark: cumulativeReturn * 0.8 // Benchmark slightly underperforms
      });
    }
    
    setPortfolioPerformance(perfData);
  }, [portfolio]);

  // Get market symbols based on selected market type
  const getMarketSymbols = useCallback(() => {
    switch (selectedMarketType) {
      case "indian":
        return INDIAN_MARKET_SYMBOLS
      case "us":
        return US_MARKET_SYMBOLS
      case "forex":
        return FOREX_MARKET_SYMBOLS
      case "crypto":
        return CRYPTO_MARKET_SYMBOLS
      case "commodity":
        return COMMODITY_MARKET_SYMBOLS
      default:
        return INDIAN_MARKET_SYMBOLS
    }
  }, [selectedMarketType])

  // Update selected symbol when market type changes
  useEffect(() => {
    const symbols = getMarketSymbols()
    if (symbols.length > 0) {
      setSelectedSymbol(symbols[0].value)
    }
  }, [selectedMarketType, getMarketSymbols])

  // Format currency
  const formatCurrency = useCallback(
    (value: number) => {
      const currencyInfo = CURRENCY_OPTIONS.find((c) => c.value === selectedCurrency)
      const symbol = currencyInfo?.symbol || "₹"

      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: selectedCurrency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        currencyDisplay: "symbol",
      })
        .format(value)
        .replace(/[₹$€£¥]/, symbol) // Replace with the correct symbol
    },
    [selectedCurrency],
  )

  // Format percentage
  const formatPercentage = useCallback((value: number) => {
    return `${value >= 0 ? "+" : ""}${(value * 100).toFixed(1)}%`
  }, [])

  // Toggle prediction expansion
  const togglePredictionExpansion = useCallback((symbol: string) => {
    setExpandedPrediction((prev) => (prev === symbol ? null : symbol))
  }, [])

  // Generate new prediction
  const generatePrediction = useCallback(() => {
    setIsGeneratingPrediction(true)
    toast({
      title: "Generating Prediction",
      description: `Analyzing market data for ${selectedSymbol} using ${
        PREDICTION_MODELS.find((m) => m.id === selectedModel)?.name
      }...`,
    })

    // Simulate API call delay
    setTimeout(() => {
      setIsGeneratingPrediction(false)
      toast({
        title: "Prediction Generated",
        description: `New market prediction for ${selectedSymbol} is ready.`,
      })
    }, 2500)
  }, [selectedSymbol, selectedModel, toast])

  // Get prediction for a symbol
  const getPredictionForSymbol = useCallback(
    (symbol: string) => {
      return predictions.find((p) => p.symbol === symbol) || predictions[0]
    },
    [predictions],
  )

  // Get sentiment color
  const getSentimentColor = useCallback((sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return "text-green-500"
      case "bearish":
        return "text-red-500"
      default:
        return "text-yellow-500"
    }
  }, [])

  // Get confidence color
  const getConfidenceColor = useCallback((confidence: string) => {
    switch (confidence) {
      case "high":
        return "bg-green-500"
      case "medium":
        return "bg-yellow-500"
      default:
        return "bg-red-500"
    }
  }, [])

  // Get direction icon
  const getDirectionIcon = useCallback((direction: string) => {
    return direction === "up" ? (
      <TrendingUp className="h-5 w-5 text-green-500" />
    ) : (
      <TrendingDown className="h-5 w-5 text-red-500" />
    )
  }, [])

  // Create a new alert
  const createAlert = useCallback(() => {
    const newAlertId = `alert_${Date.now()}`
    const alertToAdd = {
      id: newAlertId,
      symbol: selectedSymbol,
      market: selectedMarketType,
      condition: newAlert.condition,
      value: newAlert.value,
      active: true,
      createdAt: new Date().toISOString(),
    }

    setAlerts((prevAlerts) => [...prevAlerts, alertToAdd])
    setIsAlertDialogOpen(false)
    toast({
      title: "Alert Created",
      description: `New alert for ${selectedSymbol} has been created.`,
    })

    // Reset form
    setNewAlert({
      symbol: "",
      market: "",
      condition: "price_above",
      value: 0,
    })
  }, [newAlert, selectedSymbol, selectedMarketType, toast])

  // Toggle alert active status
  const toggleAlertStatus = useCallback(
    (alertId: string) => {
      setAlerts((prevAlerts) =>
        prevAlerts.map((alert) =>
          alert.id === alertId
            ? {
                ...alert,
                active: !alert.active,
              }
            : alert,
        ),
      )

      const alert = alerts.find((a) => a.id === alertId)
      toast({
        title: alert?.active ? "Alert Disabled" : "Alert Enabled",
        description: `Alert for ${alert?.symbol} has been ${alert?.active ? "disabled" : "enabled"}.`,
      })
    },
    [alerts, toast],
  )

  // Delete alert
  const deleteAlert = useCallback(
    (alertId: string) => {
      const alert = alerts.find((a) => a.id === alertId)
      setAlerts((prevAlerts) => prevAlerts.filter((alert) => alert.id !== alertId))
      toast({
        title: "Alert Deleted",
        description: `Alert for ${alert?.symbol} has been deleted.`,
      })
    },
    [alerts, toast],
  )

  // Export predictions
  const exportPredictions = useCallback(() => {
    let exportData
    let fileName
    let mimeType
    let fileExtension

    // Prepare data based on selected format
    if (exportFormat === "csv") {
      // Create CSV content
      const headers = [
        "Symbol",
        "Market",
        "Current Price",
        "Prediction Direction",
        "Target Price",
        "Probability",
        "Confidence",
        "Timeframe",
      ]

      if (exportOptions.includeTechnicalSignals) {
        headers.push("Technical Signals")
      }

      if (exportOptions.includeSentimentData) {
        headers.push("Sentiment Score")
      }

      const rows = predictions.map((p) => {
        const row = [
          p.symbol,
          p.market,
          p.currentPrice.toString(),
          p.prediction.direction,
          p.prediction.targetPrice.toString(),
          p.prediction.probability.toString(),
          p.prediction.confidence,
          p.prediction.timeframe,
        ]

        if (exportOptions.includeTechnicalSignals) {
          row.push(p.signals.map((s) => `${s.name}: ${s.value} (${s.sentiment})`).join("; "))
        }

        if (exportOptions.includeSentimentData) {
          const sentiment = newsSentiment.find((s) => s.symbol === p.symbol)
          row.push(sentiment ? sentiment.overall.toString() : "N/A")
        }

        return row
      })

      exportData = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n")
      fileName = `ai_predictions_${new Date().toISOString().split("T")[0]}`
      mimeType = "text/csv"
      fileExtension = "csv"
    } else if (exportFormat === "json") {
      // Create JSON content
      const jsonData = {
        predictions: predictions.map((p) => ({
          symbol: p.symbol,
          market: p.market,
          currentPrice: p.currentPrice,
          prediction: p.prediction,
          signals: exportOptions.includeTechnicalSignals ? p.signals : undefined,
          sentiment: exportOptions.includeSentimentData ? newsSentiment.find((s) => s.symbol === p.symbol) : undefined,
        })),
        metadata: exportOptions.includeMetadata
          ? {
              generatedAt: new Date().toISOString(),
              model: PREDICTION_MODELS.find((m) => m.id === selectedModel),
              timeframe: selectedTimeframe,
              currency: selectedCurrency,
            }
          : undefined,
        historicalPerformance: exportOptions.includeHistoricalPerformance
          ? {
              accuracy: historicalAccuracy.filter(
                (h) => h.model === PREDICTION_MODELS.find((m) => m.id === selectedModel)?.name,
              ),
            }
          : undefined,
      }

      exportData = JSON.stringify(jsonData, null, 2)
      fileName = `ai_predictions_${new Date().toISOString().split("T")[0]}`
      mimeType = "application/json"
      fileExtension = "json"
    } else if (exportFormat === "pdf") {
      // For PDF, we would typically generate it server-side
      // Here we'll just show a toast message
      toast({
        title: "PDF Export",
        description: "PDF export would be handled server-side in a real application.",
      })
      setIsExportDialogOpen(false)
      return
    } else {
      // Excel format
      // In a real app, we would use a library like xlsx
      // Here we'll just use CSV as a placeholder
      exportData = predictions
        .map(
          (p) =>
            `${p.symbol},${p.market},${p.currentPrice},${p.prediction.direction},${p.prediction.targetPrice},${p.prediction.probability},${p.prediction.confidence},${p.prediction.timeframe}`,
        )
        .join("\n")
      fileName = `ai_predictions_${new Date().toISOString().split("T")[0]}`
      mimeType = "application/vnd.ms-excel"
      fileExtension = "xlsx"
    }

    // Create and download file
    const blob = new Blob([exportData], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", `${fileName}.${fileExtension}`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: "Export Successful",
      description: `Predictions exported as ${fileExtension.toUpperCase()}.`,
    })

    setIsExportDialogOpen(false)
  }, [
    exportFormat,
    exportOptions,
    predictions,
    newsSentiment,
    selectedModel,
    selectedTimeframe,
    selectedCurrency,
    historicalAccuracy,
    toast,
  ])

  // Place order
  const placeOrder = useCallback(() => {
    const orderId = `order_${Date.now()}`
    const timestamp = new Date().toISOString()
    
    const newOrderEntry = {
      id: orderId,
      symbol: newOrder.symbol,
      market: newOrder.market,
      type: newOrder.type,
      side: newOrder.side,
      quantity: newOrder.quantity,
      price: newOrder.type === "market" ? 
        (newOrder.symbol === "RELIANCE" ? 2750.25 : 
         newOrder.symbol === "TCS" ? 3432.15 : 
         newOrder.symbol === "HDFCBANK" ? 1632.4 : 
         newOrder.symbol === "INFY" ? 1425.3 : 
         newOrder.symbol === "USDINR" ? 83.75 : 100) : 
        newOrder.price,
      status: newOrder.type === "market" ? "filled" : "pending",
      timestamp,
      venue: newOrder.venue,
      strategy: newOrder.strategy,
    }
    
    setOrderHistory(prev => [newOrderEntry, ...prev])
    
    // If it's a market order, update portfolio
    if (newOrder.type === "market") {
      setPortfolio(prev => {
        const existingPosition = prev.find(p => p.symbol === newOrder.symbol)
        
        if (existingPosition) {
          // Update existing position
          const updatedPortfolio = prev.map(p => {
            if (p.symbol === newOrder.symbol) {
              const newQuantity = newOrder.side === "buy" ? 
                p.quantity + newOrder.quantity : 
                p.quantity - newOrder.quantity
              
              // If selling all, remove from portfolio
              if (newQuantity <= 0) {
                return null
              }
              
              // Calculate new average buy price (only for buys)
              const newAvgBuyPrice = newOrder.side === "buy" ? 
                ((p.avgBuyPrice * p.quantity) + (newOrderEntry.price * newOrder.quantity)) / 
                (p.quantity + newOrder.quantity) : 
                p.avgBuyPrice
              
              return {
                ...p,
                quantity: newQuantity,
                avgBuyPrice: newAvgBuyPrice,
                value: newQuantity * p.currentPrice,
                pnl: newQuantity * (p.currentPrice - newAvgBuyPrice),
                pnlPercent: ((p.currentPrice - newAvgBuyPrice) / newAvgBuyPrice) * 100
              }
            }
            return p
          }).filter(Boolean) as typeof prev
          
          // Recalculate allocations
          const totalValue = updatedPortfolio.reduce((sum, p) => sum + p.value, 0)
          return updatedPortfolio.map(p => ({
            ...p,
            allocation: (p.value / totalValue) * 100
          }))
        } else if (newOrder.side === "buy") {
          // Add new position
          const newPosition = {
            symbol: newOrder.symbol,
            market: newOrder.market,
            quantity: newOrder.quantity,
            avgBuyPrice: newOrderEntry.price,
            currentPrice: newOrderEntry.price,
            value: newOrder.quantity * newOrderEntry.price,
            pnl: 0,
            pnlPercent: 0,
            allocation: 0
          }
          
          const updatedPortfolio = [...prev, newPosition]
          const totalValue = updatedPortfolio.reduce((sum, p) => sum + p.value, 0)
          
          return updatedPortfolio.map(p => ({
            ...p,
            allocation: (p.value / totalValue) * 100
          }))
        }
        
        return prev
      })
    }
    
    setIsPlaceOrderDialogOpen(false)
    toast({
      title: "Order Placed",
      description: `${newOrder.side.toUpperCase()} ${newOrder.quantity} ${newOrder.symbol} order has been ${newOrder.type === "market" ? "filled" : "placed"}.`,
    })
    
    // Reset form
    setNewOrder({
      symbol: selectedSymbol,
      market: selectedMarketType,
      type: "market",
      side: "buy",
      quantity: 1,
      price: 0,
      stopPrice: 0,
      timeInForce: "day",
      venue: "nse",
      strategy: "manual",
    })
  }, [newOrder, selectedSymbol, selectedMarketType, toast])

  // Save trading strategy
  const saveStrategy = useCallback(() => {
    // Add or update strategy
    const strategyExists = tradingStrategies.some(s => s.value === strategySettings.name.toLowerCase().replace(/\s+/g, '_'))
    
    if (!strategyExists) {
      const newStrategy = {
        value: strategySettings.name.toLowerCase().replace(/\s+/g, '_'),
        label: strategySettings.name
      }
      
      setTradingStrategies(prev => [...prev, newStrategy])
    }
    
    setIsStrategyDialogOpen(false)
    toast({
      title: "Strategy Saved",
      description: `Trading strategy "${strategySettings.name}" has been saved.`,
    })
  }, [strategySettings, tradingStrategies, toast])

  // Toggle fullscreen chart
  const toggleFullScreenChart = useCallback(() => {
    setIsFullScreenChart(prev => !prev)
    
    // Allow time for the DOM to update before resizing the chart
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'))
    }, 100)
  }, [])

  // Handle tab change
  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value)
  }, [])

  // Render predictions tab content
  const renderPredictionsTab = () => {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select model" />
              </SelectTrigger>
              <SelectContent>
                {PREDICTION_MODELS.map((model) => (
                  <SelectItem key={model.id} value={model.id}>
                    {model.name} ({model.specialization})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1 day">1 Day</SelectItem>
                <SelectItem value="1 week">1 Week</SelectItem>
                <SelectItem value="1 month">1 Month</SelectItem>
                <SelectItem value="3 months">3 Months</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}>
              {showAdvancedSettings ? "Hide" : "Show"} Advanced Settings
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsExportDialogOpen(true)}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {showAdvancedSettings && (
          <Card className="bg-muted/30">
            <CardHeader className="px-6 py-4">
              <CardTitle className="text-base">AI Model Settings</CardTitle>
              <CardDescription>Customize prediction algorithm parameters</CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Technical Analysis Weight</Label>
                      <span className="text-sm">{aiSettings.technicalWeight}%</span>
                    </div>
                    <Slider
                      value={[aiSettings.technicalWeight]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(value) => setAiSettings({ ...aiSettings, technicalWeight: value[0] })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Sentiment Analysis Weight</Label>
                      <span className="text-sm">{aiSettings.sentimentWeight}%</span>
                    </div>
                    <Slider
                      value={[aiSettings.sentimentWeight]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(value) => setAiSettings({ ...aiSettings, sentimentWeight: value[0] })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Fundamental Analysis Weight</Label>
                      <span className="text-sm">{aiSettings.fundamentalWeight}%</span>
                    </div>
                    <Slider
                      value={[aiSettings.fundamentalWeight]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(value) => setAiSettings({ ...aiSettings, fundamentalWeight: value[0] })}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Confidence Threshold</Label>
                      <span className="text-sm">{aiSettings.confidenceThreshold}%</span>
                    </div>
                    <Slider
                      value={[aiSettings.confidenceThreshold]}
                      min={50}
                      max={95}
                      step={5}
                      onValueChange={(value) => setAiSettings({ ...aiSettings, confidenceThreshold: value[0] })}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Use Market Regime Detection</Label>
                    <Switch
                      checked={aiSettings.useMarketRegime}
                      onCheckedChange={(checked) => setAiSettings({ ...aiSettings, useMarketRegime: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Include Macroeconomic Factors</Label>
                    <Switch
                      checked={aiSettings.includeMacroFactors}
                      onCheckedChange={(checked) => setAiSettings({ ...aiSettings, includeMacroFactors: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Use Sector Correlations</Label>
                    <Switch
                      checked={aiSettings.useSectorCorrelations}
                      onCheckedChange={(checked) => setAiSettings({ ...aiSettings, useSectorCorrelations: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Apply Volatility Adjustment</Label>
                    <Switch
                      checked={aiSettings.applyVolatilityAdjustment}
                      onCheckedChange={(checked) =>
                        setAiSettings({ ...aiSettings, applyVolatilityAdjustment: checked })
                      }
                    />
                  </div>
                  <Button className="w-full mt-4" onClick={() => {
                    toast({
                      title: "Settings Applied",
                      description: "AI model settings have been updated."
                    });
                  }}>Apply Settings</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {predictions
            .filter((p) => p.market === selectedMarketType)
            .map((prediction) => (
              <Card key={prediction.symbol} className="overflow-hidden">
                <CardHeader className="px-6 py-4 bg-muted/30">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{prediction.symbol}</CardTitle>
                          <Badge variant={prediction.prediction.direction === "up" ? "success" : "destructive"}>
                            {prediction.prediction.direction === "up" ? "Bullish" : "Bearish"}
                          </Badge>
                        </div>
                        <CardDescription>Current Price: {formatCurrency(prediction.currentPrice)}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-2">
                          {getDirectionIcon(prediction.prediction.direction)}
                          <span className="text-lg font-bold">{formatCurrency(prediction.prediction.targetPrice)}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          Target ({prediction.prediction.timeframe})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => togglePredictionExpansion(prediction.symbol)}
                        >
                          {expandedPrediction === prediction.symbol ? (
                            <>
                              <ChevronUp className="mr-2 h-4 w-4" />
                              Less
                            </>
                          ) : (
                            <>
                              <ChevronDown className="mr-2 h-4 w-4" />
                              More
                            </>
                          )}
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Bell className="mr-2 h-4 w-4" />
                              Alert
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Create Alert for {prediction.symbol}</DialogTitle>
                              <DialogDescription>
                                Set up an alert to be notified when certain conditions are met.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="alert-condition" className="text-right">
                                  Condition
                                </Label>
                                <Select
                                  value={newAlert.condition}
                                  onValueChange={(value) => setNewAlert({ ...newAlert, condition: value })}
                                >
                                  <SelectTrigger id="alert-condition" className="col-span-3">
                                    <SelectValue placeholder="Select condition" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="price_above">Price Above</SelectItem>
                                    <SelectItem value="price_below">Price Below</SelectItem>
                                    <SelectItem value="prediction_direction_up">Prediction Direction Up</SelectItem>
                                    <SelectItem value="prediction_direction_down">Prediction Direction Down</SelectItem>
                                    <SelectItem value="prediction_confidence_above">
                                      Prediction Confidence Above
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="alert-value" className="text-right">
                                  Value
                                </Label>
                                <Input
                                  id="alert-value"
                                  type="number"
                                  value={newAlert.value}
                                  onChange={(e) =>
                                    setNewAlert({ ...newAlert, value: Number.parseFloat(e.target.value) })
                                  }
                                  className="col-span-3"
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button
                                onClick={() => {
                                  setNewAlert({
                                    ...newAlert,
                                    symbol: prediction.symbol,
                                    market: prediction.market,
                                  })
                                  createAlert()
                                }}
                              >
                                Create Alert
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setNewOrder({
                              ...newOrder,
                              symbol: prediction.symbol,
                              market: prediction.market,
                              price: prediction.currentPrice
                            });
                            setIsPlaceOrderDialogOpen(true);
                          }}
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Trade
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                {expandedPrediction === prediction.symbol && (
                  <>
                    <CardContent className="px-6 py-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-sm font-medium mb-4">Prediction Details</h3>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Probability</span>
                              <div className="flex items-center gap-2">
                                <Progress value={prediction.prediction.probability * 100} className="w-24 h-2" />
                                <span className="font-medium">
                                  {(prediction.prediction.probability * 100).toFixed(0)}%
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Confidence</span>
                              <div className="flex items-center gap-2">
                                <div
                                  className={`h-3 w-3 rounded-full ${getConfidenceColor(
                                    prediction.prediction.confidence,
                                  )}`}
                                ></div>
                                <span className="font-medium capitalize">{prediction.prediction.confidence}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Price Change</span>
                              <span
                                className={`font-medium ${
                                  prediction.prediction.direction === "up" ? "text-green-500" : "text-red-500"
                                }`}
                              >
                                {formatPercentage(
                                  (prediction.prediction.targetPrice - prediction.currentPrice) /
                                    prediction.currentPrice,
                                )}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Timeframe</span>
                              <span className="font-medium">{prediction.prediction.timeframe}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Model</span>
                              <span className="font-medium">
                                {PREDICTION_MODELS.find((m) => m.id === selectedModel)?.name}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium mb-4">Technical Signals</h3>
                          <div className="space-y-2">
                            {prediction.signals.map((signal, index) => (
                              <div key={index} className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">{signal.name}</span>
                                <span className={`font-medium ${getSentimentColor(signal.sentiment)}`}>
                                  {signal.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between px-6 py-4 bg-muted/20">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View Analysis
                      </Button>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={generatePrediction}>
                          <RefreshCw className="mr-2 h-4 w-4" />
                          Update
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setIsExportDialogOpen(true)}>
                          <Download className="mr-2 h-4 w-4" />
                          Export
                        </Button>
                      </div>
                    </CardFooter>
                  </>
                )}
              </Card>
            ))}
        </div>
      </div>
    )
  }

  // Render models tab content
  const renderModelsTab = () => {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="relative">
            <Input type="search" placeholder="Search models..." className="w-full sm:w-[300px]" />
          </div>
          <Button onClick={() => {
            toast({
              title: "Training Started",
              description: "New model training has been initiated."
            });
          }}>
            <Brain className="mr-2 h-4 w-4" />
            Train New Model
          </Button>
        </div>

        <Card>
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-base">Available Prediction Models</CardTitle>
            <CardDescription>AI models for market prediction with performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="px-0 py-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Model Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Specialization</TableHead>
                  <TableHead className="text-right">Accuracy</TableHead>
                  <TableHead className="text-right">Latency (ms)</TableHead>
                  <TableHead className="text-right pr-6">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PREDICTION_MODELS.map((model) => (
                  <TableRow key={model.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedModel(model.id)}>
                    <TableCell className="pl-6 font-medium">{model.name}</TableCell>
                    <TableCell>{model.type}</TableCell>
                    <TableCell>{model.specialization}</TableCell>
                    <TableCell className="text-right">{(model.accuracy * 100).toFixed(1)}%</TableCell>
                    <TableCell className="text-right">{model.latency}</TableCell>
                    <TableCell className="text-right pr-6">
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 hover:bg-green-500/20">
                        Active
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="flex justify-between px-6 py-4">
            <div className="text-sm text-muted-foreground">Showing {PREDICTION_MODELS.length} models</div>
            <Button variant="outline" size="sm" onClick={() => {
              toast({
                title: "Model Management",
                description: "Opening model management interface."
              });
            }}>
              <Settings className="mr-2 h-4 w-4" />
              Manage Models
            </Button>
          </CardFooter>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="px-6 py-4">
              <CardTitle className="text-base">Model Training</CardTitle>
              <CardDescription>Train and fine-tune prediction models</CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4 space-y-4">
              <div className="space-y-2">
                <Label>Training Dataset</Label>
                <Select defaultValue="standard">
                  <SelectTrigger>
                    <SelectValue placeholder="Select dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard Market Data</SelectItem>
                    <SelectItem value="extended">Extended Historical Data</SelectItem>
                    <SelectItem value="premium">Premium Data Package</SelectItem>
                    <SelectItem value="custom">Custom Dataset</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Training Period</Label>
                <Select defaultValue="5y">
                  <SelectTrigger>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1y">1 Year</SelectItem>
                    <SelectItem value="3y">3 Years</SelectItem>
                    <SelectItem value="5y">5 Years</SelectItem>
                    <SelectItem value="10y">10 Years</SelectItem>
                    <SelectItem value="max">Maximum Available</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Feature Selection</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center space-x-2">
                    <Switch id="technical" defaultChecked />
                    <Label htmlFor="technical">Technical</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="fundamental" defaultChecked />
                    <Label htmlFor="fundamental">Fundamental</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="sentiment" defaultChecked />
                    <Label htmlFor="sentiment">Sentiment</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="macro" defaultChecked />
                    <Label htmlFor="macro">Macroeconomic</Label>
                  </div>
                </div>
              </div>
              <Button className="w-full" onClick={() => {
                toast({
                  title: "Training Started",
                  description: "Model training has been initiated. You will be notified when it completes."
                });
              }}>Start Training</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="px-6 py-4">
              <CardTitle className="text-base">Model Performance</CardTitle>
              <CardDescription>Evaluation metrics across different timeframes</CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: '1 Day', NSE_BERT: 85, LSTM: 76, XGBoost: 74 },
                      { name: '1 Week', NSE_BERT: 81, LSTM: 72, XGBoost: 69 },
                      { name: '1 Month', NSE_BERT: 76, LSTM: 68, XGBoost: 63 },
                      { name: '3 Months', NSE_BERT: 72, LSTM: 65, XGBoost: 60 },
                    ]}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[50, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="NSE_BERT" name="NSE-BERT" fill="#8884d8" />
                    <Bar dataKey="LSTM" name="LSTM Ensemble" fill="#82ca9d" />
                    <Bar dataKey="XGBoost" name="XGBoost" fill="#ffc658" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Render sentiment tab content
  const renderSentimentTab = () => {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select symbol" />
              </SelectTrigger>
              <SelectContent>
                {getMarketSymbols().map((symbol) => (
                  <SelectItem key={symbol.value} value={symbol.value}>
                    {symbol.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select defaultValue="7d">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">24 Hours</SelectItem>
                <SelectItem value="7d">7 Days</SelectItem>
                <SelectItem value="30d">30 Days</SelectItem>
                <SelectItem value="90d">90 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" size="sm" onClick={() => {
            toast({
              title: "Sentiment Refreshed",
              description: "Latest sentiment data has been loaded."
            });
          }}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh Sentiment
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader className="px-6 py-4">
              <CardTitle className="text-base">News Sentiment Analysis</CardTitle>
              <CardDescription>AI-powered sentiment analysis from news sources</CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-2xl font-bold">{(newsSentiment[0].overall * 100).toFixed(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Overall Sentiment Score</h3>
                      <p className="text-sm text-muted-foreground">
                        Based on {newsSentiment[0].sources.reduce((acc, src) => acc + src.articles, 0)} articles
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        newsSentiment[0].overall > 0.6
                          ? "success"
                          : newsSentiment[0].overall > 0.4
                            ? "outline"
                            : "destructive"
                      }
                    >
                      {newsSentiment[0].overall > 0.6
                        ? "Positive"
                        : newsSentiment[0].overall > 0.4
                          ? "Neutral"
                          : "Negative"}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-medium">Sentiment by Source</h3>
                  <div className="space-y-2">
                    {newsSentiment[0].sources.map((source, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{source.name}</span>
                          <span className="text-xs text-muted-foreground">({source.articles} articles)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={source.sentiment * 100}
                            className="w-24 h-2"
                            style={
                              {
                                backgroundColor: "rgba(239, 68, 68, 0.2)",
                                "--progress-background":
                                  source.sentiment > 0.6
                                    ? "rgb(34, 197, 94)"
                                    : source.sentiment > 0.4
                                      ? "rgb(234, 179, 8)"
                                      : "rgb(239, 68, 68)",
                              } as React.CSSProperties
                            }
                          />
                          <span className="text-sm font-medium">{(source.sentiment * 100).toFixed(0)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={[
                        { date: '2023-05-12', sentiment: 0.58 },
                        { date: '2023-05-13', sentiment: 0.62 },
                        { date: '2023-05-14', sentiment: 0.59 },
                        { date: '2023-05-15', sentiment: 0.63 },
                        { date: '2023-05-16', sentiment: 0.67 },
                        { date: '2023-05-17', sentiment: 0.64 },
                        { date: '2023-05-18', sentiment: 0.65 },
                      ]}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[0, 1]} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="sentiment" name="Sentiment Score" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <ReferenceLine y={0.5} stroke="red" strokeDasharray="3 3" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="px-6 py-4">
              <CardTitle className="text-base">Recent Headlines</CardTitle>
              <CardDescription>Latest news affecting sentiment</CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="space-y-4">
                {newsSentiment[0].recentHeadlines.map((headline, index) => (
                  <div key={index} className="space-y-1 cursor-pointer hover:bg-muted/20 p-2 rounded-md">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{headline.title}</h4>
                      <Badge
                        variant={
                          headline.sentiment > 0.6 ? "success" : headline.sentiment > 0.4 ? "outline" : "destructive"
                        }
                      >
                        {(headline.sentiment * 100).toFixed(0)}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">2 hours ago • Economic Times</p>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full" onClick={() => {
                  toast({
                    title: "Opening News",
                    description: "Redirecting to news sources."
                  });
                }}>
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View All News
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-base">Social Media Sentiment</CardTitle>
            <CardDescription>Real-time sentiment from social platforms</CardDescription>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="cursor-pointer hover:bg-muted/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">Twitter</h3>
                    <Badge variant="success">72</Badge>
                  </div>
                  <Progress value={72} className="h-2 mb-2" />
                  <p className="text-xs text-muted-foreground">Based on 1,245 tweets</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:bg-muted/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">Reddit</h3>
                    <Badge variant="success">68</Badge>
                  </div>
                  <Progress value={68} className="h-2 mb-2" />
                  <p className="text-xs text-muted-foreground">Based on 328 posts</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:bg-muted/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">StockTwits</h3>
                    <Badge variant="outline">52</Badge>
                  </div>
                  <Progress value={52} className="h-2 mb-2" />
                  <p className="text-xs text-muted-foreground">Based on 567 messages</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Render accuracy tab content
  const renderAccuracyTab = () => {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-base">Historical Prediction Accuracy</CardTitle>
            <CardDescription>Performance metrics for prediction models</CardDescription>
          </CardHeader>
          <CardContent className="px-0 py-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Model</TableHead>
                  <TableHead>Timeframe</TableHead>
                  <TableHead className="text-right">Accuracy</TableHead>
                  <TableHead className="text-right">Sample Size</TableHead>
                  <TableHead className="text-right pr-6">Last Evaluated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {historicalAccuracy.map((record, index) => (
                  <TableRow key={index} className="cursor-pointer hover:bg-muted/20">
                    <TableCell className="pl-6 font-medium">{record.model}</TableCell>
                    <TableCell>{record.timeframe}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Progress value={record.accuracy * 100} className="w-16 h-2" />
                        <span>{(record.accuracy * 100).toFixed(1)}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{record.sampleSize}</TableCell>
                    <TableCell className="text-right pr-6">Today, 08:45 AM</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="px-6 py-4">
              <CardTitle className="text-base">Accuracy by Market Condition</CardTitle>
              <CardDescription>Model performance across different market regimes</CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="space-y-4">
                <Select defaultValue="NSE-BERT">
                  <SelectTrigger>
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    {enhancedAccuracyMetrics.map((metric) => (
                      <SelectItem key={metric.model} value={metric.model}>
                        {metric.model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={enhancedAccuracyMetrics[0].marketConditions}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="condition" />
                      <YAxis domain={[0.7, 0.9]} />
                      <Tooltip />
                      <Bar dataKey="accuracy" name="Accuracy" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="px-6 py-4">
              <CardTitle className="text-base">Advanced Metrics</CardTitle>
              <CardDescription>Detailed performance evaluation</CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="space-y-4">
                <Select defaultValue="NSE-BERT">
                  <SelectTrigger>
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    {enhancedAccuracyMetrics.map((metric) => (
                      <SelectItem key={metric.model} value={metric.model}>
                        {metric.model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Accuracy</span>
                      <span className="font-medium">
                        {(enhancedAccuracyMetrics[0].metrics.accuracy * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Precision</span>
                      <span className="font-medium">
                        {(enhancedAccuracyMetrics[0].metrics.precision * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Recall</span>
                      <span className="font-medium">
                        {(enhancedAccuracyMetrics[0].metrics.recall * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">F1 Score</span>
                      <span className="font-medium">
                        {(enhancedAccuracyMetrics[0].metrics.f1Score * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">ROC AUC</span>
                      <span className="font-medium">{enhancedAccuracyMetrics[0].metrics.roc_auc.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Sharpe Ratio</span>
                      <span className="font-medium">{enhancedAccuracyMetrics[0].metrics.sharpeRatio.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Profit Factor</span>
                      <span className="font-medium">{enhancedAccuracyMetrics[0].metrics.profitFactor.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Max Drawdown</span>
                      <span className="font-medium">
                        {(enhancedAccuracyMetrics[0].metrics.maxDrawdown * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-base">Prediction Error Analysis</CardTitle>
            <CardDescription>Detailed breakdown of prediction errors</CardDescription>
          </CardHeader>
          <CardContent className="px-6 py-4">
