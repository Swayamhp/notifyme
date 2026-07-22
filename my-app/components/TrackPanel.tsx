"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronRight, ChevronDown, Globe, RefreshCw, Search, CheckIcon, Send, MessageCircle } from "lucide-react"
import AiChat from "@/components/ChatAi"
import Loader from "@/components/ui/SmallLoader"
import toast from "react-hot-toast"
import TrackSelectCard from "@/components/TrackItemCard"
import Cookies from "js-cookie"
import { supabase } from "@/lib/supabase"


export interface AI_SUGGEST_INFO {
  title: string;
  description: string;
  current_values: string[];
};
export interface RAW_ELEMENT_INFO {
  tag: string
  element_id: string
  className: string
  text: string | null
  selector: string
  fullElement: string
  parentId: string | null
  parentSelector: string
  fullParentEle: string
}
export interface TRACK_ITEMS {
  track_id: number,
  ai_info: AI_SUGGEST_INFO,
  raw_ele: RAW_ELEMENT_INFO,
  host_url: string
  website_image: string
}
interface TrackPanelProps {
  serverToken: string;
  serverUserId: string;
}


export default function TrackPanel({ serverToken, serverUserId }: TrackPanelProps) {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState<any>(null)
  const [expanded, setExpanded] = useState(true)
  const [savedUrl, setSavedUrl] = useState<string | null>(null)
  const [track, setTrack] = useState("")
  type UrlState = "idle" | "loading" | "ok" | "error"
  const [urlState, setUrlState] = useState<UrlState>("idle")
  const [selectedRect, setSelectedRect] = useState<DOMRect>();
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);
  const [showSaveButton, setShowSaveButton] = useState(false);
  const [saveButtonPosition, setSaveButtonPosition] = useState({ x: 0, y: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const selectedElRef = useRef<HTMLElement | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [trackCount, setTrackCounter] = useState(0)
  const [trackItems, setTrackItems] = useState<TRACK_ITEMS[]>([]);
  const [userId, setUserId] = useState<string>("");
  const [cookieValue, setCookieValue] = useState('');
  const [aiMessages, setAiMessages] = useState<{ role: string; content: string }[]>([])
  const [aiInput, setAiInput] = useState("")
  const [aiLoading, setAiLoading] = useState(false)

  const rawElements = [];
  useEffect(() => {
    // This runs only on the client side
    const name = 'access_token';
    const value = document.cookie
      .split('; ')
      .find(row => row.startsWith(`${name}=`))
      ?.split('=')[1];

    if (value) {
      setCookieValue(value);
    }
    console.log("Cookie Value:", cookieValue);
  }, [])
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

  function extractJsonBlock(str: string) {
    if (!str) return null;

    return str
      .replace(/```json/i, '')
      .replace(/```/g, '')
      .trim();
  }



  const checkUrlAccessible = async () => {
    try {
      setUrlState("loading");

      const res = await fetch(`/api/read?url=${encodeURIComponent(url)}`);
      if (res.ok) setUrlState("ok");

      const pageData = await res.json();

    } catch (error) {
      toast.error("URL not valid or Cant reach");
      setUrlState("error");
    }
  };

  function handleHover(e: any) {
    const el = e.target as HTMLElement;
    drawHoverBox(el);
    setHoveredElement(el);

    // Track mouse position within iframe
    const rect = el.getBoundingClientRect();
    const iframe = iframeRef.current;
    if (iframe) {
      const iframeRect = iframe.getBoundingClientRect();
      const relativeX = e.clientX - iframeRect.left;
      const relativeY = e.clientY - iframeRect.top;
      setMousePosition({ x: relativeX, y: relativeY });
    }

    // Clear any existing timeout
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    // Show save button after a short delay
    hoverTimeoutRef.current = setTimeout(() => {
      if (el.tagName !== 'HTML' && el.tagName !== 'BODY' &&
        el.tagName !== 'HEAD' && el.id !== 'overlay' &&
        el.id !== 'hover-box' && el.id !== 'selected-box') {

        // Position save button near mouse pointer
        const iframe = iframeRef.current;
        if (iframe) {
          const iframeRect = iframe.getBoundingClientRect();
          setSaveButtonPosition({
            x: e.clientX, // Offset from cursor
            y: e.clientY   // Offset above cursor
          });
          setShowSaveButton(true);
        }
      }
    }, 300);
  }

  function handleMouseMove(e: any) {
    // Update mouse position for save button positioning
    const iframe = iframeRef.current;
    if (iframe && showSaveButton) {
      const iframeRect = iframe.getBoundingClientRect();
      setSaveButtonPosition({
        x: e.clientX,
        y: e.clientY
      });
    }
  }

  function handleMouseLeave() {
    // Clear timeout if mouse leaves before showing button
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setShowSaveButton(false);
  }

  function cleanHTML(html: string): string {
    const div = document.createElement("div");
    div.innerHTML = html;

    function clean(node: HTMLElement) {
      // remove scripts + styles + iframes + noscript etc
      ["SCRIPT", "STYLE", "IFRAME", "NOSCRIPT"].forEach(tag => {
        const els = node.getElementsByTagName(tag);
        Array.from(els).forEach(el => el.remove());
      });

      // remove all attributes (class, id, data-*, style, etc)
      const all = node.getElementsByTagName("*");
      Array.from(all).forEach(el => {
        // remove attributes
        for (let i = el.attributes.length - 1; i >= 0; i--) {
          el.removeAttribute(el.attributes[i].name);
        }
      });

      // remove empty nodes (no text + no children)
      function removeEmpty(el: HTMLElement) {
        const children = Array.from(el.children) as HTMLElement[];
        children.forEach(removeEmpty);

        const hasText = el.textContent && el.textContent.trim().length > 0;
        const hasChild = el.children.length > 0;

        if (!hasText && !hasChild) {
          el.remove();
        }
      }

      removeEmpty(node);
    }

    clean(div);
    return div.innerHTML.trim();
  }

  async function handleSaveElement() {
    if (!hoveredElement) return;
    const parentEleContext = findCard(hoveredElement);
    // Extract element info for saving
    const elementInfo: RAW_ELEMENT_INFO = {
      tag: hoveredElement.tagName,
      element_id: hoveredElement.id,
      className: hoveredElement.className,
      text: hoveredElement.textContent?.substring(0, 50) + (hoveredElement.textContent && hoveredElement.textContent.length > 50 ? '...' : ''),
      selector: getSelector(hoveredElement),
      fullElement: hoveredElement.outerHTML,
      parentId: hoveredElement.parentElement?.id!,
      parentSelector: getSelector(hoveredElement.parentElement!),
      fullParentEle: cleanHTML(parentEleContext.textContent).trim(),
    };

    console.log("Saved element:", elementInfo);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/chat-groq`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: elementInfo,
          type_ai: "ai_track"
        }),
      })

      const data = await res.json()
      console.log("This is data from ai", data);
      if (res.ok) {
        const jsonText = extractJsonBlock(data.reply);
        if (!jsonText) throw new Error("No JSON block found")
        const ai_obj = JSON.parse(jsonText);
        const trackEle: TRACK_ITEMS = {
          track_id: trackCount,
          ai_info: ai_obj,
          raw_ele: elementInfo,
          host_url: new URL(url).host,
          website_image: `https://www.google.com/s2/favicons?sz=256&domain=${new URL(url).host}`

        }
        console.log("Final track element:", trackEle);
        console.log("Image of the website", trackEle.website_image);
        setTrackCounter(trackCount + 1);
        setTrackItems((prev) => [trackEle, ...prev]);

      }

    } catch (error: any) {
      console.log(error.message)
      toast.error(error.message)
    }
    // Show success toast
    toast.success('Element saved successfully!', {
      duration: 3000,
      position: 'bottom-right',
    });

    // Hide the save button after saving
    setShowSaveButton(false);
  }

  function getSelector(el: HTMLElement): string {
    if (el.id) return `#${el.id}`;

    if (el.className && typeof el.className === "string") {
      const cls = el.className.trim().split(/\s+/).join(".");
      return `${el.tagName.toLowerCase()}.${cls}`;
    }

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
      box.style.zIndex = "9998";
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
  // -------------------------------
  // 1. Size heuristics
  // -------------------------------
  function isBigEnough(rect: DOMRect) {
    return rect.width >= 120 && rect.height >= 80;
  }

  function similarSize(a: DOMRect, b: DOMRect) {
    const wDiff = Math.abs(a.width - b.width);
    const hDiff = Math.abs(a.height - b.height);
    return wDiff < 20 && hDiff < 20;
  }

  // -------------------------------
  // 2. Sibling similarity heuristic
  // -------------------------------
  function hasSimilarSiblings(el: HTMLElement) {
    const parent = el.parentElement;
    if (!parent) return false;

    const children = Array.from(parent.children) as HTMLElement[];
    if (children.length < 2) return false;

    const rects = children.map(c => c.getBoundingClientRect());
    const targetRect = el.getBoundingClientRect();

    let matches = 0;
    for (let c of children) {
      if (c === el) continue;
      if (similarSize(c.getBoundingClientRect(), targetRect)) matches++;
    }

    return matches >= 1;
  }

  // -------------------------------
  // 3. Card candidate heuristic
  // -------------------------------
  function isCardCandidate(el: HTMLElement) {
    const rect = el.getBoundingClientRect();
    if (!isBigEnough(rect)) return false;
    if (el.children.length < 2) return false;
    return true;
  }

  // -------------------------------
  // 4. Prevent overshoot into body/main
  // -------------------------------
  function isTooBig(el: HTMLElement) {
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    return rect.width > vw * 0.9 && rect.height > vh * 0.7;
  }

  // -------------------------------
  // 5. Final Card Finder
  // -------------------------------
  function findCard(el: HTMLElement): HTMLElement {
    // case 1: clicked element itself is a card
    if (isCardCandidate(el) && hasSimilarSiblings(el) && !isTooBig(el)) {
      return el;
    }

    // case 2: climb upward for container card
    let current: HTMLElement | null = el.parentElement;
    let depth = 1;
    const MAX_DEPTH = 8;

    while (current && current !== document.body && depth < MAX_DEPTH) {
      if (isTooBig(current)) break;

      if (isCardCandidate(current) && hasSimilarSiblings(current)) {
        return current;
      }

      current = current.parentElement;
      depth++;
    }

    // case 3: fallback — nearest big container
    current = el;
    depth = 0;
    while (current && current !== document.body && depth < MAX_DEPTH) {
      if (!isTooBig(current) && isCardCandidate(current)) return current;
      current = current.parentElement;
      depth++;
    }

    // case 4: fallback to the element itself
    return el;
  }


  const isMobile = useIsMobile();

  useEffect(() => {
    if (urlState !== "ok") return;

    const iframe = iframeRef.current;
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
        const rect = el.getBoundingClientRect();
        selectedElRef.current = el;
        setSelectedRect(rect);
        const container = findCard(el.parentElement!);
        drawHoverBox(el);
        console.log("Clicked:", el, selector);
        console.log("clicked parent:", el.parentElement?.textContent, "then container:", el.parentElement?.innerText);
        console.log("Container:", container);
      });

      // Hover effect
      doc.addEventListener("mousemove", (e: any) => {
        const el = e.target as HTMLElement;
        drawHoverBox(el);
        handleHover(e);
      });

      // Track mouse movement for button positioning
      doc.addEventListener("mousemove", handleMouseMove);

      // Mouse leave from iframe
      doc.addEventListener("mouseleave", handleMouseLeave);

      // Scroll event
      doc.addEventListener("scroll", () => {
        if (selectedElRef.current) {
          const r = selectedElRef.current.getBoundingClientRect();
          setSelectedRect(r);
        }
      }, true);
    };

    return () => {
      const doc = iframe?.contentDocument;
      if (!doc) return;
      doc.removeEventListener("mousemove", handleHover);
      doc.removeEventListener("mousemove", handleMouseMove);
      doc.removeEventListener("mouseleave", handleMouseLeave);

      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [urlState, showSaveButton]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || !selectedRect) return;

    const doc = iframe.contentDocument;
    const win = iframe.contentWindow;
    if (!doc || !win) return;

    const overlay = doc.getElementById("overlay");
    if (!overlay) return;

    let box = doc.getElementById("selected-box") as HTMLDivElement | null;
    if (!box) {
      box = doc.createElement("div");
      box.id = "selected-box";
      box.style.position = "absolute";
      box.style.border = "2px solid #00ff55";
      box.style.pointerEvents = "none";
      box.style.zIndex = "9997";
      overlay.appendChild(box);
    }

    const scrollTop = win.scrollY || doc.documentElement.scrollTop || 0;
    const scrollLeft = win.scrollX || doc.documentElement.scrollLeft || 0;

    box.style.left = `${selectedRect.left + scrollLeft}px`;
    box.style.top = `${selectedRect.top + scrollTop}px`;
    box.style.width = `${selectedRect.width}px`;
    box.style.height = `${selectedRect.height}px`;
  }, [selectedRect]);


  const handleConfirmTrack = async () => {
    try {
      for (let item of trackItems) {
        console.log("Submitting track item:",
          { userId: serverUserId, hostUrl: item.host_url, aiInfo: item.ai_info, rawEle: item.raw_ele, websiteImage: item.website_image }
        );
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/track-job/create`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: serverUserId,
            hostUrl: item.host_url,
            aiInfo: item.ai_info,
            rawEle: item.raw_ele,
            websiteImage: item.website_image
          })
        });
        if (!res.ok) {
          const errorData = await res.json()
        }
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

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
      console.log("Invoking AI function with messages*******:", payloadMessages);
      const { data, error } = await supabase.functions.invoke('stream-text-with-ai-sdk', {
        body: { 
          messages: payloadMessages,
          model: 'llama-3.3-70b-versatile' 
        },
      })
      console.log("Response from AI function**************:", data, error);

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
    <div className="space-y-6">
      {/* Main Content - Two Column Layout when expanded */}
      {expanded && (
        <div className="flex gap-6 h-[800px]">
          {/* Left Panel - Preview Section */}
          <div className="flex-1 flex flex-col bg-secondary/50 rounded-xl border border-accent/20 overflow-hidden">
            <div className="p-4 border-b border-accent/20">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Website Preview</h3>
              </div>
              <div className="relative">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onBlur={() => { checkUrlAccessible() }}
                  placeholder="https://example.com"
                  className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 pl-11 focus:outline-none focus:border-accent overflow-hidden whitespace-nowrap text-ellipsis pr-24 text-sm"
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
            </div>

            {/* Preview Area */}
            {urlState === "ok" && (
              <div className="flex-1 relative overflow-hidden">
                <div id="iframe-wrap" style={{
                  position: "relative",
                  width: "100%",
                  height: "100%"
                }}>
                  <iframe
                    ref={iframeRef}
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
                      pointerEvents: "none",
                      overflow: "hidden"
                    }}
                  />

                  {/* Save Button */}
                  {showSaveButton && (
                    <button
                      onClick={handleSaveElement}
                      style={{
                        position: 'absolute',
                        left: `${saveButtonPosition.x}px`,
                        top: `${saveButtonPosition.y}px`,
                        zIndex: 10000,
                        backgroundColor: '#10b981',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        transition: 'all 0.2s',
                        pointerEvents: 'auto'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#0f766e';
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#10b981';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                      onMouseMove={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <CheckIcon size={12} />
                      Save
                    </button>
                  )}
                </div>
              </div>
            )}

            {urlState !== "ok" && (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <Globe className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>{urlState === "loading" ? "Loading preview..." : "Enter a valid URL to preview"}</p>
                </div>
              </div>
            )}

            {/* Track Items */}
            <div className="p-4 border-t border-accent/20 overflow-y-auto max-h-32">
              {trackItems.length > 0 ? (
                <div className="space-y-2">
                  {trackItems.map((item, idx) => (
                    <TrackSelectCard key={item.track_id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400">Hover over elements and click "Save" to track them</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="p-4 border-t border-accent/20 flex gap-3">
              <button
                onClick={() => { handleConfirmTrack() }}
                disabled={trackItems.length === 0}
                className="flex-1 bg-accent hover:bg-accent/90 disabled:opacity-50 text-white font-semibold py-2.5 rounded-lg transition-all"
              >
                Confirm Track
              </button>
              <button
                disabled={urlState !== "ok"}
                onClick={(e) => { e.stopPropagation(); analyze() }}
                className="flex-1 bg-secondary hover:bg-secondary/80 disabled:opacity-50 border border-accent/30 text-white font-semibold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Analyze
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel - AI Chat Section */}
        
        </div>
      )}

      {/* Collapsed State */}
      {!expanded && (
        <div
          className="bg-secondary z-20 rounded-xl border border-accent transition-all duration-200 p-2 cursor-pointer hover:bg-primary/40"
          onClick={() => setExpanded(true)}
        >
          <div className="flex items-center gap-2">
            <ChevronRight size={18} />
            <span className="font-medium truncate">{savedUrl || "Website Tracking"}</span>
            {loading && <Loader />}
          </div>
        </div>
      )}
    </div>
  )
}