"use client"

import { useState } from "react"
import { Trash2, Plus, X } from "lucide-react"
import type { AI_SUGGEST_INFO } from "@/app/dashboard/track/page"

export default function TrackSelectCard({ item }: { item: { ai_info: AI_SUGGEST_INFO, website_image: string } }) {
  const [title, setTitle] = useState(item.ai_info.title)
  const [description, setDescription] = useState(item.ai_info.description)
  const [values, setValues] = useState<string[]>(item.ai_info.current_values || [])
  const [newValue, setNewValue] = useState("")

  function addValue() {
    if (!newValue.trim()) return
    setValues(prev => [...prev, newValue.trim()])
    setNewValue("")
  }

  function removeValue(v: string) {
    setValues(prev => prev.filter(x => x !== v))
  }

  function deleteCard() {
    // your delete handler here
  }

  return (
    <div
      className="rounded-xl p-4 mb-3 text-white flex flex-col gap-3"
      style={{ backgroundColor: "#132440", border: "1px solid #3B9797" }}
    >
      {/* Title + Delete Button */}
      <div className="flex items-center justify-between">
        <div>
          <img src={item.website_image} alt="Website Logo" width={24} height={24} className="rounded mr-2 inline-block" />  
          <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="flex-1 bg-transparent text-white text-lg font-semibold outline-none"
          placeholder="Enter title..."
        />
        </div>
        

        <button
          onClick={deleteCard}
          className="ml-3 text-white px-2 py-1 rounded"
          style={{ backgroundColor: "#BF092F" }}
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Description */}
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        className="w-full rounded-md p-2 text-sm text-white outline-none"
        placeholder="Enter description..."
        style={{ backgroundColor: "#16476A" }}
      />

      {/* Current Values */}
      <div className="flex flex-col gap-2">
        <div className="text-sm opacity-80">Current Values:</div>

        <div className="flex flex-wrap gap-2">
          {values.map(v => (
            <div
              key={v}
              className="px-2 py-1 rounded flex items-center gap-1 text-sm"
              style={{ backgroundColor: "#3B9797" }}
            >
              {v}
              <button onClick={() => removeValue(v)}>
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        {/* Add new value */}
        <div className="flex gap-2 mt-1">
          <input
            value={newValue}
            onChange={e => setNewValue(e.target.value)}
            className="flex-1 rounded p-2 text-sm outline-none"
            placeholder="Add value..."
            style={{ backgroundColor: "#16476A" }}
          />

          <button
            onClick={addValue}
            className="px-3 rounded flex items-center justify-center"
            style={{ backgroundColor: "#3B9797" }}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
