import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { db } from "@/lib/db";
import PingsTable from "@/components/PingsTable";

const AllPingsPage = async () => {
  const session = await getSession();
  if (!session) redirect("/login");

  const pings = db.pings.findByUser(session.userId);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-1">
          Transmission Log
        </p>
        <h1 className="text-3xl font-bold text-zinc-100">All Pings</h1>
        <p className="text-zinc-500 text-sm mt-1">
          Your complete signal history
        </p>
      </div>

      <PingsTable initial={pings} />
    </main>
  );
};

export default AllPingsPage;
