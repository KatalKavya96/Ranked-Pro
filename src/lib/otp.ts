import crypto from "crypto";

export function randomOtp() {
  return (Math.floor(100000 + Math.random() * 900000)).toString(); // 6-digit
}

export function hashOtp(code: string) {
  // hash OTP so we never store it in plain text
  return crypto.createHash("sha256").update(code).digest("hex");
}

// TODO: integrate Twilio or any SMS service here.
export async function sendOtpSMS(phone: string, code: string) {
  if (process.env.TWILIO_SID) {
    // Implement Twilio send here if you want.
  } else {
    console.log(`[DEV] OTP for ${phone}: ${code}`);
  }
}
