import { randomUUID } from "crypto";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

// GET /api/pings - all pings for the logged-in user
export const GET = async () => {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pings = db.pings.findByUser(session.userId);
  return Response.json({ pings });
};

// POST /api/pings - create a new standalone ping
export const POST = async () => {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const ping = db.pings.create({
    id: randomUUID(),
    userId: session.userId,
    latitude: parseFloat((Math.random() * 180 - 90).toFixed(6)),
    longitude: parseFloat((Math.random() * 360 - 180).toFixed(6)),
    parentId: null,
    createdAt: new Date().toISOString(),
  });

  return Response.json({ ping }, { status: 201 });
};
