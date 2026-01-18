"use client"

import { useState, useEffect } from "react"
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary/90 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
                AI Website Tracker
              </h1>
              <p className="text-gray-300 mt-2">Intelligent website analytics powered by AI</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => document.getElementById('settings-modal')?.showModal()}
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
          <div className="flex items-center justify-center mb-8">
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

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column - URL Input & Settings */}
          <div className="md:col-span-1 space-y-6">
          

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

          {/* Middle Column - AI Analysis Results */}
          <div className="md:col-span-2 space-y-6">
            {/* AI Analysis Card */}
            {aiAnalysis && (
              <div className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      AI Analysis Results
                    </h3>
                    <p className="text-gray-300 mt-1">Select tracking features for your website</p>
                  </div>
                  <div className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                    {aiAnalysis.confidence}% Confidence
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {aiAnalysis.features.map((feature) => (
                    <div
                      key={feature.id}
                      onClick={() => toggleFeature(feature.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${feature.selected ? 'border-accent bg-accent/10' : 'border-accent/20 bg-primary/30 hover:bg-primary/50'}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg border ${getCategoryColor(feature.category)}`}>
                          {getCategoryIcon(feature.category)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">{feature.name}</h4>
                            {feature.selected ? (
                              <CheckCircle className="w-5 h-5 text-accent" />
                            ) : (
                              <div className="w-5 h-5 border-2 border-accent/30 rounded"></div>
                            )}
                          </div>
                          <p className="text-sm text-gray-300 mt-1">{feature.description}</p>
                          <span className={`inline-block px-2 py-1 text-xs rounded-full mt-2 ${getCategoryColor(feature.category)}`}>
                            {feature.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Recommendations */}
                <div className="bg-primary/50 rounded-xl p-4 mb-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-accent" />
                    AI Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {aiAnalysis.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <ChevronRight className="w-4 h-4 text-accent mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Selected Features Summary */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-300">
                      Selected: {aiAnalysis.features.filter(f => f.selected).length} of {aiAnalysis.features.length} features
                    </p>
                  </div>
                  <button
                    onClick={() => setVerificationStep(3)}
                    className="bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-300 flex items-center gap-2"
                  >
                    Continue to Verification
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Verification Step */}
            {verificationStep >= 3 && (
              <div className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Verification & Setup
                    </h3>
                    <p className="text-gray-300 mt-1">Add notes and verify tracking setup</p>
                  </div>
                  {verificationResult !== null && (
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${verificationResult ? 'bg-green-500/20 text-green-300' : 'bg-danger/20 text-danger'}`}>
                      {verificationResult ? 'Verified ✓' : 'Failed ✗'}
                    </div>
                  )}
                </div>

                {/* User Notes */}
                <div className="space-y-4 mb-6">
                  <label className="text-sm font-medium text-gray-300">Additional Notes for AI</label>
                  <textarea
                    value={userNotes}
                    onChange={(e) => setUserNotes(e.target.value)}
                    rows={4}
                    className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                    placeholder="Add any specific tracking requirements or notes for the AI..."
                  />
                </div>

                {/* Verification Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={verifyTracking}
                    disabled={verificationLoading}
                    className="flex-1 bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {verificationLoading ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        Verify & Setup Tracking
                      </>
                    )}
                  </button>
                  <button
                    onClick={resetProcess}
                    className="flex-1 bg-primary hover:bg-primary/80 border border-accent/30 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-300"
                  >
                    Start Over
                  </button>
                </div>

                {/* Verification Result */}
                {verificationResult !== null && (
                  <div className={`mt-6 p-4 rounded-xl ${verificationResult ? 'bg-green-500/10 border border-green-500/20' : 'bg-danger/10 border border-danger/20'}`}>
                    <div className="flex items-start gap-3">
                      {verificationResult ? (
                        <CheckCircle className="w-6 h-6 text-green-500 mt-0.5" />
                      ) : (
                        <XCircle className="w-6 h-6 text-danger mt-0.5" />
                      )}
                      <div>
                        <h4 className="font-semibold">
                          {verificationResult ? 'Tracking Successfully Verified!' : 'Verification Failed'}
                        </h4>
                        <p className="text-gray-300 mt-1">
                          {verificationResult 
                            ? 'Your tracking setup has been verified and is now active. The AI will begin collecting data according to your settings.'
                            : 'There was an issue with the verification. Please check your settings and try again.'}
                        </p>
                        {verificationResult && (
                          <button
                            onClick={startTracking}
                            className="mt-3 bg-accent hover:bg-accent/80 text-white font-semibold py-2 px-4 rounded-lg transition-all flex items-center gap-2"
                          >
                            <Play className="w-4 h-4" />
                            Start Tracking Now
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Stats */}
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

        {/* Settings Modal */}
        <dialog id="settings-modal" className="bg-secondary/90 backdrop-blur-sm rounded-2xl border border-accent/20 text-white max-w-md w-full p-0">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Tracking Settings</h3>
              <button
                onClick={() => document.getElementById('settings-modal')?.close()}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Tracking Interval</label>
                  <select
                    value={settings.interval}
                    onChange={(e) => updateSetting('interval', parseInt(e.target.value))}
                    className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3 focus:outline-none focus:border-accent"
                  >
                    <option value="30">30 seconds</option>
                    <option value="60">1 minute</option>
                    <option value="120">2 minutes</option>
                    <option value="300">5 minutes</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Max Tracking Depth</label>
                  <select
                    value={settings.maxDepth}
                    onChange={(e) => updateSetting('maxDepth', parseInt(e.target.value))}
                    className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3 focus:outline-none focus:border-accent"
                  >
                    <option value="1">Surface Level</option>
                    <option value="2">Medium Depth</option>
                    <option value="3">Deep Analysis</option>
                    <option value="5">Complete Scan</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Privacy Mode</p>
                    <p className="text-sm text-gray-300">Anonymize user data</p>
                  </div>
                  <div 
                    onClick={() => updateSetting('privacyMode', !settings.privacyMode)}
                    className={`w-12 h-6 rounded-full cursor-pointer transition-all ${settings.privacyMode ? 'bg-accent' : 'bg-primary border border-accent/30'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transform transition-all mt-0.5 ${settings.privacyMode ? 'translate-x-7' : 'translate-x-1'}`}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Alert Threshold ({settings.alertThreshold}%)</label>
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

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => document.getElementById('settings-modal')?.close()}
                  className="flex-1 bg-accent hover:bg-accent/80 text-white font-semibold py-3 px-6 rounded-xl transition-all"
                >
                  Save Settings
                </button>
                <button
                  onClick={() => document.getElementById('settings-modal')?.close()}
                  className="flex-1 bg-primary hover:bg-primary/80 border border-accent/30 text-white font-semibold py-3 px-6 rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </dialog>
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