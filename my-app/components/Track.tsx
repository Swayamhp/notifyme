"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import {
  Search,
  CheckCircle,
  XCircle,
  Settings,
  Clock,
  AlertCircle,
  Link,
  ChevronRight,
  Copy,
  Zap,
  BarChart,
  Eye,
  Save,
  RefreshCw,
  Shield,
  Lock,
  Globe,
  Calendar,
  Users,
  ShoppingCart,
  MousePointerClick,
  TrendingUp,
  Database
} from "lucide-react"

type TrackingFeature = {
  id: string
  name: string
  description: string
  category: 'analytics' | 'engagement' | 'conversion' | 'technical'
  selected: boolean
}

type TrackingSettings = {
  interval: number
  maxDepth: number
  privacyMode: boolean
  alertThreshold: number
}

type AiAnalysis = {
  features: TrackingFeature[]
  recommendations: string[]
  confidence: number
}

export default function TrackingPage() {
  // States
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [aiAnalysis, setAiAnalysis] = useState<AiAnalysis | null>(null)
  const [verificationStep, setVerificationStep] = useState(1)
  const [userNotes, setUserNotes] = useState("")
  const [verificationLoading, setVerificationLoading] = useState(false)
  const [verificationResult, setVerificationResult] = useState<boolean | null>(null)
  const [trackingActive, setTrackingActive] = useState(false)
  const [aiMessages, setAiMessages] = useState<{ role: string; content: string }[]>([])
  const [aiInput, setAiInput] = useState("")
  const [aiLoading, setAiLoading] = useState(false)
  const [settings, setSettings] = useState<TrackingSettings>({
    interval: 60,
    maxDepth: 3,
    privacyMode: true,
    alertThreshold: 80
  })

  // Initial features list (AI would normally generate these)
  const initialFeatures: TrackingFeature[] = [
    { id: '1', name: 'Page Views', description: 'Track total page views and unique visits', category: 'analytics', selected: true },
    { id: '2', name: 'User Sessions', description: 'Monitor user session duration and paths', category: 'analytics', selected: true },
    { id: '3', name: 'Click Tracking', description: 'Track clicks on buttons and links', category: 'engagement', selected: true },
    { id: '4', name: 'Scroll Depth', description: 'Measure how far users scroll on pages', category: 'engagement', selected: false },
    { id: '5', name: 'Conversion Events', description: 'Track form submissions and purchases', category: 'conversion', selected: false },
    { id: '6', name: 'Bounce Rate', description: 'Monitor single-page sessions', category: 'analytics', selected: true },
    { id: '7', name: 'Device Analytics', description: 'Track device types and screen sizes', category: 'technical', selected: false },
    { id: '8', name: 'Geographic Data', description: 'Track user locations', category: 'analytics', selected: false },
    { id: '9', name: 'Referrer Sources', description: 'Monitor traffic sources', category: 'analytics', selected: true },
    { id: '10', name: 'Custom Events', description: 'Track custom user interactions', category: 'engagement', selected: false },
    { id: '11', name: 'Error Tracking', description: 'Monitor JavaScript errors', category: 'technical', selected: true },
    { id: '12', name: 'Performance Metrics', description: 'Track page load times', category: 'technical', selected: false },
  ]

  // Simulate AI analysis
  const analyzeWebsite = async (url: string) => {
    setLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    const analysis: AiAnalysis = {
      features: initialFeatures,
      recommendations: [
        "Enable click tracking for major CTAs",
        "Monitor conversion events for form submissions",
        "Track user sessions to understand engagement",
        "Consider privacy mode for sensitive data"
      ],
      confidence: 87
    }

    setAiAnalysis(analysis)
    setLoading(false)
    setVerificationStep(2)
  }

  // Toggle feature selection
  const toggleFeature = (id: string) => {
    if (aiAnalysis) {
      setAiAnalysis({
        ...aiAnalysis,
        features: aiAnalysis.features.map(feature =>
          feature.id === id ? { ...feature, selected: !feature.selected } : feature
        )
      })
    }
  }

  // Verify tracking setup
  const verifyTracking = async () => {
    setVerificationLoading(true)
    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 1500))

    const success = userNotes.length > 10 // Simple validation
    setVerificationResult(success)
    setVerificationStep(3)
    setVerificationLoading(false)

    if (success) {
      setTrackingActive(true)
    }
  }

  // Start tracking
  const startTracking = () => {
    setTrackingActive(true)
  }

  // Reset the process
  const resetProcess = () => {
    setUrl("")
    setAiAnalysis(null)
    setVerificationStep(1)
    setUserNotes("")
    setVerificationResult(null)
    setTrackingActive(false)
  }

  // Update settings
  const updateSetting = (key: keyof TrackingSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'analytics': return <BarChart className="w-4 h-4" />
      case 'engagement': return <Eye className="w-4 h-4" />
      case 'conversion': return <TrendingUp className="w-4 h-4" />
      case 'technical': return <Database className="w-4 h-4" />
      default: return <BarChart className="w-4 h-4" />
    }
  }

  // Get category color
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'analytics': return "border-accent text-accent"
      case 'engagement': return "border-secondary text-secondary"
      case 'conversion': return "border-green-500 text-green-500"
      case 'technical': return "border-purple-500 text-purple-500"
      default: return "border-accent text-accent"
    }
  }

  // Handle AI message
  const handleAiMessage = async () => {
    if (!aiInput.trim()) return

    const userMessage = { role: "user" as const, content: aiInput }
    const updatedMessages = [...aiMessages, userMessage]
    
    // Pre-add empty assistant message for immediate UI feedback
    setAiMessages([...updatedMessages, { role: "assistant" as const, content: "" }])
    setAiInput("")
    setAiLoading(true)

    try {
      const payloadMessages = updatedMessages.map((msg, idx) => ({
        id: `m-${Date.now()}-${idx}`,
        role: msg.role,
        parts: [{ type: "text", text: msg.content }],
      }))

      // Use Supabase SDK to invoke edge function
      const { data, error } = await supabase.functions.invoke('stream-text-with-ai-sdk', {
        body: { 
          messages: payloadMessages,
          model: 'llama-3.3-70b-versatile' 
        },
      })

      if (error) throw error
      if (!data) throw new Error('No response data')

      // Handle streaming response
      const reader = data.getReader ? data.getReader() : data.body?.getReader()
      if (!reader) throw new Error('Cannot read response stream')

      const decoder = new TextDecoder()
      let currentAssistantContent = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n').filter((line: string) => line.trim() !== '')

        for (const line of lines) {
          if (line.startsWith('0:')) {
            try {
              const text = JSON.parse(line.slice(2))
              currentAssistantContent += text

              // Update state in real-time as chunks arrive
              setAiMessages(prev => {
                const newMessages = [...prev]
                if (newMessages[newMessages.length - 1]?.role === "assistant") {
                  newMessages[newMessages.length - 1].content = currentAssistantContent
                }
                return newMessages
              })
            } catch (parseError) {
              console.error('Failed to parse stream chunk:', parseError)
            }
          }
        }
      }
    } catch (error) {
      console.error('AI Error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setAiMessages(prev => {
        const newMessages = [...prev]
        if (newMessages[newMessages.length - 1]?.role === "assistant") {
          newMessages[newMessages.length - 1].content = `Sorry, I couldn't process your request. Error: ${errorMessage}`
        }
        return newMessages
      })
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary/90 text-white flex flex-col">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
                AI Website Tracker
              </h1>
              <p className="text-gray-300 mt-2">Intelligent website analytics powered by AI</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                className="bg-secondary/50 hover:bg-secondary/70 backdrop-blur-sm rounded-xl p-3 border border-accent/20 transition-all"
              >
                <Settings className="w-5 h-5" />
              </button>
              {trackingActive && (
                <div className="flex items-center gap-2 bg-green-500/20 text-green-300 px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Tracking Active</span>
                </div>
              )}
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mt-8">
            <div className="flex items-center">
              {/* Step 1 */}
              <div className={`flex flex-col items-center ${verificationStep >= 1 ? 'text-accent' : 'text-gray-500'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${verificationStep >= 1 ? 'bg-accent' : 'bg-secondary/50'} border ${verificationStep >= 1 ? 'border-accent' : 'border-accent/20'}`}>
                  <Link className="w-5 h-5" />
                </div>
                <span className="text-sm mt-2">Enter URL</span>
              </div>
              <div className={`w-24 h-1 mx-4 ${verificationStep >= 2 ? 'bg-accent' : 'bg-secondary/50'}`}></div>

              {/* Step 2 */}
              <div className={`flex flex-col items-center ${verificationStep >= 2 ? 'text-accent' : 'text-gray-500'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${verificationStep >= 2 ? 'bg-accent' : 'bg-secondary/50'} border ${verificationStep >= 2 ? 'border-accent' : 'border-accent/20'}`}>
                  <Zap className="w-5 h-5" />
                </div>
                <span className="text-sm mt-2">AI Analysis</span>
              </div>
              <div className={`w-24 h-1 mx-4 ${verificationStep >= 3 ? 'bg-accent' : 'bg-secondary/50'}`}></div>

              {/* Step 3 */}
              <div className={`flex flex-col items-center ${verificationStep >= 3 ? 'text-accent' : 'text-gray-500'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${verificationStep >= 3 ? 'bg-accent' : 'bg-secondary/50'} border ${verificationStep >= 3 ? 'border-accent' : 'border-accent/20'}`}>
                  <Shield className="w-5 h-5" />
                </div>
                <span className="text-sm mt-2">Verification</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Column - Preview Section */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6" style={{ borderRight: "1px solid rgba(255,255,255,0.1)" }}>
            <h2 className="text-2xl font-bold mb-6">Tracking Setup</h2>

            <div className="space-y-6">


              {/* Tracking Settings Preview */}
              <div className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Tracking Settings
                </h3>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Tracking Interval</span>
                      <span className="font-medium">{settings.interval} seconds</span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="300"
                      step="30"
                      value={settings.interval}
                      onChange={(e) => updateSetting('interval', parseInt(e.target.value))}
                      className="w-full h-2 bg-primary rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Privacy Mode</span>
                      <div
                        onClick={() => updateSetting('privacyMode', !settings.privacyMode)}
                        className={`w-12 h-6 rounded-full cursor-pointer transition-all ${settings.privacyMode ? 'bg-accent' : 'bg-primary border border-accent/30'}`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transform transition-all mt-0.5 ${settings.privacyMode ? 'translate-x-7' : 'translate-x-1'}`}></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Alert Threshold</span>
                      <span className="font-medium">{settings.alertThreshold}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="100"
                      step="5"
                      value={settings.alertThreshold}
                      onChange={(e) => updateSetting('alertThreshold', parseInt(e.target.value))}
                      className="w-full h-2 bg-primary rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - AI Chat Section */}
            <div className="w-96 flex flex-col bg-secondary/30 border-l border-accent/20">
              {/* AI Header */}
              <div className="p-6 border-b border-accent/20">
                <h2 className="text-2xl font-bold">AI Tracking Chat</h2>
                <p className="text-sm text-gray-300 mt-2">Ask questions about tracking</p>
              </div>

              {/* AI Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {aiMessages.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-center text-sm text-gray-400">
                    <p>Start a conversation about your tracking setup!</p>
                  </div>
                ) : (
                  aiMessages.map((message, index) => (
                    <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className="max-w-xs px-4 py-2 rounded-lg text-sm"
                        style={{
                          background: message.role === "user" ? "rgba(var(--color-accent), 0.8)" : "rgba(255,255,255,0.1)",
                          color: message.role === "user" ? "white" : "inherit",
                        }}
                      >
                        {message.content}
                      </div>
                    </div>
                  ))
                )}
                {aiLoading && (
                  <div className="flex justify-start">
                    <div className="px-4 py-2 rounded-lg text-sm bg-secondary/50">
                      <span className="inline-block animate-pulse">Thinking...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* AI Input */}
              <div className="p-4 border-t border-accent/20">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && !aiLoading && handleAiMessage()}
                    placeholder="Ask AI..."
                    className="flex-1 px-3 py-2 text-sm bg-primary border border-accent/30 rounded-lg focus:outline-none focus:border-accent transition-all"
                    disabled={aiLoading}
                  />
                  <button
                    onClick={handleAiMessage}
                    disabled={aiLoading || !aiInput.trim()}
                    className="px-3 py-2 text-sm font-medium bg-accent hover:bg-accent/90 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* AI Analysis Card */}
        </div>

        {/* Bottom Stats */}
        <div className="p-4 md:p-6 border-t border-accent/20">
          {trackingActive && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-secondary/50 backdrop-blur-sm rounded-xl p-4 border border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/20 rounded-lg">
                    <Eye className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-sm text-gray-400">Page Views</div>
                  </div>
                </div>
              </div>
              <div className="bg-secondary/50 backdrop-blur-sm rounded-xl p-4 border border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary/20 rounded-lg">
                    <Users className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">842</div>
                    <div className="text-sm text-gray-400">Unique Visitors</div>
                  </div>
                </div>
              </div>
              <div className="bg-secondary/50 backdrop-blur-sm rounded-xl p-4 border border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 rounded-lg">
                    <MousePointerClick className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">34%</div>
                    <div className="text-sm text-gray-400">Click Rate</div>
                  </div>
                </div>
              </div>
              <div className="bg-secondary/50 backdrop-blur-sm rounded-xl p-4 border border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">2.4m</div>
                    <div className="text-sm text-gray-400">Avg. Session</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Missing icon component
function Play({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}