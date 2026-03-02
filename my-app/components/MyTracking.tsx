"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export interface GroupedTrack {
  hostUrl: string;
  count: number;
  logo: string;
}

export default function TrackCard({ data }: { data: GroupedTrack[] }) {
  const router = useRouter();

  const handleCardClick = (hostUrl: string) => {
    router.push(
      `/dashboard/my_tracking/${encodeURIComponent(hostUrl)}`
    );
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((item) => {
        const trackCount = item.count || 0;

        return (
          <div
            key={item.hostUrl}
            className="
              bg-secondary rounded-2xl
              border border-border-default
              hover:shadow-md transition duration-200
              flex flex-col
            "
          >
            {/* ---- TOP ---- */}
            <div className="p-4 flex items-center gap-3 border-b border-border-light">
              <div className="w-12 h-12 rounded-xl bg-primary border border-border-default flex items-center justify-center p-1.5 shrink-0">
                {item.hostUrl ? (
                  <Image
                    src={`https://img.logo.dev/${item.hostUrl}?token=${process.env.NEXT_PUBLIC_LOGO_DEV_PUBLISHABLE_KEY}`}
                    alt={`${item.hostUrl} logo`}
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                ) : (
                  <span className="text-lg font-semibold text-text-muted">
                    {item.hostUrl?.[0]?.toUpperCase() || "?"}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="font-semibold text-text-primary truncate">
                  {item.hostUrl}
                </h3>

                <p className="text-sm text-text-secondary">
                  Domain tracking
                </p>
              </div>
            </div>

            {/* ---- BODY ---- */}
            <div className="p-4 flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-text-muted">
                    Tracked items
                  </p>

                  <p className="text-xl font-bold text-text-primary">
                    {trackCount}
                  </p>
                </div>

                <span className="px-3 py-1 text-xs font-medium bg-accent-soft text-accent-light rounded-full">
                  Active
                </span>
              </div>
            </div>

            {/* ---- FOOTER ---- */}
            <div className="px-4 py-3 border-t border-border-light flex justify-end">
              <button
                className="text-sm font-medium text-accent-light hover:text-accent transition"
                onClick={() => handleCardClick(item.hostUrl)}
              >
                View details →
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
