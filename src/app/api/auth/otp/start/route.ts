import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Otp from "@/models/Otp";
import { normalizePhone } from "@/lib/phone";
import { randomOtp, hashOtp, sendOtpSMS } from "@/lib/otp";

export async function POST(req: Request) {
  await connectDB();
  const { phone: raw } = await req.json();
  const phone = normalizePhone(raw || "");
  if (!phone) return NextResponse.json({ error: "Phone required" }, { status: 400 });

  const code = randomOtp();
  const codeHash = hashOtp(code);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 5); // 5 mins

  // Upsert OTP doc (one active per phone)
  await Otp.findOneAndUpdate(
    { phone },
    { codeHash, expiresAt, attempts: 0 },
    { upsert: true, new: true }
  );

  await sendOtpSMS(phone, code);

  return NextResponse.json({ ok: true });
}
