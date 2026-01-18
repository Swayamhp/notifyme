"use client";

import { useState } from "react";
export type TrackableItem = {
  ai_recommend_selector_name: string;
  info: string;
  actual_track: string;
  selected: boolean;
};
export default function TrackSelectCard({
  item,
  onToggle
}: {
  item: TrackableItem;
  onToggle: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-700 bg-primary/40 rounded-xl p-4 text-white">
      {/* Collapsed Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-lg">
          {item.ai_recommend_selector_name}
        </span>

        <input
          type="checkbox"
          checked={item.selected}
          onChange={onToggle}
          onClick={(e) => e.stopPropagation()} // avoids toggling expand when checking
          className="w-5 h-5 accent-accent cursor-pointer"
        />
      </div>

      {/* Expanded content */}
      {open && (
        <div className="mt-3 text-sm space-y-2 border-t border-gray-600 pt-3">
          <div>
            <span className="text-gray-400">Info: </span>
            <span className="text-white">{item.info}</span>
          </div>

          <div>
            <span className="text-gray-400">Current: </span>
            <span className="text-accent">{item.actual_track}</span>
          </div>
        </div>
      )}
    </div>
  );
}
