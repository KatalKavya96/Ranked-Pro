import { NextResponse } from "next/server";
import { getSessionCookie } from "@/lib/cookies";
import { verifySession } from "@/lib/jwt";

export async function GET() {
  const token = getSessionCookie();
  if (!token) return NextResponse.json({ user: null });
  try {
    const payload = await verifySession(token);
    return NextResponse.json({ user: payload });
  } catch {
    return NextResponse.json({ user: null });
  }
}
