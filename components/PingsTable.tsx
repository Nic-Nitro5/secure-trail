"use client";

import { useState, useEffect, useCallback } from "react";
import type { Ping } from "@/lib/types";

const formatCoords = (lat: number, lon: number) => {
  const latDir = lat >= 0 ? "N" : "S";
  const lonDir = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}° ${latDir} / ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
};

const formatTime = (iso: string) => {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const PingsTable = ({ initial }: { initial: Ping[] }) => {
  const [pings, setPings] = useState<Ping[]>(initial);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/pings");
      const data = await res.json();
      setPings(data.pings ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setPings(initial);
  }, [initial]);

  if (pings.length === 0) {
    return (
      <div className="text-center py-16 text-zinc-600">
        <p className="text-sm">No pings transmitted yet.</p>
        <button
          onClick={refresh}
          className="mt-4 text-xs text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer disabled:cursor-not-allowed"
          disabled={loading}
        >
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-zinc-500 text-sm">
          {pings.length} transmission{pings.length !== 1 ? "s" : ""}
        </p>
        <button
          onClick={refresh}
          disabled={loading}
          className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/50">
              <th className="text-left px-4 py-3 text-zinc-500 font-medium w-10">
                #
              </th>
              <th className="text-left px-4 py-3 text-zinc-500 font-medium">
                Coordinates
              </th>
              <th className="text-left px-4 py-3 text-zinc-500 font-medium">
                Timestamp
              </th>
              <th className="text-left px-4 py-3 text-zinc-500 font-medium">
                Trail (Parent ID)
              </th>
            </tr>
          </thead>
          <tbody>
            {pings.map((ping, i) => (
              <tr
                key={ping.id}
                className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-900/40 transition-colors"
              >
                <td className="px-4 py-3 text-zinc-600 font-mono text-xs">
                  {pings.length - i}
                </td>
                <td className="px-4 py-3 font-mono text-zinc-200 text-xs">
                  {formatCoords(ping.latitude, ping.longitude)}
                </td>
                <td className="px-4 py-3 text-zinc-400 text-xs whitespace-nowrap">
                  {formatTime(ping.createdAt)}
                </td>
                <td className="px-4 py-3">
                  {ping.parentId ? (
                    <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono">
                      {/* Shorten the ID for display */}
                      {ping.parentId.slice(0, 8)}… 
                    </span>
                  ) : (
                    <span className="text-xs text-zinc-700">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PingsTable;
