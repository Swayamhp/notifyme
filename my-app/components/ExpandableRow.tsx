import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface ExpandableRowProps {
  title: string;
  description: string;
}

export default function ExpandableRow({ title, description }: ExpandableRowProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border rounded-xl bg-white shadow-sm transition-all duration-200 hover:shadow-md">
      
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="font-semibold text-gray-900">
          {title}
        </span>

        <ChevronDown
          className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Content */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t">
            {description}
          </div>
        </div>
      </div>

    </div>
  );
}