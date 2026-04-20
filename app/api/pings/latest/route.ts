import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

// GET /api/pings/latest - latest 3 pings for the logged-in user
export const GET = async () => {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pings = db.pings.findByUser(session.userId).slice(0, 3);
  return Response.json({ pings });
};
