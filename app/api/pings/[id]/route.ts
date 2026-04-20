import { NextRequest } from "next/server";
import { randomUUID } from "crypto";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

// POST /api/pings/:id - respond to a specific ping (creates a trail entry)
export const POST = async (
  _request: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) => {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;

  const parent = db.pings.findById(id);
  if (!parent) {
    return Response.json({ error: "Ping not found" }, { status: 404 });
  }
  if (parent.userId !== session.userId) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const ping = db.pings.create({
    id: randomUUID(),
    userId: session.userId,
    latitude: parseFloat((Math.random() * 180 - 90).toFixed(6)),
    longitude: parseFloat((Math.random() * 360 - 180).toFixed(6)),
    parentId: id,
    createdAt: new Date().toISOString(),
  });

  return Response.json({ ping }, { status: 201 });
};
