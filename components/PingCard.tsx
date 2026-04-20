import type { Ping } from "@/lib/types";

type PingCardProps = {
  ping: Ping;
  index: number;
};

// TODO: move these formatting functions to a utils file
const formatCoords = (lat: number, lon: number) => {
  const latDir = lat >= 0 ? "N" : "S";
  const lonDir = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}° ${latDir},  ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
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

const PingCard = ({ ping, index }: PingCardProps) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-zinc-800 text-zinc-400 text-xs flex items-center justify-center font-mono">
            {index + 1}
          </span>
          {ping.parentId && (
            <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">
              Trail Reply
            </span>
          )}
        </div>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mt-1" />
      </div>

      <p className="font-mono text-sm text-zinc-100 mb-1">
        {formatCoords(ping.latitude, ping.longitude)}
      </p>
      <p className="text-xs text-zinc-500">{formatTime(ping.createdAt)}</p>

      {ping.parentId && (
        <p className="text-xs text-zinc-600 mt-2 font-mono truncate">
          - {ping.parentId.slice(0, 8)}…
        </p>
      )}
    </div>
  );
};

export default PingCard;
