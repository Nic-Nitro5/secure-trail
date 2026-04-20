import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/session";

export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();
    const { email, password } = body as Record<string, string>;

    if (!email?.trim() || !password) {
      return Response.json(
        { error: "Email and password are required" },
        { status: 400 },
      );
    }

    const user = db.users.findByEmail(email);
    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    await createSession({
      userId: user.id,
      email: user.email,
      username: user.username,
    });

    return Response.json({
      user: { id: user.id, email: user.email, username: user.username },
    });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
};
