"use client";

import { useState, useEffect } from "react";
import CircularLoader from "./CircularLoader";

// Replace with your real extension ID
const EXTENSION_ID = "pppolenlolpkckjfhbjcoejdlghlhhmk";

export default function Page() {

  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [loadingJobs, setLoadingJobs] = useState<{ [key: string]: number }>({});
  const [jobMatchingData, setJobMatchingData] = useState<{ [key: string]: any }>({});

  const toggleJob = (id: string) => {
    setExpandedJob((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("/api/jobs");
        const data = await res.json();
        if (Array.isArray(data.data)) {
          setJobs(data.data);
          console.log("Jobs fetched successfully", data.data);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    // initial load
    fetchJobs();

    // poll every 2 seconds for new jobs
    const interval = setInterval(fetchJobs, 2000);

    return () => clearInterval(interval);
  }, []);

  async function applyJob(jobId: string) {
    // Start loading with 0%
    setLoadingJobs(prev => ({ ...prev, [jobId]: 0 }));
    
    try {
      // Get the first job
      const firstJob = jobs[0];
      
      // Demo user info with skills
      const userInfo = {
        skills: ["React", "TypeScript", "Node.js", "Python", "AWS"],
        experience: "3 years",
        education: "Bachelor's in Computer Science"
      };
      
      // Job description object
      const jobInfo = {
        jobDescription: firstJob?.description || "",
        jobTitle: firstJob?.title || "",
        company: firstJob?.company || ""
      };

      let apiCallMade = false;
      
      // Simulate API call progress
      const progressInterval = setInterval(() => {
        setLoadingJobs(prev => {
          const current = prev[jobId] || 0;
          
          // Make API call when reaching 30%
          if (current >= 30 && !apiCallMade) {
            apiCallMade = true;
            
            // Make the actual API call
            fetch('http://localhost:3000/api/ai/chat-groq', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ 
                userInfo: userInfo,
                jobInfo: jobInfo,
                ai_type: "job_matching"
              }),
            }).then(async response => {
              const data = await response.json();
              console.log("API call response:", data);
              
              // Parse the JSON response and store matching data for all jobs
              if (data.reply) {
                let parsedData;
                try {
                  // Remove markdown code blocks and parse JSON
                  const cleanJson = data.reply.replace(/```json\n|\n```/g, '');
                  parsedData = JSON.parse(cleanJson);
                } catch (e) {
                  console.error('Error parsing JSON:', e);
                  parsedData = null;
                }
                
                if (parsedData) {
                  // Store matching data for all jobs
                  const updatedMatchingData: { [key: string]: any } = {};
                  jobs.forEach(job => {
                    updatedMatchingData[job.jobId] = parsedData;
                  });
                  setJobMatchingData(updatedMatchingData);
                }
              }
              
              clearInterval(progressInterval);
              if (response.ok) {
                // Complete the loading
                setLoadingJobs(prev => ({ ...prev, [jobId]: 100 }));
                
                // Remove loader after a delay
                setTimeout(() => {
                  setLoadingJobs(prev => {
                    const newLoading = { ...prev };
                    delete newLoading[jobId];
                    return newLoading;
                  });
                }, 1000);
              } else {
                throw new Error('Application failed');
              }
            }).catch(error => {
              console.error('Application error:', error);
              clearInterval(progressInterval);
              // Remove loader on error
              setLoadingJobs(prev => {
                const newLoading = { ...prev };
                delete newLoading[jobId];
                return newLoading;
              });
            });
          }
          
          if (current < 90) {
            return { ...prev, [jobId]: Math.min(current + Math.random() * 15, 90) };
          }
          return prev;
        });
      }, 300);
    } catch (error) {
      console.error('Application error:', error);
      // Remove loader on error
      setLoadingJobs(prev => {
        const newLoading = { ...prev };
        delete newLoading[jobId];
        return newLoading;
      });
    }
  }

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
  const ApplySocketConnection = (JobUrl:any) => {
    // Get the id from this url https://www.linkedin.com/jobs/search/?currentJobId=4383671798&keywords=Java%20developer
    const jobId = JobUrl.split("currentJobId=")[1].split("&")[0];
    const newUrl = `https://www.linkedin.com/jobs/view/${jobId}`;
    console.log("ApplySocketConnection");
    (window as any).chrome.runtime.sendMessage(EXTENSION_ID, { type: "TEST_CLICK", keyword: "software engineer", ping: true });
    (window as any).chrome.runtime.sendMessage(EXTENSION_ID, { type: "GIVE_PAGE_DATA_TO_BACKEND", keyword:newUrl, ping: true }); 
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

          <button
            onClick={() => {
              const chromeRuntime = (window as any)?.chrome?.runtime;
              if (!chromeRuntime?.id) return;
              chromeRuntime.sendMessage(
                EXTENSION_ID,
                { type: "OPEN_SELECTOR_MODAL", ping: true },
                (response: any) => {
                  if (chromeRuntime.lastError) {
                    console.error("Unable to request selector modal:", chromeRuntime.lastError.message);
                    return;
                  }
                  if (response?.success) {
                    setStatus("✅ Selector modal opened in LinkedIn tab");
                  }
                }
              );
            }}
            className="px-6 py-3 font-medium transition"
            style={{
              background: "#1e88e5",
              color: "white",
              borderRadius: "var(--radius-btn)",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            Open selector modal
          </button>
          <button
            onClick={() => {
              const chromeRuntime = (window as any)?.chrome?.runtime;
              if (!chromeRuntime?.id) return;
              chromeRuntime.sendMessage(
                EXTENSION_ID,
                { type: "AI_FILL_EASY_APPLY", ping: true },
                (response: any) => {
                  if (chromeRuntime.lastError) {
                    console.error("Unable to request form auto-fill:", chromeRuntime.lastError.message);
                    return;
                  }
                  if (response?.success) {
                    setStatus("✅ Auto fill triggered; check LinkedIn tab for progress.");
                    console.log("Auto-fill log:", response.log);
                  }
                }
              );
            }}
            className="px-6 py-3 font-medium transition"
            style={{
              background: "#2e7d32",
              color: "white",
              borderRadius: "var(--radius-btn)",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            Auto-fill easy apply
          </button>

        </div>
      </div>

      {/* ================= JOB GRID ================= */}

      <div className="p-10">

        {jobs && jobs.length > 0 ? (

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

            {jobs.map((job, index) => {
              if (!job) return null;

              const isOpen = expandedJob === job.jobId;

              return (
                <div
                  key={job.jobId ?? index}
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

                  {/* CLICKABLE HEADER */}
                  <div
                    className="flex items-center gap-4 cursor-pointer"
                    onClick={() => toggleJob(job.jobId)}
                  >

                    {job.logo_image && (
                      <img
                        src={`/api/logo?url=${encodeURIComponent(job.logo_image)}`}
                        alt="Logo"
                        className="w-12 h-12"
                      />
                    )}

                    <div className="flex-1">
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
                      
                      {/* Matching Percentage */}
                      {jobMatchingData[job.jobId] && (
                        <div className="mt-2 flex items-center gap-2">
                          <span
                            className="text-sm font-semibold px-2 py-1 rounded"
                            style={{
                              background: "var(--color-accent-soft)",
                              color: "var(--color-accent)"
                            }}
                          >
                            {jobMatchingData[job.jobId].matching}
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: "var(--color-text-secondary)" }}
                          >
                            Match
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Expand Icon */}
                    <div
                      className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                        }`}
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      ▼
                    </div>

                  </div>

                  <p
                    className="text-sm mt-1 mb-4"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {job.time_posted}
                  </p>

                  {/* EXPANDABLE DESCRIPTION */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                  >
                    <div
                      className="pr-2 text-sm leading-relaxed space-y-2 mt-3"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {/* Matching Details */}
                      {jobMatchingData[job.jobId] && (
                        <div className="mb-4 p-3 rounded" style={{ background: "var(--color-bg-surface)" }}>
                          <h4 className="font-semibold mb-2" style={{ color: "var(--color-text-primary)" }}>
                            Job Matching Analysis
                          </h4>
                          <div className="space-y-1">
                            <div className="flex justify-between">
                              <span style={{ color: "var(--color-text-secondary)" }}>Match Score:</span>
                              <span className="font-semibold" style={{ color: "var(--color-accent)" }}>
                                {jobMatchingData[job.jobId].matching}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span style={{ color: "var(--color-text-secondary)" }}>Eligibility:</span>
                              <span className="font-medium" style={{ 
                                color: jobMatchingData[job.jobId].eligibility_status === 'eligible' ? 'var(--color-success)' : 'var(--color-warning)' 
                              }}>
                                {jobMatchingData[job.jobId].eligibility_status}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span style={{ color: "var(--color-text-secondary)" }}>Experience:</span>
                              <span className="font-medium" style={{ color: "var(--color-text-primary)" }}>
                                {jobMatchingData[job.jobId].experience}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span style={{ color: "var(--color-text-secondary)" }}>Salary:</span>
                              <span className="font-medium" style={{ color: "var(--color-text-primary)" }}>
                                ${jobMatchingData[job.jobId].salary}
                              </span>
                            </div>
                            {jobMatchingData[job.jobId].skills_matched && jobMatchingData[job.jobId].skills_matched.length > 0 && (
                              <div>
                                <span style={{ color: "var(--color-text-secondary)" }}>Matched Skills: </span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {jobMatchingData[job.jobId].skills_matched.map((skill: string, i: number) => (
                                    <span key={i} className="text-xs px-2 py-1 rounded" style={{ 
                                      background: "var(--color-accent-soft)", 
                                      color: "var(--color-accent)" 
                                    }}>
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {(job.description || "")
                        .split("\n")
                        .filter((line: string) => line.trim() !== "")
                        .slice(0, 30)
                        .map((line: string, i: number) => (
                          <p key={i}>{line}</p>
                        ))}
                    </div>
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

                      {loadingJobs[job.jobId] !== undefined ? (
                        <div className="flex items-center justify-center">
                          <CircularLoader 
                            percentage={loadingJobs[job.jobId]} 
                            size={80}
                            strokeWidth={6}
                          />
                        </div>
                      ) : (
                        <button
                          onClick={() =>ApplySocketConnection(job.url)}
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
                      )}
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