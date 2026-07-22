"use client"

import { useEffect, useRef, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from 'remark-gfm'
import { AiService } from "@/lib/ai-service"

export default function AiChat({ url, urlState }: { url: string, urlState:string}) {
  const [messages, setMessages] = useState<{ role: "user" | "ai", text: string }[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [text, setText] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)
  const [aiTextFromGroq, setAiTextFromGroq] = useState("")
  const aiServiceRef = useRef(new AiService())

  type ChatMessage = {
    role: "user" | "ai"
    text: string
  }

  const sendMessage = async (message: string, type_ai: string) => {
    if (!message.trim()) return

    const userMsg: ChatMessage = { role: "user", text: message }
    setMessages(prev => [...prev, userMsg])

    setText("")
    setLoading(true)

    try {
      const aiService = aiServiceRef.current
      const textFromAi = await aiService.chatGroq(message, type_ai)
      
      console.log("text from ai", textFromAi)
      setAiTextFromGroq(textFromAi)
      setMessages(prev => [...prev, { role: "ai", text: textFromAi }])
    } catch (err) {
      console.error("AI Error:", err)
      const errorMsg = "Failed to get AI response. Make sure NEXT_PUBLIC_GROQ_API_KEY is set."
      setMessages(prev => [...prev, { role: "ai", text: errorMsg }])
    } finally {
      setLoading(false)
      scrollToBottom()
    }
  }

  const getPageData = async (url: string) => {
    const res = await fetch(`/api/read?url=${encodeURIComponent(url)}`)
    const data = await res.json()
    return data.text || "No text found on the page."
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pageText = await getPageData(url)
        await sendMessage(pageText,"ai_chat")
      } catch (err) {
        console.error("Failed:", err)
      }
    }
    fetchData()
  }, [])

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      })
    }, 30)
  }

  return (
    <div className="relative h-full w-full flex flex-col bg-black">

      {/* TOP FLOATING URL BAR */}
      <div className="sticky top-0 z-50 bg-black py-2 px-3 border-b border-gray-700">
        <span className="text-gray-200 text-sm">Tracking: {url}</span>
      </div>

      {/* SCROLLING CHAT AREA */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-2 space-y-3 pb-20">

        {messages.map((msg, i) => (
          <div key={i} className="text-white text-lg">
            <span className="font-medium text-accent">{msg.role === "user" ? "You: " : "AI: "}</span>
            {msg.role === "ai" ? (
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown>
              </div>
            ) : (
              <span>{msg.text}</span>
            )}
          </div>
        ))}

        {loading && !text && (
          <div className="text-gray-400 animate-pulse">AI is thinking...</div>
        )}
      </div>

      {/* BOTTOM FLOATING INPUT */}
      <div className="absolute bottom-0 left-0 w-full bg-black border-t border-gray-700 px-3 py-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage(input,"ai_chat")}
          placeholder="Ask AI something..."
          className="w-full bg-transparent outline-none text-white py-2"
        />
      </div>
    </div>
  )
}
