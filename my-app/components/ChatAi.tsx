"use client"

import { useEffect, useRef, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from 'remark-gfm'; // Import the plugin

export default function AiChat({ url, urlState }: { url: string, urlState:string}) {
  const [messages, setMessages] = useState<{ role: "user" | "ai", text: string }[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [text, setText] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  // FIX: replace normal variable with state to trigger re-render
  const [aiTextFromGroq, setAiTextFromGroq] = useState("")

  type ChatMessage = {
    role: "user" | "ai"
    text: string
  }

  const sendMessage = async (message: string,type_ai:string) => {
    if (!message.trim()) return

    const userMsg: ChatMessage = { role: "user", text: message }
    setMessages(prev => [...prev, userMsg])

    setText("")
    setLoading(true)

    // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/stream`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ message })
    // })

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/chat-groq`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message,type_ai })
    })

    if (!res.body) return setLoading(false)

    const textFromAi = await res.json()
    console.log("text from ai", textFromAi)

    // FIX: store markdown in state so ReactMarkdown renders it
    setAiTextFromGroq(textFromAi.reply)

    // const reader = res.body.getReader()
    // const decoder = new TextDecoder()
    let aiText = ""

    // while (true) {
    //   const { value, done } = await reader.read()
    //   if (done) break
    //   aiText += decoder.decode(value)
    //   setText(aiText)
    //   scrollToBottom()
    // }

    // setMessages(prev => [...prev, { role: "ai", text: aiText }])

    setMessages(prev => [...prev, { role: "ai", text: textFromAi.reply }])

    setLoading(false)
    scrollToBottom()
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
