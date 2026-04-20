import { NextRequest } from "next/server";
import { randomUUID } from "crypto";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { createSession } from "@/lib/session";

export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();
    const { email, password, username } = body as Record<string, string>;

    if (!email?.trim() || !password || !username?.trim()) {
      return Response.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }
    if (username.trim().length < 2) {
      return Response.json(
        { error: "Username must be at least 2 characters" },
        { status: 400 },
      );
    }
    if (password.length < 8) {
      return Response.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 },
      );
    }
    // Basic email format validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Invalid email address" }, { status: 400 });
    }

    if (db.users.findByEmail(email)) {
      return Response.json({ error: "Email already in use" }, { status: 409 });
    }

    // Writes to JSON file in .data/users.json
    const user = db.users.create({
      id: randomUUID(),
      username: username.trim(),
      email: email.toLowerCase().trim(),
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString(),
    });

    await createSession({
      userId: user.id,
      email: user.email,
      username: user.username,
    });

    return Response.json(
      { user: { id: user.id, email: user.email, username: user.username } },
      { status: 201 },
    );
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
};
