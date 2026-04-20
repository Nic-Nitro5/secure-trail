import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { db } from "@/lib/db";
import SendPingButton from "@/components/SendPingButton";

const SendPingPage = async () => {
  const session = await getSession();
  if (!session) redirect("/login");

  const allPings = db.pings.findByUser(session.userId);
  const latestPing = allPings[0] ?? null;

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-1">
          Transmission Control
        </p>
        <h1 className="text-3xl font-bold text-zinc-100">Send Ping</h1>
        <p className="text-zinc-500 text-sm mt-1">
          Transmit a new location signal or extend your trail.
        </p>
      </div>

      <SendPingButton latestPing={latestPing} />
    </main>
  );
};

export default SendPingPage;
