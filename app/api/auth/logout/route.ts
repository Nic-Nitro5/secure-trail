import { deleteSession } from "@/lib/session";

export const POST = async () => {
  await deleteSession();
  return Response.json({ success: true });
};
