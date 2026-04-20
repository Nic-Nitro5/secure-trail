"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Ping } from "@/lib/types";

type SendPingButtonProps = {
  latestPing: Ping | null;
};

function formatCoords(lat: number, lon: number) {
  const latDir = lat >= 0 ? "N" : "S";
  const lonDir = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
}

const SendPingButton = ({ latestPing }: SendPingButtonProps) => {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Ping | null>(null);
  const [error, setError] = useState("");

  const sendPing = async (parentId?: string) => {
    setSending(true);
    setError("");
    setResult(null);
    try {
      const url = parentId ? `/api/pings/${parentId}` : "/api/pings";
      const res = await fetch(url, { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to send ping");
        return;
      }
      setResult(data.ping);
      router.refresh();
    } catch {
      setError("Network error - ping failed");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Send standalone ping */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
        <h2 className="text-zinc-100 font-semibold mb-1">New Transmission</h2>
        <p className="text-zinc-500 text-sm mb-4">
          Send a standalone ping with randomised coordinates.
        </p>
        <button
          onClick={() => sendPing()}
          disabled={sending}
          className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/40 text-black font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm cursor-pointer disabled:cursor-not-allowed"
        >
          {sending ? "Transmitting…" : "Send Ping"}
        </button>
      </div>

      {/* Reply to latest ping */}
      {latestPing && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
          <h2 className="text-zinc-100 font-semibold mb-1">Continue Trail</h2>
          <p className="text-zinc-500 text-sm mb-3">
            Respond to your most recent ping to extend the trail.
          </p>
          <div className="bg-zinc-800/60 rounded-md px-3 py-2 mb-4 font-mono text-xs text-zinc-400">
            <span className="text-zinc-600">ID </span>
            {latestPing.id.slice(0, 8)}…
            <span className="mx-2 text-zinc-700">|</span>
            {formatCoords(latestPing.latitude, latestPing.longitude)}
          </div>
          <button
            onClick={() => sendPing(latestPing.id)}
            disabled={sending}
            className="w-full sm:w-auto bg-zinc-800 hover:bg-zinc-700 disabled:bg-zinc-800/40 text-zinc-200 font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm border border-zinc-700 cursor-pointer disabled:cursor-not-allowed"
          >
            {sending ? "Transmitting…" : "- Reply to Latest"}
          </button>
        </div>
      )}

      {result && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
          <p className="text-emerald-400 text-sm font-semibold mb-2">
            {result.parentId ? "- Trail entry transmitted" : "Ping transmitted"}
          </p>
          <p className="font-mono text-zinc-300 text-sm">
            {formatCoords(result.latitude, result.longitude)}
          </p>
          <p className="text-zinc-500 text-xs mt-1">
            {new Date(result.createdAt).toLocaleString("en-GB")}
          </p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default SendPingButton;
