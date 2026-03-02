"use client";

import { div, image } from "framer-motion/client";
import { useState, useEffect } from "react";
import { ping } from "undici";

// Replace with your real extension ID
const EXTENSION_ID = "pppolenlolpkckjfhbjcoejdlghlhhmk";


export default function Page() {

  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    let attempts = 0;
    const maxAttempts = 10;

    const interval = setInterval(async () => {
      try {
        const res = await fetch("http://localhost:3001/api/jobs");
        const data = await res.json();

        console.log(data.data);

        if (data.data && data.data.length > 0) {
          setJobs(data.data);
          // clearInterval(interval); // stop once data arrives
          console.log("Data received. Stopping polling.");
        }

        attempts++;
        if (attempts >= maxAttempts) {
          console.warn("Max attempts reached. Stopping polling.");
          clearInterval(interval);
        }

      } catch (err) {
        console.error("Fetch error:", err);
        clearInterval(interval); // stop on error
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  async function searchJobs() {

    if (!keyword.trim()) return;

    setStatus("Searching...");

    // Ensure we are in browser
    if (typeof window === "undefined") {
      setStatus("❌ Not running in browser.");
      return;
    }

    const chromeRuntime = (window as any)?.chrome?.runtime;

    // if (!chromeRuntime?.id) {
    //   setStatus("❌ Chrome extension API not available.");
    //   return;
    // }

    try {

      chromeRuntime.sendMessage(
        EXTENSION_ID,
        { type: "OPEN_LINKEDIN", keyword, ping: true },
        (response: any) => {

          // 🔴 Always check lastError first
          if (chromeRuntime.lastError) {
            console.error("Extension error:", chromeRuntime.lastError.message);
            setStatus("❌ Extension not reachable: " + chromeRuntime.lastError.message);
            return;
          }

          if (!response?.success) {
            setStatus("❌ Extension responded with failure.");
            return;
          }

          setStatus("✅ LinkedIn opened. Scraping started.");

        }
      );

    } catch (err: any) {
      console.error("Unexpected error:", err);
      setStatus("❌ Unexpected error contacting extension.");
    }

  }

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--color-bg-main)" }}
    >

      {/* ================= HEADER ================= */}
      <div
        className="px-10 py-8 border-b"
        style={{ borderColor: "var(--color-border-light)" }}
      >
        <div className="flex justify-between items-center">

          <div>
            <h1
              className="text-3xl font-bold"
              style={{ color: "var(--color-text-primary)" }}
            >
              Job Apply AI Dashboard
            </h1>

            <p
              className="mt-2 text-sm"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Scraped Jobs:{" "}
              <span
                className="font-semibold"
                style={{ color: "var(--color-accent)" }}
              >
                {jobs.length}
              </span>
            </p>
          </div>

          {/* Status Badge */}
          {status && (
            <div
              className="px-4 py-2 rounded-lg text-sm"
              style={{
                background: "var(--color-accent-soft)",
                color: "var(--color-accent)"
              }}
            >
              {status}
            </div>
          )}
        </div>

        {/* Search Section */}
        <div className="mt-6 flex gap-4">

          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Enter job keyword..."
            className="flex-1 px-4 py-3 outline-none"
            style={{
              background: "var(--color-bg-surface)",
              borderRadius: "var(--radius-btn)",
              color: "var(--color-text-primary)",
              border: "1px solid var(--color-border-default)"
            }}
          />

          <button
            onClick={searchJobs}
            className="px-6 py-3 font-medium transition"
            style={{
              background: "var(--color-accent)",
              color: "white",
              borderRadius: "var(--radius-btn)",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            Search & Scrape
          </button>

        </div>
      </div>

      {/* ================= JOB GRID ================= */}

      <div className="p-10">

        {jobs && jobs.length > 0 ? (

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

            {jobs.map((item, index) => {
              const job = item.jobs && item.jobs.length > 0 ? item.jobs[0] : null;
              console.log(job.logo_image);

              if (!job) return null;

              return (
                <div
                  key={index}
                  className="relative p-6 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "var(--color-bg-card)",
                    borderRadius: "var(--radius-card)",
                    boxShadow: "var(--shadow-md)",
                    border: "1px solid var(--color-border-default)"
                  }}
                >

                  {/* Accent Strip */}
                  <div
                    className="absolute left-0 top-0 h-full w-1"
                    style={{
                      background: "var(--color-accent)",
                      borderTopLeftRadius: "var(--radius-card)",
                      borderBottomLeftRadius: "var(--radius-card)"
                    }}
                  />
                  {/*Logo*/}
                  <div className="flex items-center gap-4">
                    {job.logo_image && <img src={`/api/logo?url=${encodeURIComponent(job.logo_image)}`} alt="Logo" className="w-12 h-12" />}
                    <div>
                      {/* Title */}
                      <h2
                        className="text-xl font-semibold"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {job.title}
                      </h2>

                      <p
                        className="mt-1 font-medium"
                        style={{ color: "var(--color-accent-light)" }}
                      >
                        {job.company}
                      </p>
                    </div>
                  </div>



                  <p
                    className="text-sm mt-1 mb-4"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {job.time_posted}
                  </p>

                  {/* Description */}
                  <div
                    className="max-h-52 overflow-y-auto pr-2 text-sm leading-relaxed space-y-2"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {(job.description || "")
                      .split("\n")
                      .filter((line: string) => line.trim() !== "")
                      .slice(0, 15)
                      .map((line: string, i: number) => (
                        <p key={i}>{line}</p>
                      ))}
                  </div>

                  {/* Footer */}
                  <div
                    className="flex justify-between items-center mt-6 pt-4 border-t"
                    style={{ borderColor: "var(--color-border-light)" }}
                  >

                    <span
                      className="text-xs"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      ID: {job.jobId}
                    </span>

                    <div className="flex gap-3">

                      <a
                        href={job.url}
                        target="_blank"
                        className="px-4 py-2 text-sm transition"
                        style={{
                          background: "var(--color-accent-soft)",
                          color: "var(--color-accent)",
                          borderRadius: "var(--radius-btn)"
                        }}
                      >
                        View
                      </a>

                      <button
                        className="px-5 py-2 text-sm font-medium transition"
                        style={{
                          background: "var(--color-accent)",
                          color: "white",
                          borderRadius: "var(--radius-btn)",
                          boxShadow: "var(--shadow-sm)"
                        }}
                      >
                        Apply
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        ) : (

          <div
            className="flex items-center justify-center h-[60vh] text-lg"
            style={{ color: "var(--color-text-muted)" }}
          >
            No jobs scraped yet.
          </div>

        )}

      </div>

    </div>
  );
}