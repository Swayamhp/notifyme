"use client";
import { useState } from "react";

interface TrackingData {
  id: string;
  hostUrl: string;
  websiteImage: string;
  createdAt: string;
  updatedAt: string;

  aiInfo: {
    title: string;
    description: string;
    current_values: string[];
  };

  rawEle: {
    tag: string;
    text: string;
  };
}

interface HistoryItem {
  date: string;
  oldValue: string;
  newValue: string;
  reason: string;
}

const demoHistory: HistoryItem[] = [
  {
    date: "2026-02-06 10:15",
    oldValue: "COMMENTARY",
    newValue: "LIVE COMMENTARY",
    reason: "Website updated tab name",
  },
  {
    date: "2026-02-05 18:40",
    oldValue: "COMMENTARY",
    newValue: "COMMENTARY",
    reason: "No change detected",
  },
  {
    date: "2026-02-04 09:20",
    oldValue: "UPDATES",
    newValue: "COMMENTARY",
    reason: "Section renamed by site",
  },
];

export default function TrackingInfoCard({ data }: { data: TrackingData }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-secondary rounded-xl border border-border-default">

      {/* ONLY TITLE VISIBLE INITIALLY */}
      <div
        onClick={() => setOpen(!open)}
        className="p-4 cursor-pointer flex justify-between items-center"
      >
        <h3 className="text-white font-semibold">
          {data.aiInfo.title}
        </h3>

        <span className="text-xs text-text-muted">
          {open ? "Hide" : "View"}
        </span>
      </div>

      {/* EXPANDED CONTENT */}
      {open && (
        <div className="px-4 pb-4 space-y-4">

          {/* HEADER WITH HOST + IMAGE */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img
                src={data.websiteImage}
                alt="logo"
                className="w-10 h-10 rounded bg-primary"
              />

              <div>
                <h2 className="text-sm font-semibold text-text-primary">
                  {data.hostUrl}
                </h2>

                <p className="text-xs text-text-muted">
                  Tracking since: {new Date(data.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="text-text-secondary text-sm ml-5">
              {data.aiInfo.description}
            </p>
          </div>

          {/* CURRENT VALUES */}
          <div>
            <p className="text-xs text-text-muted mb-1">Changed values:</p>

            <div className="flex flex-wrap gap-2">
              {data.aiInfo.current_values.map((v, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs bg-accent-soft text-accent-light rounded"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-text-muted mb-1">Current Values:</p>

            <div className="flex flex-wrap gap-2">
              {data.aiInfo.current_values.map((v, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs bg-accent-soft text-accent-light rounded"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* CURRENT ELEMENT
          <div className="border-t border-border-light pt-3">
            <p className="text-xs text-text-muted">
              Currently Detected Text
            </p>

            <p className="text-sm text-text-primary mt-1">
              {data.rawEle.text}
            </p>
          </div> */}

          {/* CHANGE HISTORY */}
          <div className="border-t border-border-light pt-3">
            <h4 className="text-sm font-semibold text-text-primary mb-2">
              Change History
            </h4>

            <div className="space-y-3 flex gap-3 max-h-35">
              {demoHistory.map((h, i) => (
                <div
                  key={i}
                  className="bg-primary rounded-lg p-3 text-sm"
                >
                  <div className="flex justify-between text-xs text-text-muted mb-1">
                    <span>{h.date}</span>
                    <span className="text-accent">Detected</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div>
                      <p className="text-xs text-text-muted">Old</p>
                      <p className="text-text-secondary">
                        {h.oldValue}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-text-muted">New</p>
                      <p className="text-text-primary font-medium">
                        {h.newValue}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-text-muted mt-2">
                    {h.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
