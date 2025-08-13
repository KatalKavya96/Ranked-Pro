"use client";

import { useState } from "react";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [stage, setStage] = useState<"start"|"verify">("start");
  const [code, setCode] = useState("");

  async function startOtp() {
    const res = await fetch("/api/auth/otp/start", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    if (res.ok) setStage("verify");
    else alert("Failed to send OTP");
  }

  async function verifyOtp() {
    const res = await fetch("/api/auth/otp/verify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ phone, code }),
    });
    if (res.ok) window.location.href = "/dashboard";
    else alert("Invalid code");
  }

  return (
    <section className="container grid gap-6 py-8 sm:max-w-md">
      <h1 className="text-2xl font-bold">Login</h1>

      {stage === "start" && (
        <div className="card grid gap-3">
          <label className="text-sm text-gray-600">Phone number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98xxxxxx"
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
          <button onClick={startOtp} className="btn">Send OTP</button>
          <a className="btn" href="/api/auth/google/start">Continue with Google</a>
        </div>
      )}

      {stage === "verify" && (
        <div className="card grid gap-3">
          <label className="text-sm text-gray-600">Enter OTP</label>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="6-digit code"
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
          <button onClick={verifyOtp} className="btn">Verify & Login</button>
        </div>
      )}
    </section>
  );
}
