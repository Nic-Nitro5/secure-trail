import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { db } from "@/lib/db";
import PingCard from "@/components/PingCard";

const DashboardPage = async () => {
  const session = await getSession();
  if (!session) redirect("/login");

  // Perhaps a bit pedantic but this should not happen (could be a bug in the registration flow)
  if (!session.username) {
    console.warn(`User ${session.userId} has no username set!`);
  }

  const latestPings = db.pings.findByUser(session.userId).slice(0, 3);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-10">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-1">
          Intelligence Dashboard
        </p>
        <h1 className="text-3xl font-bold text-zinc-100">
          {session.username ? (
            <>
              Welcome back,{" "}
              <span className="text-amber-400">{session.username}</span>
            </>
          ) : (
            "Welcome back"
          )}
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Your secure transmission centre
        </p>
      </div>

      {/* Quick actions */}
      {/* TODO: Would be a great area to introduce icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        <Link
          href="/send-ping"
          className="group bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 rounded-xl p-5 transition-all"
        >
          <p className="text-zinc-100 font-semibold group-hover:text-amber-400 transition-colors">
            Send Ping
          </p>
          <p className="text-zinc-500 text-sm mt-0.5">
            Transmit a new location signal
          </p>
        </Link>

        <Link
          href="/pings"
          className="group bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 rounded-xl p-5 transition-all"
        >
          <p className="text-zinc-100 font-semibold group-hover:text-amber-400 transition-colors">
            All Pings
          </p>
          <p className="text-zinc-500 text-sm mt-0.5">
            View your full transmission log
          </p>
        </Link>
      </div>

      {/* Latest pings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-zinc-100 font-semibold">Latest Intelligence</h2>
          <Link
            href="/pings"
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            View all
          </Link>
        </div>

        {latestPings.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
            <p className="text-zinc-500 text-sm">No transmissions yet.</p>
            <Link
              href="/send-ping"
              className="inline-block mt-4 bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Send your first ping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestPings.map((ping, i) => (
              <PingCard key={ping.id} ping={ping} index={i} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default DashboardPage;
