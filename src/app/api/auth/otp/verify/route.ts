import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Otp from "@/models/Otp";
import User from "@/models/User";
import { normalizePhone } from "@/lib/phone";
import { hashOtp } from "@/lib/otp";
import { signSession } from "@/lib/jwt";
import { setSessionCookie } from "@/lib/cookies";

export async function POST(req: Request) {
  await connectDB();
  const { phone: raw, code } = await req.json();
  const phone = normalizePhone(raw || "");
  if (!phone || !code) return NextResponse.json({ error: "Phone and code required" }, { status: 400 });

  const rec = await Otp.findOne({ phone });
  if (!rec) return NextResponse.json({ error: "No OTP started" }, { status: 400 });
  if (rec.expiresAt < new Date()) return NextResponse.json({ error: "OTP expired" }, { status: 400 });

  // simple rate-limit attempts
  if (rec.attempts >= 5) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });

  const ok = rec.codeHash === hashOtp(code);
  await Otp.updateOne({ _id: rec._id }, { $inc: { attempts: 1 } });

  if (!ok) return NextResponse.json({ error: "Invalid code" }, { status: 401 });

  // Create/find user by phone
  let user = await User.findOne({ phone });
  if (!user) user = await User.create({ phone });

  // Issue JWT session
  const token = await signSession({ sub: user._id.toString(), phone });
  setSessionCookie(token);

  // Optional: delete OTP doc now
  await Otp.deleteOne({ _id: rec._id });

  return NextResponse.json({ ok: true, user: { id: user._id, phone: user.phone } });
}
