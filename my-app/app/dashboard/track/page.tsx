"use client"

import { useState, useEffect } from "react"
import { ChevronRight, ChevronDown, Globe, RefreshCw, Search } from "lucide-react"
import AiChat from "@/components/ChatAi"
import Loader from "@/components/ui/SmallLoader"
import toast from "react-hot-toast"
import { CheckIcon } from "lucide-react"
import TrackSelectCard from "@/components/TrackItemCard"
export type TrackableItem = {
  ai_recommend_selector_name: string;
  info: string;
  actual_track: string;
  selected: boolean;
};

export default function TrackPanel() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState<any>(null)
  const [expanded, setExpanded] = useState(true)
  const [savedUrl, setSavedUrl] = useState<string | null>(null)
  const [track, setTrack] = useState("")
  type UrlState = "idle" | "loading" | "ok" | "error"
  const [urlState, setUrlState] = useState<UrlState>("idle")

  const [items, setItems] = useState<TrackableItem[]>([
    {
      ai_recommend_selector_name: "Price of Redmi Note 10 Pro",
      info: "This refers to the current selling price of the model on the webpage.",
      actual_track: "$1000",
      selected: false
    },
    {
      ai_recommend_selector_name: "Stock Status",
      info: "Whether product is currently in stock or unavailable.",
      actual_track: "In Stock",
      selected: false
    }
  ]);

  const toggleItem = (index: number) => {
    setItems(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, selected: !item.selected } : item
      )
    );
  };


  const analyze = async () => {
    setLoading(true)
    try {
      // Simulated API for now
      setAnalysis("Sample analysis data")
      setSavedUrl(url)
      setExpanded(false) // collapse panel
    } finally {
      setLoading(false)
    }
  }
  function extractJsonBlock(str?: string | null) {
    if (!str) return null;

    // 1. Try ```json block first
    let match = str.match(/```json([\s\S]*?)```/i);
    if (match) return match[1].trim();

    // 2. Try plain ``` block
    match = str.match(/```([\s\S]*?)```/);
    if (match) return match[1].trim();

    return null;
  }

  const checkUrlAccessible = async () => {
    try {
      setUrlState("loading");

      const res = await fetch(`/api/read?url=${encodeURIComponent(url)}`);
      if (res.ok) setUrlState("ok");

      const pageData = await res.json();

      // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/chat-groq`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ message: pageData.text, type_ai: "ai_card" })
      // });

      // const data = await response.json();

      // const raw = extractJsonBlock(data.reply);
      // console.log(raw)

      // if (!raw) {
      //   console.warn("No JSON found in AI output");
      //   return;
      // }

      // try {
      //   const parsed = JSON.parse(raw) as TrackableItem[];
      //   console.log("Parsed AI objects:", parsed);
      //   setItems(parsed);
      // } catch (err) {
      //   console.error("Failed to parse JSON:", err);
      // }

    } catch (error) {
      toast.error("URL not valid or Cant reach");
      setUrlState("error");
    }
  };
  const debounceSearching = async () => {
    try {


    } catch (error) {
      toast.error("Error while fetching data")
    }
  }


  function handleHover(e: any) {
    const el = e.target as HTMLElement;
    drawHoverBox(el);
  }
  function getSelector(el: HTMLElement): string {
    if (el.id) return `#${el.id}`;

    if (el.className && typeof el.className === "string") {
      const cls = el.className.trim().split(/\s+/).join(".");
      return `${el.tagName.toLowerCase()}.${cls}`;
    }
    console.log("hellio")
    console.log(el.textContent)
    return el.tagName.toLowerCase();
  }

  function drawHoverBox(el: HTMLElement) {
    const rect = el.getBoundingClientRect();
    const overlay = document.getElementById("overlay");
    if (!overlay) return;

    let box = document.getElementById("hover-box") as HTMLDivElement;
    if (!box) {
      box = document.createElement("div");
      box.id = "hover-box";
      box.style.position = "absolute";
      box.style.border = "2px solid #00eaff";
      box.style.background = "rgba(0,200,255,0.1)";
      box.style.pointerEvents = "none";
      overlay.appendChild(box);
    }

    box.style.left = `${rect.x}px`;
    box.style.top = `${rect.y}px`;
    box.style.width = `${rect.width}px`;
    box.style.height = `${rect.height}px`;
  }
  function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      const check = () => setIsMobile(window.innerWidth <= 768);
      check();
      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
    }, []);

    return isMobile;
  }

  const isMobile = useIsMobile();


  useEffect(() => {
    if (urlState !== "ok") return;

    const iframe = document.getElementById("preview-frame") as HTMLIFrameElement | null;
    if (!iframe) return;

    iframe.onload = () => {
      const doc = iframe.contentDocument;
      if (!doc) return;

      // Prevent navigation (disable normal click links)
      doc.addEventListener("click", (e: any) => {
        e.preventDefault();
        e.stopPropagation();

        const el = e.target as HTMLElement;
        const selector = getSelector(el);

        drawHoverBox(el);
        console.log("Clicked:",el.textContent);
      });

      // Hover effect
      doc.addEventListener("mousemove", (e: any) => {
        const el = e.target as HTMLElement;
        drawHoverBox(el);
      });
    };

    return () => {
      const doc = iframe?.contentDocument;
      if (!doc) return;
      doc.removeEventListener("mousemove", handleHover);
    };
  }, [urlState]);



  return (
    <div className="space-y-6">

      {/* Top Panel (both states share same element) */}
      <div
        className={`bg-secondary z-20 top-0 rounded-xl border border-accent transition-all duration-200 ${expanded ? "p-6" : "p-3 cursor-pointer hover:bg-primary/40"
          }`}
        onClick={() => !expanded && setExpanded(true)}
      >
        {/* Header Row */}
        <div className="flex items-center gap-2 mb-2">
          {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}

          {expanded ? (
            <h3 className="text-lg font-semibold">Website Tracking</h3>
          ) : (<div className="flex items-center gap-2">
            <span className="font-medium truncate">{savedUrl}</span>
            {analysis && (
              <Loader />
            )}
          </div>
          )}
        </div>

        {/* Expanded Input UI */}
        {expanded && (
          <div className="space-y-4 ">
            <div className="space-y-3">
              <div className="relative">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onBlur={() => { checkUrlAccessible() }}
                  placeholder="https://example.com"
                  className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 pl-11 focus:outline-none focus:border-accent overflow-hidden whitespace-nowrap text-ellipsis pr-24"
                />
                <Globe className="absolute left-3 top-3.5 w-5 h-5 text-accent" />
                {urlState === "loading" && (
                  <div className="absolute right-3 top-3.5">
                    <Loader />
                  </div>
                )}

                {urlState === "error" && (
                  <div className="absolute right-3 top-3.5 text-red-400 text-sm">
                    Not reachable
                  </div>
                )}

                {urlState === "ok" && url && (
                  <div className="absolute right-3 top-3.5 text-green-400 text-sm flex items-center gap-1">
                    <CheckIcon className="w-4 h-4" />
                    Checked
                  </div>
                )}
              </div>


              {/* What to track input */}
              {/* <div className="relative">
                <input
                  type="text"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  placeholder="What do you want to track? (ex: price, stock, heading)"
                  className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 pl-11 focus:outline-none focus:border-accent"
                />
                <Search className="absolute left-3 top-3.5 w-5 h-5 text-accent" />
              </div> */}
              <h1>Preview</h1>
              {urlState === "ok" &&
                <div id="iframe-wrap" style={{
                  position: "relative",
                  width: "100%",
                  height: "700px",
                  border: "1px solid #333"
                }}>
                  <iframe
                    id="preview-frame"
                    src={`/api/proxy?url=${encodeURIComponent(url)}&mobile=${isMobile ? 1 : 0}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      pointerEvents: "auto",
                      overflow: "auto"
                    }}
                  />
                  <div
                    id="overlay"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      pointerEvents: "none"
                    }}
                  />
                </div>
              }


            </div>
            <div className="space-y-3 max-h-screen overflow-auto ">
              {items.map((item, idx) => (
                <TrackSelectCard
                  key={idx}
                  item={item}
                  onToggle={() => toggleItem(idx)}
                />
              ))}
            </div>
            <div className="flex gap-4 ">
              <button className="w-full cursor-pointer bg-accent text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50">
                Confirm Track
              </button>
              <button
                disabled={urlState != "ok"}
                onClick={(e) => { e.stopPropagation(); analyze() }}
                className="w-full cursor-pointer bg-accent text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Analyze Website
                  </>
                )}
              </button></div>


            {analysis && (
              <div className="pt-4 border-t border-accent/20">
                <p className="text-sm opacity-70">Analysis Loaded...</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* AiChat ALWAYS comes after panel, but visible only after analysis */}
      {analysis && (
        <div className="pt-2">
          <AiChat url={url} urlState={urlState} />
        </div>
      )}

    </div>
  )
}
