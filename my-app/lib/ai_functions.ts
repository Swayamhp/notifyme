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