import { SignJWT, jwtVerify } from "jose";
import type { SessionPayload } from "./types";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "secure-trail-fallback-secret-min-32-chars!!",
);

export const signToken = async (payload: SessionPayload): Promise<string> => {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
};

export const verifyToken = async (token: string): Promise<SessionPayload> => {
  const { payload } = await jwtVerify(token, secret);
  return payload as unknown as SessionPayload;
};
